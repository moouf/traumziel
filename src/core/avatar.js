// Avatar drawing: the hand-drawn avatars and the full-body avatar built from the user's choices.

// ═════════ Avatar: draws a full-body avatar from settings (like Snapchat) ═════════
// Each avatar is an object holding the face shape, hair, eyes, clothes... and avaDraw renders it as SVG
// mode 'head' = face and shoulders only (for the small circles) · 'body' = standing, full body · 'face' and 'outfit' = the option thumbnails in the avatar maker
// pose: idle (standing) · cheer (happy, arms up) · wave (waving hello) · thumb (never mind 👍)
const AVA_SKINS = ['#fbd9c0', '#f6c8a6', '#ecb48c', '#d9a27a', '#b87a50', '#8f5a3a', '#6a3f27'];
const AVA_HAIR_COLORS = ['#141010', '#3b2a20', '#6b4423', '#9a6534', '#d8a85a', '#b5532a', '#9ca3af', '#be185d'];
const AVA_EYE_COLORS = ['#3b2314', '#6b4423', '#b5793a', '#3d7a5c', '#3f7fbf', '#6b7280'];
const AVA_CLOTH_COLORS = ['#6366f1', '#ec4899', '#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#7f1d3a', '#1f2937', '#9ca3af', '#ffffff', '#a16207', '#f472b6'];
const AVA_SHOE_COLORS = ['#ffffff', '#1f2937', '#7c4a2a', '#ef4444', '#6366f1'];
const AVA_BGS = ['#c4b5fd', '#f9a8d4', '#beb7fe', '#fcd34d', '#fca5a5', '#99e6cf', '#f6a530', '#93c5fd', '#d1d5db'];
// The options shown in the avatar maker (id + Arabic label)
const AVA_OPTS = {
  face: [['round', 'مدوّر'], ['oval', 'طويل'], ['wide', 'عريض'], ['chubby', 'خدود']],
  hair: [['short', 'قصير'], ['curly', 'كيرلي'], ['spiky', 'واقف'], ['buzz', 'محلوق'], ['afro', 'أفرو'], ['long', 'طويل'], ['wavy', 'مموّج'], ['bob', 'بوب'], ['ponytail', 'ديل حصان'], ['bun', 'كعكة'], ['bald', 'أصلع']],
  brows: [['soft', 'هادي'], ['straight', 'مستقيم'], ['arched', 'مقوّس'], ['thick', 'تقيل']],
  eyes: [['round', 'مدوّرة'], ['lash', 'برموش'], ['sleepy', 'نعسانة'], ['smile', 'بتضحك']],
  nose: [['button', 'صغيرة'], ['round', 'مدوّرة'], ['line', 'طويلة']],
  mouth: [['smile', 'ابتسامة'], ['grin', 'ضحكة'], ['small', 'صغيرة'], ['open', 'مفتوح']],
  beard: [['none', 'من غير'], ['stubble', 'خفيفة'], ['mustache', 'شنب'], ['goatee', 'سكسوكة'], ['beard', 'دقن']],
  glasses: [['none', 'من غير'], ['round', 'مدوّرة'], ['square', 'مربعة'], ['thin', 'رفيعة'], ['sun', 'شمس']],
  head: [['none', 'من غير'], ['hijab', 'حجاب'], ['cap', 'كاب'], ['beanie', 'تاقية'], ['strawberry', 'فراولة']],
  extra: [['none', 'من غير'], ['earrings', 'حلق'], ['freckles', 'نمش'], ['bow', 'فيونكة']],
  top: [['tshirt', 'تيشيرت'], ['hoodie', 'هودي'], ['shirt', 'قميص'], ['jacket', 'جاكيت'], ['sweater', 'بلوفر'], ['dress', 'فستان']],
  bottom: [['pants', 'بنطلون'], ['skirt', 'جيبة']]
};
const AVA_DEFAULT = { skin: '#f6c8a6', face: 'round', hair: 'short', hairC: '#3b2a20', brows: 'soft', eyes: 'round', eyeC: '#6b4423', nose: 'button', mouth: 'smile', beard: 'none', glasses: 'none', head: 'none', headC: '#9ca3af', extra: 'none', top: 'tshirt', topC: '#6366f1', bottom: 'pants', bottomC: '#1f2937', shoes: '#ffffff', bg: '#c4b5fd' };
// Starting points for the avatar maker, resembling the eight hand-drawn avatars (same order)
const AVA_PRESETS = [
  { skin: '#ecb48c', hair: 'curly', hairC: '#3b2a20', eyeC: '#3b2314', glasses: 'round', mouth: 'grin', top: 'hoodie', topC: '#6366f1', bottomC: '#1f2937', bg: '#c4b5fd' },
  { skin: '#fbd9c0', hair: 'long', hairC: '#141010', eyes: 'lash', brows: 'arched', eyeC: '#6b4423', extra: 'earrings', top: 'sweater', topC: '#ec4899', bottom: 'skirt', bottomC: '#1f2937', bg: '#f9a8d4' },
  { skin: '#fbd9c0', head: 'hijab', headC: '#9ca3af', eyes: 'lash', brows: 'arched', eyeC: '#b5793a', top: 'jacket', topC: '#7f1d3a', bottom: 'skirt', bottomC: '#374151', bg: '#beb7fe' },
  { skin: '#b87a50', hair: 'buzz', hairC: '#141010', brows: 'thick', eyeC: '#3b2314', beard: 'beard', mouth: 'grin', top: 'shirt', topC: '#0ea5e9', bottomC: '#1e3a8a', bg: '#fcd34d' },
  { skin: '#fbd9c0', hair: 'long', hairC: '#be185d', head: 'strawberry', eyes: 'lash', eyeC: '#3d7a5c', extra: 'freckles', mouth: 'grin', top: 'tshirt', topC: '#f472b6', bottom: 'skirt', bottomC: '#10b981', bg: '#f9a8d4' },
  { skin: '#f6c8a6', hair: 'short', hairC: '#9a6534', eyeC: '#3d7a5c', top: 'tshirt', topC: '#ef4444', bottomC: '#1e3a8a', bg: '#fca5a5' },
  { skin: '#fbd9c0', face: 'chubby', hair: 'bun', hairC: '#9a6534', eyeC: '#6b4423', extra: 'bow', mouth: 'open', top: 'dress', topC: '#f9a8d4', shoes: '#ec4899', bg: '#99e6cf' },
  { skin: '#d9a27a', hair: 'long', hairC: '#141010', eyes: 'lash', brows: 'arched', eyeC: '#3b2314', top: 'sweater', topC: '#0ea5e9', bottom: 'pants', bottomC: '#1f2937', bg: '#f6a530' }
].map(p => Object.assign({}, AVA_DEFAULT, p));
function avaFix(c) { // Any missing or outdated setting falls back to the default
  const o = Object.assign({}, AVA_DEFAULT, c && typeof c === 'object' ? c : {});
  for(const k of Object.keys(AVA_OPTS)) if(!AVA_OPTS[k].some(x => x[0] === o[k])) o[k] = AVA_DEFAULT[k];
  for(const k of ['skin', 'hairC', 'eyeC', 'headC', 'topC', 'bottomC', 'shoes', 'bg']) if(typeof o[k] !== 'string' || !/^#[0-9a-f]{6}$/i.test(o[k])) o[k] = AVA_DEFAULT[k];
  return o;
}
function avaRandom() {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const o = {};
  for(const k of Object.keys(AVA_OPTS)) o[k] = pick(AVA_OPTS[k])[0];
  if(Math.random() < .6) o.head = 'none';
  if(Math.random() < .55) o.beard = 'none';
  if(Math.random() < .6) o.glasses = 'none';
  return avaFix(Object.assign(o, { skin: pick(AVA_SKINS), hairC: pick(AVA_HAIR_COLORS.slice(0, 7)), eyeC: pick(AVA_EYE_COLORS), headC: pick(AVA_CLOTH_COLORS), topC: pick(AVA_CLOTH_COLORS), bottomC: pick(AVA_CLOTH_COLORS), shoes: pick(AVA_SHOE_COLORS), bg: pick(AVA_BGS) }));
}
function avaShade(hex, p) { // positive p = lighter, negative = darker
  const n = parseInt(hex.slice(1), 16), t = p < 0 ? 0 : 255, a = Math.abs(p);
  const ch = s => Math.round((t - ((n >> s) & 255)) * a + ((n >> s) & 255));
  return '#' + ((1 << 24) + (ch(16) << 16) + (ch(8) << 8) + ch(0)).toString(16).slice(1);
}
function avaBg(c) { return `radial-gradient(circle at 50% 32%, ${avaShade(c.bg, .55)} 0%, ${c.bg} 100%)`; }
let _avaN = 0;
function avaDraw(cfg, opt) {
  const c = avaFix(cfg), o = opt || {}, mode = o.mode || 'head', pose = o.pose || 'idle', u = 'a' + (++_avaN);
  const S = c.skin, Sd = avaShade(S, -.13), Sl = avaShade(S, .4), H = c.hairC, Hd = avaShade(H, -.3), Hl = avaShade(H, .25);
  const T = c.topC, Td = avaShade(T, -.22), B = c.bottomC, Bd = avaShade(B, -.25), HC = c.headC, HCd = avaShade(HC, -.18);
  const hijab = c.head === 'hijab', longTop = c.top === 'dress';
  const mouth = pose === 'cheer' || pose === 'wave' ? (c.mouth === 'open' ? 'open' : 'grin') : pose === 'thumb' ? 'smile' : c.mouth;
  const g = [];
  // ── Colour gradients ──
  g.push(`<defs><radialGradient id="s${u}" cx="42%" cy="36%" r="72%"><stop offset="0" stop-color="${Sl}"/><stop offset=".62" stop-color="${S}"/><stop offset="1" stop-color="${Sd}"/></radialGradient>`
    + `<linearGradient id="h${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${Hl}"/><stop offset="1" stop-color="${Hd}"/></linearGradient>`
    + `<linearGradient id="c${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${avaShade(HC, .18)}"/><stop offset="1" stop-color="${HCd}"/></linearGradient>`
    + `<linearGradient id="t${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${avaShade(T, .12)}"/><stop offset="1" stop-color="${Td}"/></linearGradient></defs>`);
  const gBack = []; // back hair is collected separately: it sits behind the body but moves with the head
  {
    const g = gBack;
    // ── Back hair (long hair falls behind the shoulders) ──
    if(!hijab) {
      const back = {
        long: 'M24 50 Q22 22 50 19 Q78 22 76 50 L79 112 Q50 118 21 112 Z',
        wavy: `M24 50 Q21 22 50 19 Q79 22 76 50 Q82 62 77 74 Q83 86 77 98 Q80 106 74 112 Q50 118 26 112 Q20 106 23 98 Q17 86 23 74 Q18 62 24 50 Z`,
        bob: 'M24 52 Q21 22 50 19 Q79 22 76 52 Q78 70 73 82 Q50 86 27 82 Q22 70 24 52 Z',
        afro: 'M50 8 Q85 9 86 42 Q88 66 72 72 L28 72 Q12 66 14 42 Q15 9 50 8 Z',
        ponytail: 'M66 28 Q86 32 82 60 Q80 80 70 90 Q75 66 69 46 Z'
      }[c.hair];
      if(back) g.push(`<path d="${back}" fill="url(#h${u})"/>`);
      if(c.hair === 'afro') for(let i = 0; i < 14; i++) { const a = Math.PI * (1.05 + i / 13 * -1.1); g.push(`<circle cx="${(50 + 34 * Math.cos(a)).toFixed(1)}" cy="${(41 - 31 * Math.sin(a)).toFixed(1)}" r="7" fill="${H}"/>`); }
    }
    if(hijab) g.push(`<path d="M50 17 Q20 17 19.5 52 Q19 76 30 90 L70 90 Q81 76 80.5 52 Q80 17 50 17 Z" fill="url(#c${u})"/>`);
  }
  const backHair = gBack.join('');
  // ── Body. Legs stay planted; everything from the waist up sits in .ava-up so it can "breathe" ──
  {
    g.push(`<ellipse class="ava-sh" cx="50" cy="194.3" rx="21" ry="3" fill="#1e1b4b" opacity=".13"/><g class="ava-all">`);
    g.push(`<g class="ava-up"><g class="ava-hd">${backHair}</g></g>`);
    // Legs and shoes
    const shoeD = avaShade(c.shoes, -.3), sole = avaShade(c.shoes, c.shoes.toLowerCase() === '#ffffff' ? -.16 : .55);
    const shoe = (x, s) => `<g transform="translate(${x} 0) scale(${s} 1)"><path d="M-5.6 183.4 Q0 181 5.2 183.4 L7.6 189 Q8.6 193.6 4 193.6 L-5.4 193.6 Q-8.4 193.6 -7.4 189.6 Z" fill="${c.shoes}" stroke="${shoeD}" stroke-width=".8" stroke-linejoin="round"/><path d="M-7.5 190.6 Q0 192.4 8 190.6 Q8.4 194.6 4 194.6 L-5.4 194.6 Q-8.2 194.6 -7.5 190.6 Z" fill="${sole}" stroke="${shoeD}" stroke-width=".6" stroke-linejoin="round"/><path d="M-2.6 185.6 L2.8 185.6 M-2.9 187.7 L3.2 187.7" stroke="${shoeD}" stroke-width=".7" stroke-linecap="round" opacity=".55"/></g>`;
    if(!longTop) {
      if(c.bottom === 'skirt') g.push(`<path d="M37.6 150 L46.4 150 L45.6 186 L38.6 186 Z M53.6 150 L62.4 150 L61.4 186 L54.4 186 Z" fill="${S}"/><path d="M37.6 150 L46.4 150 L46 183 L38 183 Z M53.6 150 L62.4 150 L62 183 L54 183 Z" fill="${Sd}" opacity=".5"/>`
        + `<path d="M30 135 Q50 131.4 70 135 L77.6 175.4 Q50 183.6 22.4 175.4 Z" fill="${B}"/><path d="M30 135 Q50 131.4 70 135 L71 140.4 Q50 136.6 29 140.4 Z" fill="${Bd}"/><path d="M40.6 141 L36.6 178.4 M59.4 141 L63.4 178.4 M50 139 L50 180.6" fill="none" stroke="${Bd}" stroke-width="1" stroke-linecap="round" opacity=".45"/>`);
      else g.push(`<path d="M31 134 L69 134 L68.6 147 Q50 151 31.4 147 Z" fill="${B}"/><path d="M31 134 Q31.3 162 35.4 186.4 L47.8 186.4 Q49 166 49.9 148 L50 134 Z" fill="${B}"/><path d="M69 134 Q68.7 162 64.6 186.4 L52.2 186.4 Q51 166 50.1 148 L50 134 Z" fill="${B}"/>`
        + `<path d="M50 140 L50 150 M49.6 150 Q48.6 168 47.6 186 M50.4 150 Q51.4 168 52.4 186" fill="none" stroke="${Bd}" stroke-width="1.1" stroke-linecap="round"/><path d="M35 183 L48 183 M52 183 L65 183" stroke="${Bd}" stroke-width="1" opacity=".7"/>`);
    }
    g.push(shoe(41.6, -1) + shoe(58.4, 1));
    g.push(`<g class="ava-up">`);
    // Neck (with a soft shadow under the chin)
    g.push(`<rect x="44.5" y="72" width="11" height="19" rx="3" fill="${Sd}"/><path d="M44.5 79 L55.5 79 L55.5 83 Q50 87.4 44.5 83 Z" fill="#000" opacity=".1"/>`);
    // Clothes
    const torso = longTop ? 'M30.5 97 Q31 88.4 43.5 87 L56.5 87 Q69 88.4 69.5 97 L70.6 127 Q72 150 79 187.4 Q50 194.6 21 187.4 Q28 150 29.4 127 Z' : 'M30.5 97 Q31 88.4 43.5 87 L56.5 87 Q69 88.4 69.5 97 L71.4 139.6 Q50 144.2 28.6 139.6 Z';
    if(c.top === 'hoodie') g.push(`<path d="M36 89 Q50 99 64 89 Q63 81 50 80 Q37 81 36 89 Z" fill="${Td}"/>`);
    g.push(`<path d="${torso}" fill="url(#t${u})"/>`);
    if(c.top === 'tshirt') g.push(`<path d="M43 87.5 Q50 94 57 87.5" fill="none" stroke="${Td}" stroke-width="1.6"/>`);
    if(c.top === 'hoodie') g.push(`<path d="M40 88 Q50 96 60 88" fill="none" stroke="${Td}" stroke-width="1.6"/><path d="M46 93 L45 106 M54 93 L55 106" stroke="${avaShade(T, .5)}" stroke-width="1.1" stroke-linecap="round"/><path d="M38 120 L62 120 L60 133 L40 133 Z" fill="${Td}" opacity=".55"/>`);
    if(c.top === 'shirt') g.push(`<path d="M44 87 L50 95.5 L46.4 99 L41 89.5 Z M56 87 L50 95.5 L53.6 99 L59 89.5 Z" fill="${avaShade(T, .35)}" stroke="${Td}" stroke-width=".7"/>${[102, 110, 118, 126, 134].map(y => `<circle cx="50" cy="${y}" r=".9" fill="${Td}"/>`).join('')}`);
    if(c.top === 'jacket') g.push(`<path d="M44 87 L56 87 L54 141.6 L46 141.6 Z" fill="#fff"/><path d="M44 87 L48.5 101 L45 105 L41.5 90 Z M56 87 L51.5 101 L55 105 L58.5 90 Z" fill="${Td}"/><path d="M46.5 141.6 L48.5 101 M53.5 141.6 L51.5 101" stroke="${Td}" stroke-width="1.2"/>`);
    if(c.top === 'sweater') g.push(`<path d="M44 87.5 L50 97.5 L56 87.5" fill="${Td}"/><path d="M28.9 134 Q50 138.4 71.1 134 L71.4 139.6 Q50 144.2 28.6 139.6 Z" fill="${Td}"/>`);
    if(c.top === 'dress') g.push(`<path d="M43 87.5 Q50 93.5 57 87.5" fill="none" stroke="${Td}" stroke-width="1.6"/><path d="M29.6 126 Q50 131 70.4 126 L70.6 129.4 Q50 134.4 29.4 129.4 Z" fill="${Td}" opacity=".7"/><path d="M40 134 Q37 160 31.6 188.6 M60 134 Q63 160 68.4 188.6" fill="none" stroke="${Td}" stroke-width="1" stroke-linecap="round" opacity=".4"/>`);
    if(hijab) g.push(`<path d="M28 83 Q20 100 26 112 Q38 122 50 126 Q62 122 74 112 Q80 100 72 83 Z" fill="url(#c${u})"/><path d="M34 99 Q50 112 66 99" fill="none" stroke="${HCd}" stroke-width="1.2" opacity=".55"/><path d="M38 109 Q50 118 62 109" fill="none" stroke="${HCd}" stroke-width="1" opacity=".4"/>`);
  }
  // ── Arms: shoulder → elbow → wrist. Drawn last (over the head) so raised hands stay visible.
  //    Each arm is a group that rotates at the shoulder; the forearm is a nested group that rotates at the elbow.
  //    Coordinates are for the left arm; the right arm mirrors them. ──
  const AP = { hang: [[28.6, 113], [29.8, 130]], up: [[19.5, 83], [12.5, 66]], wave: [[19, 88], [13, 70]], thumb: [[20.5, 109], [24.5, 95.5]] };
  const armKinds = { idle: ['hang', 'hang'], cheer: ['up', 'up'], wave: ['hang', 'wave'], thumb: ['hang', 'thumb'] }[pose] || ['hang', 'hang'];
  const n1 = v => +v.toFixed(1);
  const arm = (i, kind) => {
    const m = x => i ? 100 - x : x, sx = m(33), sy = 94.5, ex = m(AP[kind][0][0]), ey = AP[kind][0][1], hx = m(AP[kind][1][0]), hy = AP[kind][1][1];
    const len = Math.hypot(hx - ex, hy - ey), ux = (hx - ex) / len, uy = (hy - ey) / len;
    let vx = -uy, vy = ux; if(vx * (50 - hx) < 0) { vx = -vx; vy = -vy; } // unit vector pointing at the body: the thumb sits on that side
    const short = c.top === 'tshirt', fillC = short ? S : T, outC = short ? Sd : Td, wU = short ? 8.4 : 9.2, wF = short ? 7.6 : 8;
    const seg = (x1, y1, x2, y2, col, w) => `<path d="M${n1(x1)} ${n1(y1)} L${n1(x2)} ${n1(y2)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    const px = hx + ux * 3.6, py = hy + uy * 3.6, ang = n1(Math.atan2(uy, ux) * 180 / Math.PI);
    const sk = `fill="${S}" stroke="${Sd}" stroke-width=".7"`;
    let hand;
    if(kind === 'thumb') hand = `<rect x="${n1(px - 1.9)}" y="${n1(py - 11)}" width="3.8" height="8.6" rx="1.9" ${sk}/><circle cx="${n1(px)}" cy="${n1(py)}" r="5.1" ${sk}/><path d="M${n1(px - 2.8)} ${n1(py - .4)} h5.6 M${n1(px - 2.6)} ${n1(py + 2)} h5.2" stroke="${Sd}" stroke-width=".7" stroke-linecap="round" opacity=".8"/>`;
    else {
      const tx = n1(px + vx * 3.9 - ux * 1.2), ty = n1(py + vy * 3.9 - uy * 1.2);
      hand = `<ellipse cx="${tx}" cy="${ty}" rx="2.5" ry="1.8" transform="rotate(${ang} ${tx} ${ty})" ${sk}/>`;
      if(kind !== 'hang') hand += [-1.5, -.5, .5, 1.5].map(k => `<circle cx="${n1(px + ux * 4.3 + vx * k * 2.1)}" cy="${n1(py + uy * 4.3 + vy * k * 2.1)}" r="1.75" ${sk}/>`).join(''); // open palm: four finger tips
      hand += `<ellipse cx="${n1(px)}" cy="${n1(py)}" rx="5" ry="4.5" transform="rotate(${ang} ${n1(px)} ${n1(py)})" ${sk}/>`;
    }
    const fo = `<g class="ava-fore" style="transform-origin:${n1(ex)}px ${n1(ey)}px">`;
    // Outlines first, fills second, so upper arm and forearm read as one limb with a clean edge against the torso
    let s = `<g class="ava-arm ava-arm${i} ava-a-${kind}" style="transform-origin:${sx}px ${sy}px">`;
    s += seg(sx, sy, ex, ey, outC, wU + 1.5) + fo + seg(ex, ey, hx, hy, outC, wF + 1.5) + '</g>' + seg(sx, sy, ex, ey, fillC, wU);
    s += fo + seg(ex, ey, hx, hy, fillC, wF) + (short ? '' : seg(hx - ux * 1.2, hy - uy * 1.2, hx, hy, Td, wF)) + hand + '</g>';
    if(short) { const k = .56, qx = sx + (ex - sx) * k, qy = sy + (ey - sy) * k; s += seg(sx, sy, qx, qy, Td, 11.6) + seg(sx, sy, qx, qy, T, 10.2); }
    return s + '</g>';
  };
  const arms = arm(0, armKinds[0]) + arm(1, armKinds[1]);
  // ── Head group (tilts as one piece). The face itself is drawn exactly as before ──
  g.push('<g class="ava-hd">');
  const F = { round: [23, 26.5], oval: [21.5, 28], wide: [25, 25], chubby: [24.5, 26] }[c.face];
  if(!hijab) [50 - F[0] - 4.2, 50 + F[0] + 4.2].forEach(x => g.push(`<ellipse cx="${x}" cy="58" rx="4.4" ry="6.2" fill="url(#s${u})"/><ellipse cx="${x}" cy="58" rx="2.1" ry="3.5" fill="${Sd}" opacity=".45"/>`));
  g.push(`<ellipse cx="50" cy="55" rx="${F[0]}" ry="${F[1]}" fill="url(#s${u})"/><ellipse cx="44" cy="43" rx="9" ry="5.5" fill="#fff" opacity=".2"/>`);
  if(c.face === 'chubby') g.push(`<ellipse cx="33.5" cy="66" rx="7" ry="6" fill="${S}"/><ellipse cx="66.5" cy="66" rx="7" ry="6" fill="${S}"/>`);
  if(c.extra === 'earrings' && !hijab) g.push(`<circle cx="${50 - F[0] - 4.2}" cy="65.5" r="1.9" fill="#f5c542" stroke="#c99a1c" stroke-width=".6"/><circle cx="${50 + F[0] + 4.2}" cy="65.5" r="1.9" fill="#f5c542" stroke="#c99a1c" stroke-width=".6"/>`);
  // ── Beard ──
  const beard = {
    stubble: `<path d="M29 60 Q30 82 50 85 Q70 82 71 60 Q67 76 50 78 Q33 76 29 60 Z" fill="${H}" opacity=".22"/>`,
    mustache: `<path d="M42 67.4 Q46 64.6 50 66.6 Q54 64.6 58 67.4 Q54 69 50 68.2 Q46 69 42 67.4 Z" fill="${H}"/>`,
    goatee: `<path d="M42 67.4 Q46 64.6 50 66.6 Q54 64.6 58 67.4 Q54 69 50 68.2 Q46 69 42 67.4 Z" fill="${H}"/><path d="M44.5 74.5 Q50 73 55.5 74.5 Q55 82 50 83.5 Q45 82 44.5 74.5 Z" fill="${H}"/>`,
    beard: `<path d="M27 55 Q26.5 76 37 83 Q44 89 50 89 Q56 89 63 83 Q73.5 76 73 55 Q71 64 64.5 67.5 Q58 64.6 50 66 Q42 64.6 35.5 67.5 Q29 64 27 55 Z" fill="${H}"/>`
  }[c.beard];
  if(beard) g.push(beard);
  // ── Cheeks and freckles ──
  g.push(`<ellipse cx="35" cy="65.5" rx="4.6" ry="2.9" fill="#ff7b7b" opacity="${['#8f5a3a', '#6a3f27', '#b87a50'].includes(S) ? .18 : .28}"/><ellipse cx="65" cy="65.5" rx="4.6" ry="2.9" fill="#ff7b7b" opacity="${['#8f5a3a', '#6a3f27', '#b87a50'].includes(S) ? .18 : .28}"/>`);
  if(c.extra === 'freckles') [[34, 62], [37, 64.4], [33, 65.6], [66, 62], [63, 64.4], [67, 65.6]].forEach(([x, y]) => g.push(`<circle cx="${x}" cy="${y}" r=".75" fill="${Sd}" opacity=".9"/>`));
  // ── Eyes ──
  const eye = (x, side) => {
    const lid = `M${x - 5.6} 54.8 Q${x} 48.6 ${x + 5.6} 54.8`, oc = x + side * 5.2;
    if(c.eyes === 'smile') return `<path d="M${x - 4.6} 57.2 Q${x} 51.6 ${x + 4.6} 57.2" fill="none" stroke="#3a2a22" stroke-width="1.9" stroke-linecap="round"/>`;
    let e = `<ellipse cx="${x}" cy="56" rx="5.3" ry="5.8" fill="#fff"/><circle cx="${x + .5}" cy="56.6" r="3.7" fill="${c.eyeC}"/><circle cx="${x + .5}" cy="56.6" r="1.9" fill="#1a1412"/><circle cx="${x + 1.7}" cy="55.1" r="1.15" fill="#fff"/>`;
    if(c.eyes === 'sleepy') e += `<path d="M${x - 6} 56 Q${x} 51.2 ${x + 6} 56 L${x + 6} 49 L${x - 6} 49 Z" fill="${S}"/><path d="M${x - 5.8} 56 Q${x} 53.4 ${x + 5.8} 56" fill="none" stroke="#3a2a22" stroke-width="1.3" stroke-linecap="round"/>`;
    else e += `<path d="${lid}" fill="none" stroke="#3a2a22" stroke-width="1.3" stroke-linecap="round"/>`;
    if(c.eyes === 'lash') e += `<path d="M${oc} 53.4 l${side * 2.2} -1.5 M${oc - side * 1.2} 51.6 l${side * 1.5} -2.1" stroke="#3a2a22" stroke-width="1.1" stroke-linecap="round"/>`;
    return e;
  };
  g.push('<g class="ava-eyes">' + eye(41, -1) + eye(59, 1) + '</g>');
  // ── Eyebrows ──
  const bc = hijab ? '#3b2a20' : (c.hair === 'bald' ? Sd : avaShade(H, -.1));
  const brow = { soft: ['M35.5 48 Q41 44 46.5 47', 2.5], straight: ['M35.5 47.4 L46.5 46.6', 3], arched: ['M35.5 48.6 Q40 42.6 46.5 46.6', 2.2], thick: ['M35 48 Q41 43.4 47 46.4', 3.7] }[c.brows];
  const by = pose === 'thumb' ? 'translate(0 -.8)' : '';
  g.push(`<g transform="${by}"><path d="${brow[0]}" fill="none" stroke="${bc}" stroke-width="${brow[1]}" stroke-linecap="round"/><path d="${brow[0]}" transform="translate(100 0) scale(-1 1)" fill="none" stroke="${bc}" stroke-width="${brow[1]}" stroke-linecap="round"/></g>`);
  // ── Nose and mouth ──
  g.push({ button: `<path d="M47.8 63.6 Q50 66.2 52.2 63.6" fill="none" stroke="${Sd}" stroke-width="1.5" stroke-linecap="round"/>`, round: `<ellipse cx="50" cy="64" rx="2.4" ry="1.6" fill="${Sd}" opacity=".55"/>`, line: `<path d="M50.4 57.5 Q48.4 62.6 51 64.4" fill="none" stroke="${Sd}" stroke-width="1.4" stroke-linecap="round"/>` }[c.nose]);
  g.push({
    smile: '<path d="M43.5 69.4 Q50 74.9 56.5 69.4" fill="none" stroke="#a8463e" stroke-width="2.2" stroke-linecap="round"/>',
    small: '<path d="M46 70 Q50 72.8 54 70" fill="none" stroke="#a8463e" stroke-width="2" stroke-linecap="round"/>',
    grin: '<path d="M42.5 68.6 Q50 70.6 57.5 68.6 Q56.2 77.4 50 77.4 Q43.8 77.4 42.5 68.6 Z" fill="#7a2e2e"/><path d="M43.7 69.3 Q50 71.1 56.3 69.3 L55.9 71.4 Q50 72.8 44.1 71.4 Z" fill="#fff"/><ellipse cx="50" cy="75.3" rx="3.4" ry="1.6" fill="#e86b6b"/>',
    open: '<path d="M45 69 Q50 70.6 55 69 Q54.4 76.4 50 76.4 Q45.6 76.4 45 69 Z" fill="#7a2e2e"/><ellipse cx="50" cy="74.6" rx="2.8" ry="1.4" fill="#e86b6b"/>'
  }[mouth]);
  // ── Front hair ──
  if(!hijab) {
    const hl = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="1.8" opacity=".22" stroke-linecap="round"/>`;
    const front = {
      short: `<path d="M26.8 52 Q23 31 37 24.5 Q49 16.5 65 21.5 Q78.5 27.5 73.4 51 Q72 41 64.5 37.6 Q61.5 31.5 53 33.6 Q43 36.6 33.6 38.6 Q28.4 42.6 26.8 52 Z" fill="url(#h${u})"/>${hl('M40 25.5 Q52 19.5 63.5 24.5')}`,
      buzz: `<path d="M27.4 50 Q25.6 25 50 22.8 Q74.4 25 72.6 50 Q71 36 61 33 Q50 30.5 39 33 Q29 36 27.4 50 Z" fill="url(#h${u})"/>`,
      spiky: `<path d="M27 50 Q24 31 34 25 L35 16 L42 22 L46 12 L52 20.5 L58 13 L61 22 L68.5 18.5 L67.5 27 Q76.5 33 73 50 Q71 40 63 37 Q55 33.5 45 36 Q33 38 27 50 Z" fill="url(#h${u})"/>`,
      afro: `<path d="M27 47 Q26 25 50 24 Q74 25 73 47 Q68 34 50 33 Q32 34 27 47 Z" fill="${H}"/>`,
      long: `<path d="M27 47 Q25 23 50 20.5 Q75 23 73 47 Q66 30 51 27.5 L50 25 L49 27.5 Q34 30 27 47 Z" fill="url(#h${u})"/><path d="M28 44 Q25 62 27 80 L31.5 80 Q29 60 33 44 Z M72 44 Q75 62 73 80 L68.5 80 Q71 60 67 44 Z" fill="url(#h${u})"/>${hl('M36 27 Q44 22.5 49 23')}`,
      wavy: `<path d="M27 47 Q25 23 50 20.5 Q75 23 73 47 Q66 30 51 27.5 L50 25 L49 27.5 Q34 30 27 47 Z" fill="url(#h${u})"/><path d="M28 44 Q24 52 28 60 Q24 68 28 78 L32 78 Q29 68 32 60 Q29 52 33 44 Z M72 44 Q76 52 72 60 Q76 68 72 78 L68 78 Q71 68 68 60 Q71 52 67 44 Z" fill="url(#h${u})"/>`,
      bob: `<path d="M27 47 Q26 23 50 21.5 Q74 23 73 47 Q70 36 60 35 Q50 38.5 40 35 Q30 36 27 47 Z" fill="url(#h${u})"/>${hl('M37 27 Q47 22 60 25')}`,
      ponytail: `<path d="M27 48 Q25 23.5 50 21.5 Q75 23.5 73 48 Q68 32 50 30 Q32 32 27 48 Z" fill="url(#h${u})"/><circle cx="70" cy="32" r="2.6" fill="${c.topC}"/>${hl('M38 26 Q48 21.5 60 24.5')}`,
      bun: `<circle cx="50" cy="17" r="8.5" fill="url(#h${u})"/><path d="M27 48 Q25 23.5 50 21.5 Q75 23.5 73 48 Q68 32 50 30 Q32 32 27 48 Z" fill="url(#h${u})"/>${hl('M38 26 Q48 21.5 60 24.5')}`,
      curly: (() => { let s = ''; for(let i = 0; i < 11; i++) { const a = Math.PI * (1.08 - i / 10 * 1.16); s += `<circle cx="${(50 + 25 * Math.cos(a)).toFixed(1)}" cy="${(44 - 21 * Math.sin(a)).toFixed(1)}" r="6.4" fill="url(#h${u})"/>`; } for(let i = 0; i < 6; i++) { const a = Math.PI * (.92 - i / 5 * .84); s += `<circle cx="${(50 + 15 * Math.cos(a)).toFixed(1)}" cy="${(38 - 12 * Math.sin(a)).toFixed(1)}" r="6" fill="url(#h${u})"/>`; } return s + `<circle cx="27.5" cy="47" r="4.6" fill="${H}"/><circle cx="72.5" cy="47" r="4.6" fill="${H}"/>`; })()
    }[c.hair];
    if(front) g.push(front);
  }
  // ── Head covering ──
  if(hijab) g.push(`<path d="M25.6 57 Q23.4 26 50 23.6 Q76.6 26 74.4 57 Q72.2 33 50 30.4 Q27.8 33 25.6 57 Z" fill="${avaShade(HC, .08)}"/><path d="M27 64 Q31 82 50 86.5 Q69 82 73 64 Q72.6 78 66 84 Q50 92 34 84 Q27.4 78 27 64 Z" fill="${HCd}" opacity=".55"/><path d="M33 27 Q42 22.6 50 23" fill="none" stroke="#fff" stroke-width="1.8" opacity=".25" stroke-linecap="round"/>`);
  if(c.head === 'cap') g.push(`<path d="M25.5 45 Q25 18.5 50 17.5 Q75 18.5 74.5 45 Q62 38.5 50 38.5 Q38 38.5 25.5 45 Z" fill="url(#c${u})"/><path d="M24 45.5 Q50 34.5 76 45.5 Q76.5 50 72 48.6 Q50 40.6 28 48.6 Q23.5 50 24 45.5 Z" fill="${HCd}"/><circle cx="50" cy="18.6" r="2" fill="${HCd}"/>`);
  if(c.head === 'beanie') g.push(`<path d="M25 46 Q24 15 50 14 Q76 15 75 46 Z" fill="url(#c${u})"/><rect x="23.5" y="40" width="53" height="9" rx="4.5" fill="${HCd}"/><circle cx="50" cy="12.5" r="5" fill="${avaShade(HC, .35)}"/>`);
  if(c.head === 'strawberry') g.push(`<path d="M24.5 46 Q22.5 13 50 12 Q77.5 13 75.5 46 Z" fill="#f05a8a"/><path d="M24.5 46 Q22.5 13 50 12" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/>${[[34, 26], [44, 19], [56, 19], [66, 26], [39, 35], [50, 28], [61, 35], [30, 37], [70, 37]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.2" ry="1.8" fill="#ffe08a"/>`).join('')}<path d="M23 42 Q50 36 77 42 L77 48.5 Q50 42.5 23 48.5 Z" fill="#5cc46a"/><path d="M50 12 Q46 4 40 5 Q44 10 50 12 Q55 4 61 6 Q56 10 50 12 Z" fill="#3fa34d"/>`);
  if(c.extra === 'bow') g.push(`<g transform="translate(${c.hair === 'bun' ? '50 26' : '66 27'})"><path d="M0 0 L-7 -4 Q-9 0 -7 4 Z M0 0 L7 -4 Q9 0 7 4 Z" fill="#ec4899"/><circle r="2.2" fill="#db2777"/></g>`);
  // ── Glasses ──
  if(c.glasses !== 'none') {
    const gl = c.glasses, col = gl === 'thin' ? '#c99a1c' : '#1a1a1a', w = gl === 'thin' ? 1.2 : 2.2, fill = gl === 'sun' ? '#1f2937' : '#fff', fo = gl === 'sun' ? .9 : .14;
    const lens = x => gl === 'round' || gl === 'thin' ? `<circle cx="${x}" cy="56" r="7.2" fill="${fill}" fill-opacity="${fo}" stroke="${col}" stroke-width="${w}"/>` : `<rect x="${x - 7.6}" y="50.2" width="15.2" height="11.2" rx="3" fill="${fill}" fill-opacity="${fo}" stroke="${col}" stroke-width="${w}"/>`;
    g.push(lens(41) + lens(59) + `<path d="M48.2 55.4 Q50 53.8 51.8 55.4 M33.8 54.6 L28 53.6 M66.2 54.6 L72 53.6" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`);
  }
  g.push('</g>' + arms + '</g></g>'); // close head, add arms, close .ava-up and .ava-all
  const vb = mode === 'body' ? '6 4 88 198' : mode === 'face' ? '24 37 52 44' : mode === 'outfit' ? '8 79 84 121' : '7 14 86 86';
  return `<svg viewBox="${vb}"${mode === 'body' ? ` class="ava-b ava-p-${pose}${hijab ? ' ava-still' : ''}"` : ''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${g.join('')}</svg>`;
}
let _avaUid = 0;
function avaSVG(i) {
  const a = AVATARS[i];
  if(!a) return '';
  if(a.img) return '<img src="' + a.img + '" alt="" draggable="false">';
  return a.svg.replace(/__U__/g, 'av' + (++_avaUid));
}
function myAvaCfg() { return userAvatar === AVA_CUSTOM && userAvaCfg ? userAvaCfg : null; }
function buddyCfg() { return myAvaCfg() || AVA_PRESETS[5]; } // when no avatar has been chosen yet
function avaRound() { return userAvatar >= 0 && userAvatar < AVATARS.length; }
// The avatar while it talks: one made in the maker stands with its body, a hand-drawn one shows its face in a circle
function avaFigure(pose) {
  if(avaRound()) return `<div class="ava-fig-round" style="background:${AVATARS[userAvatar].bg}">${avaSVG(userAvatar)}</div>`;
  return avaDraw(buddyCfg(), { mode: 'body', pose: pose || 'idle' });
}
function renderAvaGrid(id, sel, pickFn) {
  const el = document.getElementById(id);
  if(!el) return;
  const tile = (i, bg, svg, label) => `<button type="button" class="ava-opt${i === sel ? ' on' : ''}" style="background:${bg}" role="radio" aria-checked="${i === sel}" aria-label="${label}" onclick="vibe(15); ${pickFn}(${i})">${svg}</button>`;
  el.innerHTML = (userAvaCfg ? tile(AVA_CUSTOM, avaBg(userAvaCfg), avaDraw(userAvaCfg), 'الأفتار بتاعك') : '') + AVATARS.map((a, i) => tile(i, a.bg, avaSVG(i), 'أفتار ' + (i + 1))).join('');
}
// The avatar replaces the first letter of the name (the letter stays if no avatar was chosen)
function paintAva(el) {
  if(!el) return;
  const c = myAvaCfg(), a = AVATARS[userAvatar];
  el.classList.toggle('has-ava', !!(c || a));
  el.style.background = c ? avaBg(c) : a ? a.bg : '';
  if(c) el.innerHTML = avaDraw(c);
  else if(a) el.innerHTML = avaSVG(userAvatar);
  else el.textContent = userName ? userName.charAt(0).toUpperCase() : '؟';
}
