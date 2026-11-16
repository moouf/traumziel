// Avatar picker and the avatar maker (skin, hair, face, clothes).

let _wlcAva = -1;
function pickWelcomeAva(i) { _wlcAva = i; renderAvaGrid('wlc-ava', i, 'pickWelcomeAva'); }
function openAvaSheet() {
  renderAvaGrid('ava-sheet-grid', userAvatar, 'pickProfileAva');
  document.getElementById('ava-sheet').classList.add('on');
}
function closeAvaSheet() { const sh = document.getElementById('ava-sheet'); if(sh) sh.classList.remove('on'); }
function pickProfileAva(i) {
  tzTrack('avatar_change', { avatar: i });
  userAvatar = i; saveState();
  renderAvaGrid('ava-sheet-grid', i, 'pickProfileAva');
  renderProf(); paintAva(document.getElementById('home-ava'));
  setTimeout(closeAvaSheet, 220);
}
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeAvaSheet(); });
// ── Avatar maker (like Snapchat): skin, face, hair, eyes, clothes... ──
const AVM_TABS = [
  ['skin', 'البشرة', AVA_SKINS], ['face', 'الوش'], ['hair', 'الشعر'], ['hairC', 'لون الشعر', AVA_HAIR_COLORS],
  ['eyes', 'العيون'], ['eyeC', 'لون العيون', AVA_EYE_COLORS], ['brows', 'الحواجب'], ['nose', 'المناخير'], ['mouth', 'البُق'],
  ['beard', 'الدقن'], ['glasses', 'النضارة'], ['head', 'غطا الراس'], ['headC', 'لون غطا الراس', AVA_CLOTH_COLORS], ['extra', 'إكسسوار'],
  ['top', 'اللبس'], ['topC', 'لون اللبس', AVA_CLOTH_COLORS], ['bottom', 'تحت'], ['bottomC', 'لون اللي تحت', AVA_CLOTH_COLORS],
  ['shoes', 'الجزمة', AVA_SHOE_COLORS], ['bg', 'الخلفية', AVA_BGS]
];
const AVM_FACE_PARTS = ['eyes', 'eyeC', 'brows', 'nose', 'mouth', 'glasses']; // shown zoomed in on the face
let _avm = null;
function avmTabs() { // Hide what does not apply: hair under a hijab, head-covering colour with nothing to colour, bottoms under a long robe
  const c = _avm.cfg;
  return AVM_TABS.filter(([k]) => !((k === 'hair' || k === 'hairC') && c.head === 'hijab') && !(k === 'headC' && ['none', 'strawberry', 'crown'].includes(c.head) && c.extra !== 'scarf') && !((k === 'bottom' || k === 'bottomC') && AVA_LONG_TOPS.includes(c.top)));
}
function avmOpen(start, onSave) {
  _avm = { cfg: avaFix(start || avaRandom()), tab: 'skin', onSave };
  document.getElementById('ava-maker').classList.add('on');
  avmRender('wave');
  document.getElementById('avm-tabs').scrollLeft = 0;
  tzTrack('avatar_maker_open');
}
function avmRender(pose) {
  const c = _avm.cfg, tabs = avmTabs();
  if(!tabs.some(t => t[0] === _avm.tab)) _avm.tab = tabs[0][0];
  document.getElementById('avm-stage').style.background = avaBg(c);
  const fig = document.getElementById('avm-fig');
  fig.innerHTML = avaDraw(c, { mode: 'body', pose: pose || 'idle' });
  fig.classList.remove('pop'); void fig.offsetWidth; fig.classList.add('pop');
  document.getElementById('avm-tabs').innerHTML = tabs.map(([k, l]) => `<button type="button" class="avm-tab${k === _avm.tab ? ' on' : ''}" data-k="${k}" onclick="vibe(); avmTab('${k}')">${l}</button>`).join('');
  const t = AVM_TABS.find(x => x[0] === _avm.tab), k = t[0], box = document.getElementById('avm-opts');
  box.className = 'avm-opts' + (t[2] ? ' sw' : '');
  box.innerHTML = t[2]
    ? t[2].map(col => `<button type="button" class="avm-sw${c[k] === col ? ' on' : ''}" style="background:${col}" aria-label="لون" onclick="vibe(10); avmSet('${k}', '${col}')"></button>`).join('')
    : AVA_OPTS[k].map(([id, label]) => {
      const cc = Object.assign({}, c, { [k]: id }), mode = k === 'top' || k === 'bottom' ? 'outfit' : AVM_FACE_PARTS.includes(k) ? 'face' : 'head';
      return `<button type="button" class="avm-op${c[k] === id ? ' on' : ''}${mode === 'outfit' ? ' tall' : ''}" onclick="vibe(10); avmSet('${k}', '${id}')"><span style="background:${avaBg(cc)}">${avaDraw(cc, { mode })}</span><b>${label}</b></button>`;
    }).join('');
}
function avmTab(k) {
  _avm.tab = k; avmRender();
  const b = document.querySelector(`#avm-tabs [data-k="${k}"]`); if(b) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  document.getElementById('avm-opts').scrollTop = 0;
}
function avmSet(k, v) { _avm.cfg[k] = v; avmRender(); }
function avmRandom() { _avm.cfg = avaRandom(); avmRender('cheer'); }
function avmClose() { document.getElementById('ava-maker').classList.remove('on'); _avm = null; }
function avmSave() {
  const cfg = avaFix(_avm.cfg), cb = _avm.onSave;
  avmClose();
  tzTrack('avatar_maker_save');
  if(cb) cb(cfg);
}
function avmFromWelcome() { avmOpen(_wlcAva === AVA_CUSTOM ? userAvaCfg : AVA_PRESETS[_wlcAva], cfg => { userAvaCfg = cfg; pickWelcomeAva(AVA_CUSTOM); }); }
function avmFromProfile() { avmOpen(myAvaCfg() || AVA_PRESETS[userAvatar], cfg => { userAvaCfg = cfg; pickProfileAva(AVA_CUSTOM); }); }
document.addEventListener('keydown', e => { if(e.key === 'Escape' && _avm) avmClose(); });
