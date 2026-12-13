// Avatar drawing: every avatar (the eight ready-made ones and the ones users build) is drawn from a settings object.

// ═════════ Avatar: draws a full-body avatar from settings (like Snapchat) ═════════
// Each avatar is an object holding the face shape, hair, eyes, clothes... and avaDraw renders it as SVG
// mode 'head' = face and shoulders only (for the small circles) · 'body' = standing, full body · 'face' and 'outfit' = the option thumbnails in the avatar maker
// pose: idle (standing) · cheer (happy, arms up) · wave (waving hello) · thumb (never mind 👍) · sad (wrong answer)
const AVA_SKINS = ['#fbd9c0', '#f6c8a6', '#ecb48c', '#d9a27a', '#b87a50', '#8f5a3a', '#6a3f27'];
const AVA_HAIR_COLORS = ['#141010', '#3b2a20', '#6b4423', '#9a6534', '#d8a85a', '#b5532a', '#9ca3af', '#be185d'];
const AVA_EYE_COLORS = ['#3b2314', '#6b4423', '#b5793a', '#3d7a5c', '#3f7fbf', '#6b7280'];
const AVA_CLOTH_COLORS = ['#6366f1', '#ec4899', '#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#7f1d3a', '#1f2937', '#9ca3af', '#ffffff', '#a16207', '#f472b6'];
const AVA_SHOE_COLORS = ['#ffffff', '#1f2937', '#7c4a2a', '#ef4444', '#6366f1'];
const AVA_BGS = ['#c4b5fd', '#f9a8d4', '#beb7fe', '#fcd34d', '#fca5a5', '#99e6cf', '#f6a530', '#93c5fd', '#d1d5db'];
// The options shown in the avatar maker (id + Arabic label)
const AVA_OPTS = {
  face: [['round', 'مدوّر'], ['oval', 'طويل'], ['wide', 'عريض'], ['chubby', 'خدود']],
  hair: [['short', 'قصير'], ['curly', 'كيرلي'], ['spiky', 'واقف'], ['buzz', 'محلوق'], ['afro', 'أفرو'], ['long', 'طويل'], ['wavy', 'مموّج'], ['bob', 'بوب'], ['ponytail', 'ديل حصان'], ['bun', 'كعكة'], ['side', 'على جنب'], ['braids', 'ضفاير'], ['bald', 'أصلع']],
  brows: [['soft', 'هادي'], ['straight', 'مستقيم'], ['arched', 'مقوّس'], ['thick', 'تقيل']],
  eyes: [['round', 'مدوّرة'], ['lash', 'برموش'], ['sleepy', 'نعسانة'], ['smile', 'بتضحك'], ['wink', 'غمزة']],
  nose: [['button', 'صغيرة'], ['round', 'مدوّرة'], ['line', 'طويلة']],
  mouth: [['smile', 'ابتسامة'], ['grin', 'ضحكة'], ['small', 'صغيرة'], ['open', 'مفتوح'], ['tongue', 'لسان']],
  beard: [['none', 'من غير'], ['stubble', 'خفيفة'], ['mustache', 'شنب'], ['goatee', 'سكسوكة'], ['beard', 'دقن']],
  glasses: [['none', 'من غير'], ['round', 'مدوّرة'], ['square', 'مربعة'], ['thin', 'رفيعة'], ['sun', 'شمس']],
  head: [['none', 'من غير'], ['hijab', 'حجاب'], ['cap', 'كاب'], ['beanie', 'آيس كاب'], ['kufi', 'طاقية'], ['headphones', 'سماعات'], ['crown', 'تاج'], ['strawberry', 'فراولة']],
  extra: [['none', 'من غير'], ['earrings', 'حلق'], ['freckles', 'نمش'], ['bow', 'فيونكة'], ['flower', 'وردة'], ['scarf', 'كوفية']],
  top: [['tshirt', 'تيشيرت'], ['hoodie', 'هودي'], ['shirt', 'قميص'], ['jacket', 'جاكيت'], ['sweater', 'بلوفر'], ['jersey', 'فانلة كورة'], ['suit', 'بدلة'], ['dress', 'فستان'], ['galabeya', 'جلابية'], ['abaya', 'عباية']],
  bottom: [['pants', 'بنطلون'], ['shorts', 'شورت'], ['skirt', 'جيبة']]
};
const AVA_LONG_TOPS = ['dress', 'galabeya', 'abaya'];   // cover the legs: no separate bottom
const AVA_SHORT_SLEEVES = ['tshirt', 'jersey'];          // bare forearms
const AVA_DEFAULT = { skin: '#f6c8a6', face: 'round', hair: 'short', hairC: '#3b2a20', brows: 'soft', eyes: 'round', eyeC: '#6b4423', nose: 'button', mouth: 'smile', beard: 'none', glasses: 'none', head: 'none', headC: '#9ca3af', extra: 'none', top: 'tshirt', topC: '#6366f1', bottom: 'pants', bottomC: '#1f2937', shoes: '#ffffff', bg: '#c4b5fd' };
// The eight ready-made avatars (also the starting points in the avatar maker). Their order is saved in users' data: do not reorder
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
// The eight ready-made avatars: the presets, drawn like any other (userAvatar = index; AVA_CUSTOM = the user's own)
const AVATARS = AVA_PRESETS.map(cfg => ({ cfg, get bg() { return avaBg(cfg); } }));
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
/**
 * Draws an avatar as SVG. Canvas: 120 wide, head centred at (60, 58), feet on y = 199.
 * Style: big head, large glossy eyes, soft gradients, and a thin darker rim on every shape.
 * opt.mode: 'head' (the small circles) · 'body' (standing, animated) · 'face' / 'outfit' (maker thumbnails)
 * opt.pose: idle · wave · cheer · thumb · sad — the pose also sets the expression.
 */
