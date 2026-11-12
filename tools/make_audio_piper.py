# Records every German phrase in the app with the Thorsten voice (Piper) on this machine, with no account or key.
# Needs: python -m venv + pip install piper-tts lameenc + the de_DE-thorsten-high voice files from Hugging Face.
#   <python> tools/make_audio_piper.py <voice.onnx> --sample=out.mp3   a short sample to listen to, does not touch audio/
#   <python> tools/make_audio_piper.py <voice.onnx> --limit=20          a few clips as a trial
#   <python> tools/make_audio_piper.py <voice.onnx>                     everything (resumes where it stopped, records only what is new)
# The phrase list and the keys come from tools/make_audio.mjs, so they match what the app looks for.
import json, math, os, subprocess, sys, tempfile, time
from array import array
from pathlib import Path

import lameenc
from piper import PiperVoice, SynthesisConfig

FOLDER = 'thorsten1'     # لو غيرنا الصوت أو السرعة: فولدر جديد عشان الموبايلات ماتفضلش على القديم
LENGTH_SCALE = 1.08      # slightly slower, for learners
SENTENCE_GAP = 0.25      # seconds of silence between sentences inside one clip
TAIL = 0.12              # a short silence at the end so the last sound is not cut off
BITRATE = 48
# Other courses (--course=tr): the clips folder under audio/<course>/, listed in audio/<course>/index.json.
# Same rule as FOLDER: a new name if the voice or speed changes. The phrases come from tools/course_phrases.mjs
COURSE_FOLDERS = {'tr': 'dfki1', 'ja': 'captain1'}
# Voices with several speakers: which one each course uses (hi_fi_captain: 0 = female, 1 = male)
COURSE_SPEAKERS = {'ja': 0}

SAMPLE = ['Guten Morgen!', 'das Buch', 'die Straße', 'Entschuldigung', 'Ich komme aus Ägypten.',
          'Wie spät ist es?', 'Können Sie mir bitte helfen?', 'Ich möchte einen Kaffee, bitte.',
          'Der Zug fährt um acht Uhr ab.', 'Wir treffen uns am Wochenende im Café.']

root = Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[1:] if not a.startswith('--')]
opt = lambda name: next((a.split('=', 1)[1] for a in sys.argv[1:] if a.startswith(f'--{name}=')), None)
if not args:
    sys.exit('Usage: make_audio_piper.py <voice.onnx> [--sample=out.mp3] [--limit=N]')

voice = PiperVoice.load(args[0])
rate = voice.config.sample_rate
speaker = COURSE_SPEAKERS.get(opt('course') or '')
cfg = SynthesisConfig(length_scale=LENGTH_SCALE, speaker_id=speaker) if speaker is not None else SynthesisConfig(length_scale=LENGTH_SCALE)
silence = lambda sec: b'\0\0' * int(rate * sec)

def pcm(text):
    parts = [c.audio_int16_bytes for c in voice.synthesize(text, syn_config=cfg)]
    if not parts:
        raise ValueError('no audio for: ' + text)
    return silence(SENTENCE_GAP).join(parts) + silence(TAIL)

def mp3(data):
    enc = lameenc.Encoder()
    enc.set_bit_rate(BITRATE)
    enc.set_in_sample_rate(rate)
    enc.set_channels(1)
    enc.set_quality(2)
    enc.silence()
    return bytes(enc.encode(data) + enc.flush())

sample_to = opt('sample')
if sample_to:
    all_pcm = b''
    for t in SAMPLE:
        d = pcm(t)
        v = array('h', d)
        peak, rms = max(abs(x) for x in v), math.sqrt(sum(x * x for x in v) / len(v))
        print(f'{len(d) / 2 / rate:5.2f}s  peak {peak:5d}  rms {rms:6.0f}  {t.encode("ascii", "replace").decode()}')
        all_pcm += d + silence(0.7)
    Path(sample_to).write_bytes(mp3(all_pcm))
    print('sample written', os.path.getsize(sample_to), 'bytes')
    sys.exit(0)

with tempfile.TemporaryDirectory() as tmp:
    listing = os.path.join(tmp, 'items.json')
    course = opt('course')
    lister = ['course_phrases.mjs', f'--course={course}'] if course else ['make_audio.mjs']
    subprocess.run(['node', str(root / 'tools' / lister[0]), *lister[1:], f'--export={listing}'], check=True, stdout=subprocess.DEVNULL)
    items = json.load(open(listing, encoding='utf-8'))

# The app reads COURSE.audioIndex and plays audio/<v>/<key>.mp3
folder = f'{course}/{COURSE_FOLDERS[course]}' if course else FOLDER
manifest = root / 'audio' / (f'{course}/index.json' if course else 'index.json')
out = root / 'audio' / folder
out.mkdir(parents=True, exist_ok=True)

def write_manifest():
    keys = sorted(i['key'] for i in items if (out / (i['key'] + '.mp3')).exists())
    manifest.write_text(json.dumps({'v': folder, 'keys': keys}, separators=(',', ':')) + '\n', encoding='utf-8', newline='\n')
    return len(keys)

limit = int(opt('limit') or 0)
todo = [i for i in items if not (out / (i['key'] + '.mp3')).exists()]
if limit:
    todo = todo[:limit]
print(f'{len(items)} clips in the app, recording {len(todo)} now', flush=True)
start, done, failed = time.time(), 0, 0
for it in todo:
    try:
        data = mp3(pcm(it.get('say') or it['text']))
    except Exception as e:
        failed += 1
        print('Skipped:', it['key'], str(e)[:80], flush=True)
        continue
    tmp = out / (it['key'] + '.tmp')
    tmp.write_bytes(data)
    tmp.replace(out / (it['key'] + '.mp3'))
    done += 1
    if done % 100 == 0:
        print(f'{write_manifest()} / {len(items)} recorded, {round(time.time() - start)}s', flush=True)
total = write_manifest()
print(json.dumps({'recordedNow': done, 'failed': failed, 'totalRecorded': total, 'ofTotal': len(items), 'seconds': round(time.time() - start)}))
