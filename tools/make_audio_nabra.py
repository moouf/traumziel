# Records the avatar's fixed Arabic lines with Nabra-82M-Egyptian (Apache-2.0),
# an open-source Egyptian Arabic TTS model (82M params, CPU, one male voice).
# Same pre-recorded-clip pattern as the German Thorsten clips
# (tools/make_audio_piper.py): one MP3 per line, keyed by the app's tzClipKey,
# listed in audio/avatar/index.json, played by avaSpeak() when a clip exists.
#
#   ~/workspace/nabra-venv/bin/python tools/make_audio_nabra.py --sample   4 sample lines to /tmp/nabra_samples/
#   ~/workspace/nabra-venv/bin/python tools/make_audio_nabra.py --limit=10  first 10 lines as a trial
#   ~/workspace/nabra-venv/bin/python tools/make_audio_nabra.py            everything (resumes: skips keys already recorded)
# The line list and keys come from tools/make_avatar_audio.mjs, so they match
# what the app looks for (node tools/make_avatar_audio.mjs --export=/tmp/avatar_items.json).
#
# Known limitation (model card): Egyptian words are pronounced through MSA
# phoneme rules for some letters (e.g. ج as the MSA sound, not the Egyptian g),
# because espeak-ng has no Egyptian model.
import json
import os
import subprocess
import sys
from pathlib import Path

import soundfile as sf

MODEL = 'masterofaudio2077/Nabra-82M-Egyptian-da7ee7'
FOLDER = 'avatar1'  # new folder if the voice changes, so phones don't keep stale clips
ITEMS = '/tmp/avatar_items.json'
SAMPLE_RATE = 24000

root = Path(__file__).resolve().parent.parent
out = root / 'audio' / FOLDER
manifest = root / 'audio' / 'avatar' / 'index.json'
out.mkdir(parents=True, exist_ok=True)
manifest.parent.mkdir(parents=True, exist_ok=True)

opt = lambda name: next((a.split('=', 1)[1] for a in sys.argv[1:] if a.startswith(f'--{name}=')), None)


def to_mp3(wav_path, mp3_path):
    r = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(wav_path),
                        '-codec:a', 'libmp3lame', '-q:a', '4', str(mp3_path)],
                       capture_output=True, text=True)
    return r.returncode == 0 and mp3_path.exists() and mp3_path.stat().st_size > 2000


def duration(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                        '-of', 'csv=p=0', str(path)], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def main():
    from huggingface_hub import snapshot_download
    path = snapshot_download(MODEL)
    sys.path.insert(0, path)
    from nabra_egyptian import load
    tts = load(path)

    items = json.load(open(ITEMS, encoding='utf-8'))
    if '--sample' in sys.argv:
        items = items[:4]
        dest_dir = Path('/tmp/nabra_samples')
        dest_dir.mkdir(exist_ok=True)
        for it in items:
            wav = dest_dir / (it['key'] + '.wav')
            mp3 = dest_dir / (it['key'] + '.mp3')
            audio = tts(it['text'])
            sf.write(str(wav), audio, SAMPLE_RATE)
            ok = to_mp3(wav, mp3)
            print(('OK  ' if ok else 'FAIL'), f'{duration(mp3):5.2f}s',
                  f'{mp3.stat().st_size if mp3.exists() else 0:6d}B', it['text'], flush=True)
        return
    limit = int(opt('limit') or 0)
    todo = [it for it in items if not (out / (it['key'] + '.mp3')).exists()]
    if limit:
        todo = todo[:limit]
    print(f'{len(items)} avatar lines, recording {len(todo)} now', flush=True)
    done = 0
    for it in todo:
        wav = out / (it['key'] + '.wav')
        mp3 = out / (it['key'] + '.mp3')
        try:
            audio = tts(it['text'])
            sf.write(str(wav), audio, SAMPLE_RATE)
            if to_mp3(wav, mp3):
                done += 1
            else:
                print('FAILED (mp3):', it['text'][:40], flush=True)
        except Exception as e:
            print('FAILED:', it['text'][:40], str(e)[:120], flush=True)
        finally:
            try:
                wav.unlink()
            except OSError:
                pass
        if done % 10 == 0:
            print(f'{done}/{len(todo)} recorded', flush=True)
    keys = sorted(p.stem for p in out.glob('*.mp3') if p.stat().st_size > 2000)
    manifest.write_text(json.dumps({'v': FOLDER, 'keys': keys}, separators=(',', ':')) + '\n',
                        encoding='utf-8', newline='\n')
    print(json.dumps({'recordedNow': done, 'totalRecorded': len(keys), 'ofTotal': len(items)}))


main()