function avaDraw(cfg, opt) {
  const c = avaFix(cfg), o = opt || {}, mode = o.mode || 'head', pose = o.pose || 'idle', u = 'a' + (++_avaN), sh = avaShade;
  const S = c.skin, Sd = sh(S, -.16), Sl = sh(S, .35), H = c.hairC, Hd = sh(H, -.35), Hl = sh(H, .28);
  const T = c.topC, Td = sh(T, -.25), Tr = sh(T, -.4), B = c.bottomC, Bd = sh(B, -.3), HC = c.headC, HCd = sh(HC, -.22);
  const hijab = c.head === 'hijab', longTop = AVA_LONG_TOPS.includes(c.top), ink = '#2a1c17';
  const rim = (col, w) => `stroke="${col}" stroke-width="${w || 1.3}" stroke-linejoin="round" stroke-linecap="round"`;
  const hl = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.4" opacity=".28" stroke-linecap="round"/>`;
  const n1 = v => +v.toFixed(1);
  const g = [];
  // ── Colour gradients ──
  g.push(`<defs><radialGradient id="s${u}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="${Sl}"/><stop offset=".55" stop-color="${S}"/><stop offset="1" stop-color="${Sd}"/></radialGradient>`
    + `<linearGradient id="h${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${Hl}"/><stop offset=".5" stop-color="${H}"/><stop offset="1" stop-color="${Hd}"/></linearGradient>`
    + `<linearGradient id="t${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(T, .22)}"/><stop offset="1" stop-color="${Td}"/></linearGradient>`
    + `<linearGradient id="b${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(B, .15)}"/><stop offset="1" stop-color="${Bd}"/></linearGradient>`
    + `<linearGradient id="c${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sh(HC, .22)}"/><stop offset="1" stop-color="${HCd}"/></linearGradient>`
    + `<radialGradient id="e${u}" cx="50%" cy="72%" r="70%"><stop offset="0" stop-color="${sh(c.eyeC, .35)}"/><stop offset="1" stop-color="${sh(c.eyeC, -.45)}"/></radialGradient></defs>`);
  // ── Behind the body: long hair, or the back of a hijab (it moves with the head) ──
  let back = '';
  if(hijab) back = `<path d="M60 16 Q18 16 19 62 Q19 96 30 118 Q60 132 90 118 Q101 96 101 62 Q102 16 60 16 Z" fill="url(#c${u})" ${rim(HCd)}/>`;
  else {
    const bp = {
      long: 'M22 62 Q18 16 60 15 Q102 16 98 62 L102 124 Q92 134 81 126 L80 96 L40 96 L39 126 Q28 134 18 124 Z',
      wavy: 'M22 62 Q18 16 60 15 Q102 16 98 62 Q105 76 99 90 Q106 104 100 118 Q96 132 82 126 L80 96 L40 96 L38 126 Q24 132 20 118 Q14 104 21 90 Q15 76 22 62 Z',
      bob: 'M22 62 Q18 16 60 15 Q102 16 98 62 Q101 84 94 96 Q60 104 26 96 Q19 84 22 62 Z',
      braids: 'M22 62 Q18 16 60 15 Q102 16 98 62 L98 84 L22 84 Z',
      ponytail: 'M86 28 Q112 30 109 68 Q107 96 94 110 Q101 80 91 52 Z',
      afro: 'M60 2 Q108 2 108 44 Q108 72 88 80 L32 80 Q12 72 12 44 Q12 2 60 2 Z'
    }[c.hair];
    if(bp) back = `<path d="${bp}" fill="${c.hair === 'afro' ? H : `url(#h${u})`}" ${rim(Hd)}/>`;
    if(c.hair === 'bun') back = `<circle cx="60" cy="11" r="10.5" fill="url(#h${u})" ${rim(Hd)}/>`;
    if(c.hair === 'afro') for(let i = 0; i < 13; i++) { const a = Math.PI * (1.08 - i / 12 * 1.16); back += `<circle cx="${n1(60 + 45 * Math.cos(a))}" cy="${n1(44 - 39 * Math.sin(a))}" r="9" fill="${H}" ${rim(Hd, 1)}/>`; }
  }
  g.push(`<ellipse class="ava-sh" cx="60" cy="201" rx="27" ry="4.2" fill="#1e1b4b" opacity=".14"/><g class="ava-all">`);
  g.push(`<g class="ava-up"><g class="ava-hd">${back}</g></g>`);
  // ── Legs and shoes (they stay planted; everything from the waist up sits in .ava-up so it can breathe) ──
  const shoeR = sh(c.shoes, -.35);
  const shoe = x => `<path d="M${x - 9.5} 196 Q${x - 10.5} 185.5 ${x} 185 Q${x + 10.5} 185.5 ${x + 9.5} 196 Q${x + 9} 199 ${x + 5} 199 L${x - 5} 199 Q${x - 9} 199 ${x - 9.5} 196 Z" fill="${c.shoes}" ${rim(shoeR)}/><path d="M${x - 9.4} 195 L${x + 9.4} 195" stroke="${shoeR}" stroke-width="1.6" opacity=".5"/><ellipse cx="${x - 3}" cy="189" rx="3" ry="1.6" fill="#fff" opacity=".35"/>`;
  const bareLegs = y => `<rect x="45" y="${y}" width="11.5" height="${189 - y}" rx="5" fill="${S}" ${rim(Sd)}/><rect x="63.5" y="${y}" width="11.5" height="${189 - y}" rx="5" fill="${S}" ${rim(Sd)}/>`;
  if(!longTop) {
    if(c.bottom === 'skirt') g.push(bareLegs(160) + `<path d="M39 146 L81 146 L88 172 Q60 181 32 172 Z" fill="url(#b${u})" ${rim(Bd)}/><path d="M48 150 L45 174 M60 150 L60 177 M72 150 L75 174" stroke="${Bd}" stroke-width="1.2" opacity=".4" stroke-linecap="round"/>`);
    else if(c.bottom === 'shorts') g.push(bareLegs(158) + `<path d="M40 146 L80 146 L80.5 166 Q80 170 76 170 L65 170 Q62 170 61.5 167 L60 160 L58.5 167 Q58 170 55 170 L44 170 Q40 170 39.5 166 Z" fill="url(#b${u})" ${rim(Bd)}/>`);
    else g.push(`<path d="M40 146 L80 146 L78 184 Q77 189 72 189 L66 189 Q62.5 189 62 184 L60 164 L58 184 Q57.5 189 54 189 L48 189 Q43 189 42 184 Z" fill="url(#b${u})" ${rim(Bd)}/>`);
  }
  g.push(`<g class="ava-ft1">${shoe(50)}</g><g class="ava-ft2">${shoe(70)}</g>` + `<g class="ava-up">`);
  // ── Neck and clothes ──
  g.push(`<rect x="53" y="92" width="14" height="14" rx="5" fill="${Sd}"/>`);
  const torso = c.top === 'dress' ? 'M41 112 Q41 100 53 100 L67 100 Q79 100 79 112 L82 150 Q84 170 92 186 Q60 196 28 186 Q36 170 38 150 Z'
    : longTop ? 'M40 113 Q40 100 53 100 L67 100 Q80 100 80 113 L85 187 Q60 194 35 187 Z'
    : 'M40 113 Q40 100 53 100 L67 100 Q80 100 80 113 L82 148 Q82 157 73 157 L47 157 Q38 157 38 148 Z';
  if(c.top === 'hoodie') g.push(`<path d="M41 104 Q60 118 79 104 Q78 92 60 91 Q42 92 41 104 Z" fill="${Td}" ${rim(Tr)}/>`);
  g.push(`<path d="${torso}" fill="url(#t${u})" ${rim(Tr)}/><path d="M44 110 Q46 103 54 102.5" fill="none" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/>`);
  const neckline = `<path d="M51.5 100.5 Q60 108.5 68.5 100.5" fill="${S}" ${rim(Tr)}/>`;
  const detail = {
    tshirt: neckline,
    hoodie: `<path d="M48 101 Q60 111 72 101" fill="none" stroke="${Tr}" stroke-width="1.6"/><path d="M55 107 L54 121 M65 107 L66 121" stroke="${sh(T, .6)}" stroke-width="1.6" stroke-linecap="round"/><path d="M46 134 L74 134 L72 148 L48 148 Z" fill="${Td}" opacity=".5"/>`,
    shirt: `<path d="M52 100 L60 110 L55.5 114 L49 103 Z M68 100 L60 110 L64.5 114 L71 103 Z" fill="${sh(T, .45)}" ${rim(Tr, 1)}/>${[119, 129, 139, 149].map(y => `<circle cx="60" cy="${y}" r="1.3" fill="${Tr}"/>`).join('')}`,
    jacket: `<path d="M53 100 L67 100 L65 157 L55 157 Z" fill="#fff"/><path d="M53 100 L58.5 119 L55 123 L49 104 Z M67 100 L61.5 119 L65 123 L71 104 Z" fill="${Td}" ${rim(Tr, 1)}/>`,
    sweater: `<path d="M51 100.5 Q60 110 69 100.5" fill="none" stroke="${Td}" stroke-width="3.4" stroke-linecap="round"/><path d="M38.4 149 L81.6 149" stroke="${Td}" stroke-width="5" opacity=".7"/>`,
    dress: neckline + `<path d="M39.6 140 Q60 146 80.4 140" fill="none" stroke="${Td}" stroke-width="2.6" opacity=".7"/><path d="M48 150 Q44 170 38 188 M72 150 Q76 170 82 188" fill="none" stroke="${Td}" stroke-width="1.2" opacity=".4" stroke-linecap="round"/>`,
    suit: `<path d="M53 100 L67 100 L63.5 157 L56.5 157 Z" fill="#fff"/><path d="M57.4 104 L62.6 104 L64 128 L60 134 L56 128 Z" fill="#dc2626" ${rim('#991b1b', 1)}/><path d="M53 100 L58 126 L52 132 L47 105 Z M67 100 L62 126 L68 132 L73 105 Z" fill="${Td}" ${rim(Tr, 1)}/><circle cx="60" cy="143" r="1.4" fill="${Tr}"/><circle cx="60" cy="151" r="1.4" fill="${Tr}"/>`,
    jersey: neckline + `<path d="M39 122 L81 122 M38.6 132 L81.4 132" stroke="#fff" stroke-width="3.4" opacity=".85"/><text x="60" y="149" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="900" fill="#fff">10</text>`,
    galabeya: `<path d="M52 100 L60 108 L68 100" fill="none" stroke="${Tr}" stroke-width="1.6"/><path d="M60 108 L60 132" stroke="${Tr}" stroke-width="1.4"/>${[114, 121, 128].map(y => `<circle cx="60" cy="${y}" r="1.2" fill="${sh(T, .6)}"/>`).join('')}<path d="M36 181 Q60 188 84 181" fill="none" stroke="${Td}" stroke-width="1.6" opacity=".6"/>`,
    abaya: `<path d="M52 100 L60 109 L68 100" fill="none" stroke="${sh(T, .5)}" stroke-width="1.8"/><path d="M60 109 L60 190" stroke="${sh(T, .5)}" stroke-width="1.6" opacity=".7"/><path d="M36 181 Q60 188 84 181" fill="none" stroke="${sh(T, .5)}" stroke-width="1.8" opacity=".7"/>`
  }[c.top];
  if(detail) g.push(detail);
  if(c.extra === 'scarf' && !hijab) g.push(`<path d="M44 99 Q60 110 76 99 L77 107 Q60 118 43 107 Z" fill="url(#c${u})" ${rim(HCd)}/><path d="M66 108 L72 132 L62 132 L60 111 Z" fill="url(#c${u})" ${rim(HCd)}/><path d="M63 127 L71 127" stroke="${HCd}" stroke-width="1.4"/>`);
  if(hijab) g.push(`<path d="M32 98 Q26 116 36 126 Q60 138 84 126 Q94 116 88 98 Z" fill="url(#c${u})" ${rim(HCd)}/><path d="M42 114 Q60 126 78 114" fill="none" stroke="${HCd}" stroke-width="1.4" opacity=".5"/>`);
  // ── Arms: shoulder → elbow → wrist. Drawn last (over the head) so raised hands stay visible.
  //    Each arm is a group that rotates at the shoulder; the forearm is a nested group that rotates at the elbow.
  //    Coordinates are for the left arm; the right arm mirrors them. ──
  const AP = { hang: [[35.5, 124], [35, 139]], up: [[25, 97], [17, 77]], wave: [[23, 103], [16, 82]], thumb: [[25.5, 125], [30, 109]], point: [[33, 97], [25.5, 84]] };
  const armKinds = { idle: ['hang', 'hang'], cheer: ['up', 'up'], wave: ['hang', 'wave'], thumb: ['hang', 'thumb'], sad: ['hang', 'hang'], explain: ['hang', 'point'], board: ['point', 'hang'] }[pose] || ['hang', 'hang'];
  const arm = (i, kind) => {
    const m = x => i ? 120 - x : x, sx = m(42), sy = 109, ex = m(AP[kind][0][0]), ey = AP[kind][0][1], hx = m(AP[kind][1][0]), hy = AP[kind][1][1];
    const len = Math.hypot(hx - ex, hy - ey), ux = (hx - ex) / len, uy = (hy - ey) / len;
    let vx = -uy, vy = ux; if(vx * (60 - hx) < 0) { vx = -vx; vy = -vy; } // unit vector pointing at the body: the thumb sits on that side
    const short = AVA_SHORT_SLEEVES.includes(c.top), fillC = short ? S : T, outC = short ? Sd : Tr, wU = 10.6, wF = 9.8;
    const seg = (x1, y1, x2, y2, col, w) => `<path d="M${n1(x1)} ${n1(y1)} L${n1(x2)} ${n1(y2)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    const px = hx + ux * 4.4, py = hy + uy * 4.4, ang = n1(Math.atan2(uy, ux) * 180 / Math.PI);
    const sk = `fill="${S}" ${rim(Sd, 1)}`;
    let hand;
    if(kind === 'thumb') hand = `<rect x="${n1(px - 2.5)}" y="${n1(py - 14)}" width="5" height="11" rx="2.5" ${sk}/><circle cx="${n1(px)}" cy="${n1(py)}" r="6.6" fill="url(#s${u})" ${rim(Sd, 1)}/><path d="M${n1(px - 3.6)} ${n1(py - .4)} h7.2 M${n1(px - 3.4)} ${n1(py + 2.6)} h6.8" stroke="${Sd}" stroke-width=".9" stroke-linecap="round" opacity=".8"/>`;
    else {
      const tx = n1(px + vx * 5 - ux * 1.6), ty = n1(py + vy * 5 - uy * 1.6);
      hand = `<ellipse cx="${tx}" cy="${ty}" rx="3.2" ry="2.4" transform="rotate(${ang} ${tx} ${ty})" ${sk}/>`;
      if(kind !== 'hang') hand += [-1.5, -.5, .5, 1.5].map(k => `<circle cx="${n1(px + ux * 5.6 + vx * k * 2.7)}" cy="${n1(py + uy * 5.6 + vy * k * 2.7)}" r="2.3" ${sk}/>`).join(''); // open palm: four finger tips
      hand += `<ellipse cx="${n1(px)}" cy="${n1(py)}" rx="6.5" ry="6" transform="rotate(${ang} ${n1(px)} ${n1(py)})" fill="url(#s${u})" ${rim(Sd, 1)}/>`;
    }
    const fo = `<g class="ava-fore" style="transform-origin:${n1(ex)}px ${n1(ey)}px">`;
    // Outlines first, fills second, so upper arm and forearm read as one limb with a clean edge against the torso
    let s = `<g class="ava-arm ava-arm${i} ava-a-${kind}" style="transform-origin:${sx}px ${sy}px">`;
    s += seg(sx, sy, ex, ey, outC, wU + 2.6) + fo + seg(ex, ey, hx, hy, outC, wF + 2.6) + '</g>' + seg(sx, sy, ex, ey, fillC, wU);
    s += fo + seg(ex, ey, hx, hy, fillC, wF) + (short ? '' : seg(hx - ux * 1.4, hy - uy * 1.4, hx, hy, Td, wF)) + hand + '</g>';
    if(short) { const k = .55, qx = sx + (ex - sx) * k, qy = sy + (ey - sy) * k; s += seg(sx, sy, qx, qy, Tr, 15) + seg(sx, sy, qx, qy, T, 12.4); }
    return s + '</g>';
  };
  const arms = arm(0, armKinds[0]) + arm(1, armKinds[1]);
  // ── Head group (tilts as one piece) ──
  g.push('<g class="ava-hd">');
  const F = { round: [1, 1], oval: [.93, 1.02], wide: [1.06, .97], chubby: [1.03, 1] }[c.face], earX = 35.4 * F[0];
  if(!hijab) [60 - earX, 60 + earX].forEach(x => g.push(`<ellipse cx="${n1(x)}" cy="64" rx="6" ry="7.5" fill="url(#s${u})" ${rim(Sd)}/><ellipse cx="${n1(x)}" cy="64.5" rx="2.6" ry="4" fill="${Sd}" opacity=".5"/>`));
  if(c.extra === 'earrings' && !hijab) [60 - earX, 60 + earX].forEach(x => g.push(`<circle cx="${n1(x)}" cy="73.5" r="2.6" fill="#f5c542" ${rim('#c99a1c', .8)}/>`));
  g.push(`<path d="M60 22 Q94 22 95 58 Q95 80 82 89 Q72 96 60 96 Q48 96 38 89 Q25 80 25 58 Q26 22 60 22 Z" transform="translate(60 58) scale(${F[0]} ${F[1]}) translate(-60 -58)" fill="url(#s${u})" ${rim(Sd)}/><ellipse cx="46" cy="38" rx="13" ry="7" fill="#fff" opacity=".18"/>`);
  if(c.face === 'chubby') g.push(`<ellipse cx="34" cy="78" rx="10" ry="8.5" fill="${S}"/><ellipse cx="86" cy="78" rx="10" ry="8.5" fill="${S}"/>`);
  // ── Beard ──
  const mus = `<path d="M49 76.6 Q55 72.6 60 75.6 Q65 72.6 71 76.6 Q65 79.6 60 78.2 Q55 79.6 49 76.6 Z" fill="${H}"/>`;
  const beard = {
    stubble: `<path d="M27 64 Q28 86 60 95 Q92 86 93 64 Q88 84 60 87 Q32 84 27 64 Z" fill="${H}" opacity=".2"/>`,
    mustache: mus,
    goatee: mus + `<path d="M53 88 Q60 86 67 88 Q66 95.4 60 96.4 Q54 95.4 53 88 Z" fill="${H}"/>`,
    beard: `<path d="M26 60 Q25 82 38 90 Q49 97 60 97 Q71 97 82 90 Q95 82 94 60 Q90 73 80 76 Q70 71.6 60 73.4 Q50 71.6 40 76 Q30 73 26 60 Z" fill="url(#h${u})" ${rim(Hd)}/>`
  }[c.beard];
  if(beard) g.push(beard);
  // ── Cheeks and freckles ──
  const blush = ['#8f5a3a', '#6a3f27', '#b87a50'].includes(S) ? .22 : .32;
  g.push(`<ellipse cx="37" cy="74" rx="6.5" ry="3.8" fill="#ff6b81" opacity="${blush}"/><ellipse cx="83" cy="74" rx="6.5" ry="3.8" fill="#ff6b81" opacity="${blush}"/>`);
  if(c.extra === 'freckles') [[34, 69], [38, 71.5], [33, 73], [86, 69], [82, 71.5], [87, 73]].forEach(([x, y]) => g.push(`<circle cx="${x}" cy="${y}" r=".9" fill="${Sd}"/>`));
  // ── Eyes: the pose can override them (laughing when cheering, looking down when sad) ──
  const eyeKind = pose === 'cheer' ? 'smile' : c.eyes, lookY = pose === 'sad' ? 1.8 : 0;
  const arc = x => `<path d="M${x - 6.5} 65 Q${x} 56 ${x + 6.5} 65" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  const eye = (x, side) => {
    if(eyeKind === 'smile' || (eyeKind === 'wink' && side > 0)) return arc(x);
    let e = `<ellipse cx="${x}" cy="63" rx="7.4" ry="8.6" fill="#fff"/><ellipse cx="${x + side * .6}" cy="${63.8 + lookY}" rx="5.8" ry="6.8" fill="url(#e${u})"/><ellipse cx="${x + side * .6}" cy="${63.6 + lookY}" rx="3.2" ry="4" fill="#17100d"/><circle cx="${x + 2.4}" cy="${60.2 + lookY}" r="2.3" fill="#fff"/><circle cx="${x - 2}" cy="${66.6 + lookY}" r="1.1" fill="#fff" opacity=".85"/>`;
    if(eyeKind === 'sleepy' || pose === 'sad') e += `<path d="M${x - 8.4} 62.4 Q${x} 56.4 ${x + 8.4} 62.4 L${x + 8.4} 52 L${x - 8.4} 52 Z" fill="${S}"/><path d="M${x - 7.8} 62.4 Q${x} 58.2 ${x + 7.8} 62.4" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
    else e += `<path d="M${x - 7.8} 61 Q${x} 51.6 ${x + 7.8} 61" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
    if(eyeKind === 'lash') e += `<path d="M${x + side * 7.2} 59.6 l${side * 3.2} -2.2 M${x + side * 5.4} 57 l${side * 2.2} -3" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`;
    return e;
  };
  g.push('<g class="ava-eyes">' + eye(45, -1) + eye(75, 1) + '</g>');
  // ── Eyebrows (raised when happy, slanted when sad) ──
  const bc = hijab ? '#3b2a20' : (c.hair === 'bald' ? sh(S, -.45) : sh(H, -.15));
  const brow = { soft: ['M37 51 Q45 46 52 50', 2.8], straight: ['M37 50 L52 49', 3.2], arched: ['M37 52 Q44 43.5 52 49', 2.5], thick: ['M36.5 51 Q45 45 52.5 49.5', 4.2] }[c.brows];
  const bt = pose === 'sad' ? 'rotate(-13 45 49)' : pose === 'cheer' || pose === 'thumb' ? 'translate(0 -1.6)' : '';
  const browPath = `<path d="${brow[0]}" transform="${bt}" fill="none" stroke="${bc}" stroke-width="${brow[1]}" stroke-linecap="round"/>`;
  g.push(`<g class="ava-brows">${browPath}<g transform="translate(120 0) scale(-1 1)">${browPath}</g></g>`);
  // ── Nose and mouth ──
  g.push({ button: `<path d="M57.6 72.4 Q60 75 62.4 72.4" fill="none" stroke="${Sd}" stroke-width="1.8" stroke-linecap="round"/>`, round: `<ellipse cx="60" cy="72.6" rx="3.1" ry="2.1" fill="${Sd}" opacity=".6"/>`, line: `<path d="M60.6 65 Q57.8 71 61.2 73.4" fill="none" stroke="${Sd}" stroke-width="1.8" stroke-linecap="round"/>` }[c.nose]);
  const mouth = pose === 'sad' ? 'sad' : pose === 'cheer' || pose === 'wave' ? (c.mouth === 'open' || c.mouth === 'tongue' ? c.mouth : 'grin') : pose === 'thumb' ? 'smile' : c.mouth;
  const openMouth = (d, tongue) => `<path d="${d}" fill="#7a2430" ${rim('#5c1a24', 1)}/>${tongue}`;
  g.push('<g class="ava-mouth ava-mo">' + {
    smile: '<path d="M52 79 Q60 86.5 68 79" fill="none" stroke="#a23a3a" stroke-width="2.6" stroke-linecap="round"/>',
    small: '<path d="M55 80 Q60 84 65 80" fill="none" stroke="#a23a3a" stroke-width="2.6" stroke-linecap="round"/>',
    sad: '<path d="M53 84 Q60 78.4 67 84" fill="none" stroke="#a23a3a" stroke-width="2.6" stroke-linecap="round"/>',
    grin: openMouth('M50.5 78 Q60 81 69.5 78 Q68 90 60 90 Q52 90 50.5 78 Z', '<path d="M52.2 79 Q60 81.6 67.8 79 L67.2 81.8 Q60 84 52.8 81.8 Z" fill="#fff"/><ellipse cx="60" cy="87.2" rx="4.4" ry="2.1" fill="#f0667a"/>'),
    open: openMouth('M54 78.6 Q60 80.4 66 78.6 Q65.4 89 60 89 Q54.6 89 54 78.6 Z', '<ellipse cx="60" cy="86.6" rx="3.4" ry="1.8" fill="#f0667a"/>'),
    tongue: openMouth('M51 78 Q60 81 69 78 Q67.6 87 60 87 Q52.4 87 51 78 Z', '<path d="M52.6 79 Q60 81.6 67.4 79 L67 81.4 Q60 83.4 53 81.4 Z" fill="#fff"/><path d="M55.6 84 L64.4 84 L64.4 89 Q64.4 93.4 60 93.4 Q55.6 93.4 55.6 89 Z" fill="#f0667a" stroke="#c8455a" stroke-width="1" stroke-linejoin="round"/><path d="M60 85 L60 90" stroke="#c8455a" stroke-width="1" stroke-linecap="round"/>')
  }[mouth] + '</g>');
  // ── Front hair ──
  if(!hijab) {
    const hp = (d, shine) => `<path d="${d}" fill="url(#h${u})" ${rim(Hd)}/>` + (shine ? hl(shine) : '');
    const centre = 'M23 60 Q18 16 60 15 Q102 16 97 60 Q90 34 62 30 L60 26 L58 30 Q30 34 23 60 Z', smooth = 'M23 60 Q19 17 60 16 Q101 17 97 60 Q90 36 60 33 Q30 36 23 60 Z';
    const puff = (list, r) => list.map(([x, y]) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="url(#h${u})" ${rim(Hd, 1)}/>`).join('');
    const ring = (n, cx, cy, rx, ry, a0, span) => Array.from({ length: n }, (_, i) => { const a = Math.PI * (a0 - i / (n - 1) * span); return [cx + rx * Math.cos(a), cy - ry * Math.sin(a)]; });
    const front = {
      short: hp('M23.5 60 Q17 20 48 15 Q72 9 88 22 Q102 34 96.5 60 Q94 46 84 42 Q80 30 66 34 Q50 40 36 41 Q27 46 23.5 60 Z', 'M42 20 Q58 13 76 19'),
      side: hp('M23 60 Q16 22 46 15 Q76 8 92 24 Q102 38 96.5 60 Q94 48 88 44 Q70 47 52 36 Q40 30 34 40 Q26 48 23 60 Z', 'M40 21 Q60 12 80 21'),
      buzz: hp('M24.5 58 Q21 20 60 19 Q99 20 95.5 58 Q92 38 78 35 Q60 31 42 35 Q28 38 24.5 58 Z'),
      spiky: hp('M24 58 Q20 34 32 26 L33 12 L43 21 L49 6 L57 18 L66 7 L70 20 L82 13 L81 26 Q100 36 96 58 Q93 44 82 40 Q66 34 50 38 Q32 42 24 58 Z'),
      afro: `<path d="M25 58 Q22 24 60 23 Q98 24 95 58 Q89 39 60 37 Q31 39 25 58 Z" fill="${H}"/>` + hl('M36 14 Q48 6 62 6'),
      long: hp(centre, 'M38 22 Q50 16 58 17'),
      wavy: hp(centre, 'M38 22 Q50 16 58 17'),
      braids: hp(centre, 'M38 22 Q50 16 58 17') + [22.5, 97.5].map(x => puff([0, 1, 2, 3, 4, 5].map(i => [x + (i % 2 ? 1 : -1), 70 + i * 9.4]), 5.6) + `<circle cx="${x}" cy="126.5" r="3.4" fill="${T}" ${rim(Tr, 1)}/>`).join(''),
      bob: hp('M23 60 Q19 17 60 16 Q101 17 97 60 Q93 44 78 42 Q60 47 42 42 Q27 44 23 60 Z', 'M40 23 Q55 15 76 20'),
      ponytail: hp(smooth, 'M40 23 Q55 16 76 21') + `<circle cx="89" cy="33" r="3.6" fill="${T}" ${rim(Tr, 1)}/>`,
      bun: hp(smooth, 'M40 23 Q55 16 76 21'),
      curly: puff(ring(11, 60, 46, 35, 27, 1.1, 1.2), 9) + puff(ring(7, 60, 36, 22, 14, .95, .9), 8.6) + '<circle cx="52" cy="24" r="2.4" fill="#fff" opacity=".2"/>'
    }[c.hair];
    if(front) g.push(front);
    else if(c.hair === 'bald') g.push('<ellipse cx="50" cy="30" rx="9" ry="4" fill="#fff" opacity=".22"/>');
  }
  // ── Head covering ──
  if(hijab) g.push(`<path d="M60 16 Q18 16 19 62 Q19 84 28 100 Q60 112 92 100 Q101 84 101 62 Q102 16 60 16 Z M60 30 Q31 30 30 62 Q30 86 60 92 Q90 86 90 62 Q89 30 60 30 Z" fill-rule="evenodd" fill="url(#c${u})" ${rim(HCd)}/>${hl('M36 28 Q48 20 60 20')}`);
  const cover = {
    cap: `<path d="M22 50 Q20 12 60 11 Q100 12 98 50 Q80 41 60 41 Q40 41 22 50 Z" fill="url(#c${u})" ${rim(HCd)}/><path d="M19.6 50.6 Q60 35 100.4 50.6 Q104 58 96 55.6 Q60 44 24 55.6 Q16 58 19.6 50.6 Z" fill="${HCd}" ${rim(sh(HC, -.4))}/><circle cx="60" cy="11.6" r="2.8" fill="${HCd}"/>${hl('M34 24 Q46 15 60 15')}`,
    beanie: `<path d="M22 52 Q18 8 60 7 Q102 8 98 52 Z" fill="url(#c${u})" ${rim(HCd)}/><rect x="19" y="42" width="82" height="13.6" rx="6.8" fill="${HCd}" ${rim(sh(HC, -.4))}/><circle cx="60" cy="6" r="7" fill="${sh(HC, .4)}" ${rim(HCd)}/>`,
    kufi: `<path d="M25.6 43 Q24 12 60 11 Q96 12 94.4 43 Q60 32 25.6 43 Z" fill="url(#c${u})" ${rim(HCd)}/><path d="M27 37 Q60 26 93 37" fill="none" stroke="${sh(HC, .5)}" stroke-width="1.6" stroke-dasharray="3 3" opacity=".8"/>`,
    strawberry: `<path d="M22 52 Q18 8 60 7 Q102 8 98 52 Z" fill="#f05a8a" ${rim('#c03a68')}/>${hl('M32 28 Q42 14 58 12')}${[[36, 28], [50, 19], [70, 19], [84, 28], [44, 38], [60, 30], [76, 38], [30, 40], [90, 40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#ffe08a"/>`).join('')}<path d="M19 46 Q60 37 101 46 L101 55.6 Q60 46.6 19 55.6 Z" fill="#5cc46a" ${rim('#3b9a4a')}/><path d="M60 8 Q54 -3 45 -1 Q51 6 60 8 Q67 -3 76 0 Q69 6 60 8 Z" fill="#3fa34d" ${rim('#2c7d39', 1)}/>`,
    headphones: `<path d="M22.6 62 Q19 9 60 9 Q101 9 97.4 62" fill="none" stroke="${sh(HC, -.45)}" stroke-width="6.4" stroke-linecap="round"/><path d="M22.6 62 Q19 9 60 9 Q101 9 97.4 62" fill="none" stroke="${HC}" stroke-width="3.6" stroke-linecap="round"/>${[14, 94].map(x => `<rect x="${x}" y="52" width="12" height="25" rx="5.6" fill="url(#c${u})" ${rim(sh(HC, -.45))}/>`).join('')}`,
    crown: `<path d="M38 26 L41 6 L51 18 L60 2 L69 18 L79 6 L82 26 Q60 20 38 26 Z" fill="#f8c93a" ${rim('#c9951a')}/><path d="M39.4 21.6 Q60 16 80.6 21.6" fill="none" stroke="#fff" stroke-width="1.6" opacity=".5"/><circle cx="60" cy="13" r="2.4" fill="#ef4444"/><circle cx="46.6" cy="17" r="1.8" fill="#38bdf8"/><circle cx="73.4" cy="17" r="1.8" fill="#38bdf8"/>`
  }[c.head];
  if(cover) g.push(cover);
  if(c.extra === 'bow') g.push(`<g transform="translate(${c.hair === 'bun' ? '60 21' : '84 25'})"><path d="M0 0 L-9.4 -5.6 Q-12 0 -9.4 5.6 Z M0 0 L9.4 -5.6 Q12 0 9.4 5.6 Z" fill="#ec4899" ${rim('#be185d', 1)}/><circle r="3" fill="#db2777"/></g>`);
  if(c.extra === 'flower') g.push(`<g transform="translate(86 31)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5" rx="3.6" ry="4.6" transform="rotate(${a})" fill="#fb7185" ${rim('#e11d48', .8)}/>`).join('')}<circle r="3" fill="#fde047" ${rim('#ca8a04', .8)}/></g>`);
  // ── Glasses ──
  if(c.glasses !== 'none') {
    const gl = c.glasses, col = gl === 'thin' ? '#c99a1c' : '#1b1b1f', w = gl === 'thin' ? 1.6 : 2.8, sun = gl === 'sun';
    const lens = x => gl === 'round' || gl === 'thin' ? `<circle cx="${x}" cy="63" r="10.6" fill="#fff" fill-opacity=".16" stroke="${col}" stroke-width="${w}"/>` : `<rect x="${x - 10.6}" y="54" width="21.2" height="17" rx="5" fill="${sun ? '#1f2937' : '#fff'}" fill-opacity="${sun ? .92 : .16}" stroke="${col}" stroke-width="${w}"/>`;
    g.push(lens(45) + lens(75) + `<path d="M55.6 62 Q60 59.6 64.4 62 M34.4 61 L26 59 M85.6 61 L94 59" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>` + (sun ? '<path d="M38 58 L42 58 M68 58 L72 58" stroke="#fff" stroke-width="1.6" opacity=".5" stroke-linecap="round"/>' : ''));
  }
  g.push('</g>' + arms + '</g></g>'); // close head, add arms, close .ava-up and .ava-all
  const vb = mode === 'body' ? '4 -4 112 210' : mode === 'face' ? '28 40 64 56' : mode === 'outfit' ? '10 90 100 114' : '8 0 104 104';
  return `<svg viewBox="${vb}"${mode === 'body' ? ` class="ava-b ava-p-${pose}${hijab ? ' ava-still' : ''}"` : ''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${g.join('')}</svg>`;
}
function avaSVG(i) { const a = AVATARS[i]; return a ? avaDraw(a.cfg) : ''; }
function myAvaCfg() { return userAvatar === AVA_CUSTOM && userAvaCfg ? userAvaCfg : null; }
// The settings of whichever avatar the user has: their own, a ready-made one, or a default before they choose
function buddyCfg() { return myAvaCfg() || (AVATARS[userAvatar] && AVATARS[userAvatar].cfg) || AVA_PRESETS[5]; }
function avaRound() { return false; } // every avatar has a body now (ready-made ones used to be a face in a circle)
// The avatar standing and talking
function avaFigure(pose) { return avaDraw(buddyCfg(), { mode: 'body', pose: pose || 'idle' }); }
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
