// explain-board.js — the chalkboard the avatar teaches at (grammar "اشرحلي").
//
// One board per grammar section. While the recorded explanation plays:
//  - the words being spoken are written on the board in step with the clip;
//  - the section's examples / table rows are written one after another;
//  - in tables of word forms the base word turns into each form on the
//    board: letters that go are struck in pink, new letters are written in
//    yellow chalk (machen → ge·mach·t, sprechen → spr·i·ch·st, der → de·m);
//  - a German word the teacher says lights up where it stands on the board.
// Playback (clips, pause, skip, close) stays in explain-stage.js, which
// calls the bd* functions below. Arabic is never spoken by the device:
// recorded clips only, exactly as before.

const BD_LAT = 'A-Za-zÀ-ÖØ-öø-ÿĞğİıŞşÇç';
const BD_LAT_RE = new RegExp('[' + BD_LAT + ']');
const BD_AR_RE = /[؀-ۿ]/;
const BD_EDGE_RE = new RegExp('^[^' + BD_LAT + '0-9]+|[^' + BD_LAT + '0-9]+$', 'g');
const BD_LETTER_RE = new RegExp('[' + BD_LAT + '0-9\\u0621-\\u064A\\u0660-\\u0669]', 'g');
// Auxiliaries written in front of a form (fahren → ist gefahren) count as new
const BD_AUX = /^(ist|sind|bin|bist|seid|hat|habe|hast|haben|habt|wird|werden)$/i;

function bdEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function bdBidi(s) { return typeof avaBidiHtml === 'function' ? avaBidiHtml(bdEsc(s)) : bdEsc(s); }
// Arabic punctuation (؟ ، ؛ « ») may stick to a German word ("du؟"): it does not make it Arabic
function bdIsGerman(s) { const t = String(s == null ? "" : s).replace(/[،؛؟«»٫٬]/g, ""); return BD_LAT_RE.test(t) && !BD_AR_RE.test(t); }
function bdCore(w) { return String(w == null ? '' : w).replace(BD_EDGE_RE, ''); }
function bdKey(w) { return bdCore(w).toLowerCase(); }
function bdWords(s) { return String(s == null ? '' : s).trim().split(/\s+/).filter(Boolean); }
// Words and the separators between them (spaces, "/"): words at even indexes
function bdSplit(s) { return String(s == null ? '' : s).trim().split(/(\s+|\/)/); }
// A cell short enough to treat as word forms: German only, at most three words
function bdWordish(c) {
  const s = String(c == null ? '' : c).trim();
  return !!s && bdIsGerman(s) && bdWords(s).length <= 3 && s.length <= 30;
}
function bdReduced() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) { return false; } }

// ── Letter diff of two forms of a word ──
// Longest common subsequence, walked forward (match as early as possible);
// the same walk on the reversed words gives the "match as late as possible"
// alignment. The one with fewer separate changes reads best:
// können → k[a]nn (forward), essen → [geg]essen (backward).
function bdWalk(a, b) {
  const A = a.toLowerCase(), B = b.toLowerCase(), n = A.length, m = B.length;
  const L = [];
  for(let i = 0; i <= n; i++) L.push(new Array(m + 1).fill(0));
  for(let i = n - 1; i >= 0; i--) for(let j = m - 1; j >= 0; j--)
    L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ops = [];
  const add = (t, x, y) => { const l = ops[ops.length - 1]; if(l && l.t === t) { l.a += x; l.b += y; } else ops.push({ t, a: x, b: y }); };
  let i = 0, j = 0;
  while(i < n || j < m) {
    if(i < n && j < m && A[i] === B[j]) { add('=', a[i], b[j]); i++; j++; }
    else if(i < n && (j >= m || L[i + 1][j] >= L[i][j + 1])) { add('-', a[i], ''); i++; }
    else { add('+', '', b[j]); j++; }
  }
  return { ops, lcs: L[0][0] };
}
function bdRegions(ops) { return ops.filter((o, k) => o.t !== '=' && (k === 0 || ops[k - 1].t === '=')).length; }
function bdKept(ops) { return Math.max(0, ...ops.filter(o => o.t === '=').map(o => o.a.length)); }
function bdAlign(a, b) {
  const rev = s => [...s].reverse().join('');
  const f = bdWalk(a, b), r = bdWalk(rev(a), rev(b));
  const back = r.ops.reverse().map(o => ({ t: o.t, a: rev(o.a), b: rev(o.b) }));
  const rf = bdRegions(f.ops), rb = bdRegions(back);
  // fewer separate changes reads best; on a tie keep the longer unchanged block (geben → {ge}geben)
  return rb < rf || (rb === rf && bdKept(back) > bdKept(f.ops)) ? { ops: back, lcs: r.lcs } : f;
}
// Longest run of letters the two words share
function bdChunk(a, b) {
  const A = a.toLowerCase(), B = b.toLowerCase();
  let best = 0;
  for(let i = 0; i < A.length; i++) for(let j = 0; j < B.length; j++) {
    let k = 0;
    while(i + k < A.length && j + k < B.length && A[i + k] === B[j + k]) k++;
    if(k > best) best = k;
  }
  return best;
}
// Two words: are they forms of each other (enough shared letters), and how
// does one become the other. Unrelated words change as a whole. `loose` is
// for drawing a cell once its column is known to hold forms (mögen → magst);
// the strict test decides whether a column holds forms at all.
function bdWordDiff(a, b, loose) {
  const A = bdCore(a), B = bdCore(b);
  if(!A && !B) return { ok: true, same: true, lcs: 0, ops: [], A, B };
  const whole = [{ t: '-', a: A, b: '' }, { t: '+', a: '', b: B }];
  if(!A || !B) return { ok: false, same: false, lcs: 0, ops: whole, A, B };
  const same = A.toLowerCase() === B.toLowerCase();
  const al = bdAlign(A, B);
  const short = Math.min(A.length, B.length);
  // strict: longer words must also share a real chunk (ha·ben / ha·st), not
  // two stray letters (h·a·s·t / gem·a·ch·t)
  const ok = same || (loose ? al.lcs >= 2 && al.lcs >= 0.4 * short
    : al.lcs >= Math.max(2, Math.ceil(0.5 * short)) && (short <= 3 || bdChunk(A, B) >= 2));
  return { ok, same, lcs: al.lcs, ops: ok ? al.ops : whole, A, B };
}
// One side of a diff as HTML: 'a' = the base word (gone letters struck),
// 'b' = the new form (new letters in yellow). Punctuation around stays.
function bdWordHtml(word, core, ops, side) {
  const at = core ? word.indexOf(core) : word.length;
  let h = '';
  ops.forEach(o => {
    const s = side === 'a' ? o.a : o.b;
    if(!s) return;
    if(o.t === '=') h += bdEsc(s);
    else if(o.t === '-') h += `<span class="eb-rm">${bdEsc(s)}</span>`;
    else h += `<span class="eb-add">${bdEsc(s)}</span>`;
  });
  return bdEsc(word.slice(0, at)) + h + bdEsc(word.slice(at + core.length));
}
// A cell that is a form of `base`: the base is written first, its gone
// letters get struck, then it turns into the form with the new letters in
// yellow. Words are paired in order by shared letters (der/ein Freund →
// dem/einem Freund, du stehst auf → Steh auf!); base words left over are
// struck (zu + der → zur), extra words in the cell must be auxiliaries
// (fahren → ist gefahren) or the cell is not a form of the base.
function bdMorph(base, cell, md, loose) {
  const bt = bdSplit(base), ct = bdSplit(cell);
  const bw = bt.filter((_, i) => !(i % 2)), cw = ct.filter((_, i) => !(i % 2));
  const n = bw.length, m = cw.length;
  const D = bw.map(w => cw.map(c => bdWordDiff(w, c, loose)));
  const score = (i, j) => { const d = D[i][j]; return !bdCore(bw[i]) || !bdCore(cw[j]) || !d.ok ? -1 : d.same ? 100 + d.A.length : d.lcs; };
  const S = [];
  for(let i = 0; i <= n; i++) S.push(new Array(m + 1).fill(0));
  for(let i = n - 1; i >= 0; i--) for(let j = m - 1; j >= 0; j--) {
    const sc = score(i, j);
    S[i][j] = Math.max(S[i + 1][j], S[i][j + 1], sc >= 0 ? sc + S[i + 1][j + 1] : -1);
  }
  const dB = new Map(), dC = new Map(), pairs = [];
  for(let i = 0, j = 0; i < n && j < m;) {
    const sc = score(i, j);
    if(sc >= 0 && S[i][j] === sc + S[i + 1][j + 1]) { dB.set(i, D[i][j]); dC.set(j, D[i][j]); pairs.push([i, j]); i++; j++; }
    else if(S[i + 1][j] >= S[i][j + 1]) i++;
    else j++;
  }
  // a cell word standing where a base word went is its replacement (das → dem)
  const repl = new Set(), bounds = [[-1, -1], ...pairs, [n, m]];
  for(let k = 0; k + 1 < bounds.length; k++) {
    const [i0, j0] = bounds[k], [i1, j1] = bounds[k + 1];
    let went = false;
    for(let i = i0 + 1; i < i1; i++) if(bdCore(bw[i])) went = true;
    if(went) for(let j = j0 + 1; j < j1; j++) if(bdCore(cw[j])) repl.add(j);
  }
  let changed = false, loneOk = true;
  const keys = [], extra = new Set(), gone = new Set();
  cw.forEach((c, j) => {
    const d = dC.get(j);
    if(d) { if(!d.same) { changed = true; keys.push(bdKey(c)); } }
    else if(BD_AUX.test(bdCore(c)) || repl.has(j)) { extra.add(j); changed = true; keys.push(bdKey(c)); }
    else if(bdCore(c)) loneOk = false;
  });
  bw.forEach((w, i) => { if(!dB.has(i) && bdCore(w)) { gone.add(i); changed = true; } });
  const side = (toks, s) => {
    let wi = -1;
    return toks.map((t, i) => {
      if(i % 2) return bdEsc(t);
      wi++;
      if(s === 'a' && gone.has(wi)) return `<span class="eb-rm">${bdEsc(t)}</span>`;
      if(s === 'b' && extra.has(wi)) return `<span class="eb-add">${bdEsc(t)}</span>`;
      const d = (s === 'a' ? dB : dC).get(wi);
      return d ? bdWordHtml(t, s === 'a' ? d.A : d.B, d.ops, s) : bdEsc(t);
    }).join('');
  };
  const html = `<span class="eb-mor" dir="ltr"${md ? ` style="--md:${md}s"` : ''}><span class="eb-from">${side(bt, 'a')}</span><span class="eb-to">${side(ct, 'b')}</span></span>`;
  return { ok: dC.size > 0 && loneOk, changed, html, keys };
}

// ── Tables ──
// A German infinitive in a header or cell: lowercase, -en/-ern/-eln, or sein/tun
function bdInfinitive(s) {
  return String(s == null ? '' : s).split(/[\s/()]+/).map(bdCore)
    .find(w => /^(sein|tun)$/.test(w) || /^[a-zäöüß][a-zäöüß]+(en|ern|eln)$/.test(w)) || null;
}
// How each column is written:
//  morph  — every cell grows out of a base form: the infinitive in the header
//           (können → kann), the infinitive in the "wir" row (sprechen →
//           sprichst), the first word column in the same row (machen →
//           gemacht, der → dem) or the column just before it (mein → meine)
//  stem   — one shared stem down the column, the endings in yellow (Welch·er)
//  endcol — a column of bare endings (e, st, t, en), all yellow
function bdTablePlan(t) {
  const H = t.headers || [], R = t.rows || [];
  const C = Math.max(H.length, 0, ...R.map(r => r.length));
  const nW = j => R.filter(r => bdWordish(r[j])).length;
  const many = j => R.length > 0 && nW(j) >= Math.max(2, Math.ceil(R.length * 0.6));
  let base = -1;
  for(let j = 0; j < C; j++) if(many(j)) { base = j; break; }
  const txt = (r, j) => String(r[j] == null ? '' : r[j]).trim();
  // the "wir" row of a real pronoun column (ich, du, er/sie/es, wir, …)
  let wirRow = -1;
  for(let p = 0; p < C && wirRow < 0; p++) {
    if(R.filter(r => /^(ich|du|er|sie|es|wir|ihr)([\/ ].*)?$/i.test(txt(r, p))).length >= 3) wirRow = R.findIndex(r => /^wir$/i.test(txt(r, p)));
  }
  const fits = (j, baseOf, minN) => {
    let n = 0, ok = 0, ch = 0;
    R.forEach((r, i) => {
      const b = baseOf(r, i), c = r[j];
      if(!bdWordish(b) || !bdWordish(c)) return;
      n++;
      const m = bdMorph(b, c);
      if(m.ok && m.changed) ok++;
      if(m.changed) ch++;
    });
    return n >= (minN || 2) && ch > 0 && ok >= Math.ceil(ch * 0.5);
  };
  const head = j => String(H[j] == null ? '' : H[j]).trim();
  const plan = new Array(C).fill(null);
  // Rows named by case (Nominativ / Akkusativ / Dativ): each row grows out of the first one
  if(R.length >= 2 && R.every(r => /^(nominativ|akkusativ|dativ|genitiv)$/i.test(txt(r, 0)))) {
    for(let j = 1; j < C; j++) {
      const baseOf = (r, i) => i > 0 ? R[0][j] : null;
      if(fits(j, baseOf, 1)) plan[j] = { mode: 'morph', baseOf };
    }
    return plan;
  }
  const stemLen = (j, min) => {
    const ws = R.map(r => bdWordish(r[j]) ? bdCore(bdWords(r[j]).pop()) : '').filter(Boolean);
    if(ws.length < 3) return 0;
    let pre = ws[0].toLowerCase();
    ws.forEach(w => { const lw = w.toLowerCase(); let k = 0; while(k < pre.length && k < lw.length && pre[k] === lw[k]) k++; pre = pre.slice(0, k); });
    if(pre.length >= 4 && pre.endsWith('e')) pre = pre.slice(0, -1); // Welche|r → Welch|er
    const ends = new Set(ws.map(w => w.slice(pre.length).toLowerCase()));
    return pre.length >= min && ends.size >= 2 ? pre.length : 0;
  };
  for(let j = 0; j < C; j++) {
    if(j !== base && many(j)) {
      const hw = bdInfinitive(H[j]);
      if(hw && fits(j, () => hw)) { plan[j] = { mode: 'morph', baseOf: () => hw }; continue; }
      const wc = wirRow >= 0 ? R[wirRow][j] : null;
      const wi = wc && bdWords(wc).length === 1 ? bdInfinitive(wc) : null;
      if(wi && fits(j, () => wi)) { plan[j] = { mode: 'morph', baseOf: () => wi }; continue; }
      let len = stemLen(j, 3);
      if(len) { plan[j] = { mode: 'stem', len }; continue; }
      // a header repeated further right is a second half of the same table, not forms of it
      if(base >= 0 && !(head(j) && head(j) === head(base)) && fits(j, r => r[base])) { plan[j] = { mode: 'morph', baseOf: r => r[base] }; continue; }
      let sib = -1;
      for(let k = j - 1; k >= 0; k--) if(k !== base && many(k)) { sib = k; break; }
      if(sib >= 0 && !(head(j) && head(j) === head(sib)) && fits(j, r => r[sib])) { const k = sib; plan[j] = { mode: 'morph', baseOf: r => r[k] }; continue; }
      len = stemLen(j, 2);
      if(len) { plan[j] = { mode: 'stem', len }; continue; }
    }
    const cs = R.map(r => String(r[j] == null ? '' : r[j]).trim()).filter(Boolean);
    if(cs.length >= 3 && cs.every(c => /^[a-zäöüß]{1,3}$/i.test(c))) plan[j] = { mode: 'endcol' };
  }
  return plan;
}
function bdHlWord(w) {
  const core = bdCore(w), at = w.indexOf(core);
  return bdEsc(w.slice(0, at)) + `<span class="eb-hl">${bdEsc(core)}</span>` + bdEsc(w.slice(at + core.length));
}
// A plain cell. Longer German cells (example sentences) underline the words
// that this row's forms just produced (ist, gefahren).
function bdPlainHtml(c, hl) {
  const s = String(c == null ? '' : c);
  if(!s.trim()) return '';
  if(!bdIsGerman(s)) return bdBidi(s);
  const parts = s.split(/(\s+)/), long = parts.filter((p, i) => !(i % 2) && p).length >= 3;
  return parts.map((p, i) => (i % 2) || !long || !hl || !hl.has(bdKey(p)) ? bdEsc(p) : bdHlWord(p)).join('');
}
function bdStemHtml(c, len) {
  const ws = String(c).trim().split(/(\s+)/), last = ws.pop(), core = bdCore(last);
  if(core.length <= len) return null;
  const at = last.indexOf(core);
  return ws.map(bdEsc).join('') + bdEsc(last.slice(0, at)) + bdEsc(core.slice(0, len)) +
    `<span class="eb-add eb-end">${bdEsc(core.slice(len))}</span>` + bdEsc(last.slice(at + core.length));
}
function bdTableHtml(t) {
  const H = t.headers || [], R = t.rows || [], plan = bdTablePlan(t);
  let h = '<table class="eb-table">';
  if(H.some(x => String(x == null ? '' : x).trim())) h += '<thead><tr>' + H.map(x => `<th>${bdPlainHtml(x)}</th>`).join('') + '</tr></thead>';
  h += '<tbody>';
  R.forEach((r, i) => {
    let md = 0;
    const hl = new Set();
    const cells = r.map((c, j) => {
      const pl = plan[j], s = String(c == null ? '' : c);
      let inner = null;
      if(pl && pl.mode === 'morph' && bdWordish(s)) {
        const b = pl.baseOf(r, i);
        if(bdWordish(b) && bdKey(b) !== bdKey(s)) {
          const m = bdMorph(b, s, md ? md.toFixed(2) : 0, true);
          if(m.changed) { inner = m.html; md += 0.3; m.keys.forEach(k => hl.add(k)); }
        }
      } else if(pl && pl.mode === 'stem' && bdWordish(s)) inner = bdStemHtml(s, pl.len);
      else if(pl && pl.mode === 'endcol' && s.trim()) inner = `<span class="eb-add eb-end">${bdEsc(s)}</span>`;
      return { s, inner };
    });
    h += '<tr class="eb-row">' + cells.map(x => {
      const de = bdIsGerman(x.s);
      const keys = de ? bdWords(x.s).map(bdKey).filter(Boolean).join(' ') : '';
      const inner = x.inner != null ? x.inner : bdPlainHtml(x.s, hl);
      return `<td${de ? ' class="l" dir="ltr"' : ''}><span class="eb-c"${keys ? ` data-w="${bdEsc(keys)}"` : ''}>${inner}</span></td>`;
    }).join('') + '</tr>';
  });
  return h + '</tbody></table>';
}

// ── Example sentences ──
// German words the teacher names on their own in this section ("استخدم in"):
// underlined in yellow inside the examples.
function bdDiscussed(sec) {
  const out = new Set();
  [sec.content, sec.note].forEach(t => {
    if(!t) return;
    const ws = bdWords(t);
    ws.forEach((w, i) => {
      const k = bdKey(w);
      if(!k || !bdIsGerman(w)) return;
      const prev = i > 0 && bdIsGerman(ws[i - 1]) && !/[.،؛؟!?:,]$/.test(ws[i - 1]);
      const next = i < ws.length - 1 && bdIsGerman(ws[i + 1]) && !/[.،؛؟!?:,]$/.test(w);
      if(!prev && !next) out.add(k);
    });
  });
  return out;
}
function bdSentKey(s) { return bdWords(s).map(bdKey).filter(Boolean).join(' '); }
function bdRulesHtml(rules, hl) {
  return '<div class="eb-exs">' + rules.map(r => {
    const de = String(r.de || '').split(/(\s+)/).map((w, i) => {
      const k = bdKey(w);
      if((i % 2) || !k) return bdEsc(w);
      const core = bdCore(w), at = w.indexOf(core);
      return bdEsc(w.slice(0, at)) + `<span class="eb-w${hl.has(k) ? ' eb-hl' : ''}" data-w="${bdEsc(k)}">${bdEsc(core)}</span>` + bdEsc(w.slice(at + core.length));
    }).join('');
    return `<div class="eb-ex eb-row" data-s="${bdEsc(bdSentKey(r.de))}"><span class="eb-exde" dir="ltr">${de}</span>` +
      (r.ar ? `<span class="eb-exar">${bdBidi(r.ar)}</span>` : '') + '</div>';
  }).join('') + '</div>';
}
// The board's work area for one section: table or examples
function bdWorkHtml(sec) {
  if(!sec) return '';
  let h = '';
  if(sec.table && (sec.table.rows || []).length) h += bdTableHtml(sec.table);
  if(sec.rules && sec.rules.length) h += bdRulesHtml(sec.rules, bdDiscussed(sec));
  return h;
}

// ── The spoken words ──
// Each word is a unit revealed when the voice reaches it. German runs stay
// one unit with their own direction; punctuation right after a German run
// is its own unit, glued to the run, so it lands on the correct side.
// data-wt = how long the unit takes to say: letters + 1, plus a pause after
// punctuation (measured on the egy1 clips: ~10 letters per second, sentence
// ends land within ~0.3 s of the real pauses).
function bdWeight(w) {
  const n = (String(w).match(BD_LETTER_RE) || []).length;
  return n + 1 + (/[.؟?!]$/.test(w) ? 5 : /[،,؛:]$/.test(w) ? 2.5 : 0);
}
function bdTextHtml(text) {
  const ws = bdWords(String(text || '').replace(/<[^>]*>/g, ' '));
  const out = [];
  for(let i = 0; i < ws.length;) {
    if(bdIsGerman(ws[i])) {
      let j = i + 1;
      while(j < ws.length && bdIsGerman(ws[j]) && !/[،؛؟.!?:]$/.test(ws[j - 1])) j++;
      const full = ws.slice(i, j).join(' ');
      const m = full.match(/[،؛؟.!?:,)]+$/), trail = m ? m[0] : '', run = trail ? full.slice(0, -trail.length) : full;
      out.push(`<span class="eb-u eb-de" dir="ltr" data-wt="${bdWeight(full)}" data-w="${bdEsc(bdSentKey(run))}">${bdEsc(run)}</span>` +
        (trail ? `<span class="eb-u" data-wt="0" data-g="1">${bdEsc(trail)}</span>` : ''));
      i = j;
    } else {
      out.push(`<span class="eb-u" data-wt="${bdWeight(ws[i])}">${bdEsc(ws[i])}</span>`);
      i++;
    }
  }
  return out.join(' ');
}
// Units of one spoken segment with the fraction of the speech at which each starts
function bdUnits(seg) {
  const els = seg ? [...seg.querySelectorAll('.eb-u')] : [];
  const tot = els.reduce((a, e) => a + (+e.dataset.wt || 0), 0) || 1;
  let cum = 0, prev = 0;
  return els.map(el => {
    const at = el.dataset.g ? prev : cum / tot;
    cum += +el.dataset.wt || 0; prev = at;
    return { el, at, de: el.classList.contains('eb-de') };
  });
}

// ── Board steps and drawing ──
// One step per section that has something to say or to show. Sections with
// a table or examples but no recorded text are written silently.
function bdSteps(topic) {
  const out = [];
  ((topic && topic.sections) || []).forEach(sec => {
    const segs = [sec.content, sec.note].filter(Boolean);
    const work = !!((sec.table && (sec.table.rows || []).length) || (sec.rules && sec.rules.length));
    if(segs.length || work) out.push({ sec, segs });
  });
  return out;
}
function bdStepHtml(step) {
  const sec = step.sec || {};
  const head = (sec.tag ? `<div class="eb-tag">${bdBidi(sec.tag)}</div>` : '') + (sec.title ? `<div class="eb-title">${bdBidi(sec.title)}</div>` : '');
  const say = step.segs.length ? `<div class="eb-say">${step.segs.map(t => `<div class="eb-seg">${bdTextHtml(t)}</div>`).join('')}</div>` : '';
  const work = bdWorkHtml(sec);
  return (head ? `<div class="eb-head">${head}</div>` : '') +
    `<div class="eb-body${say && work ? '' : ' only'}">${say}${work ? `<div class="eb-work"><div class="eb-work-in">${work}</div></div>` : ''}</div>`;
}
function bdShow(board, step, fresh) {
  const surf = board && board.querySelector('.eb-surface');
  if(!surf) return;
  surf.classList.remove('eb-new');
  surf.innerHTML = bdStepHtml(step);
  void surf.offsetWidth; // restart the wipe-in animation
  if(fresh) surf.classList.add('eb-new');
  bdLayout(board);
}
function bdClear(board) {
  const surf = board && board.querySelector('.eb-surface');
  if(surf) { surf.classList.remove('eb-new'); surf.innerHTML = ''; }
}
// Side by side on a wide board (words right, work left), stacked otherwise.
// The work shrinks to fit (not below 75%), then scrolls along as it is written.
function bdLayout(board) {
  const surf = board && board.querySelector('.eb-surface'), body = surf && surf.querySelector('.eb-body');
  if(!body) return;
  const say = body.querySelector('.eb-say'), work = body.querySelector('.eb-work'), inner = work && work.querySelector('.eb-work-in');
  // One column (words above, table/examples below) whenever it fits; side by
  // side only on a wide board where one column would overflow — otherwise
  // half the board stays empty.
  const canSide = !!(say && work && surf.clientWidth >= 460 && surf.clientWidth >= surf.clientHeight * 1.25);
  body.classList.remove('side');
  if(say) say.style.maxHeight = '';
  if(!inner) return;
  work.classList.remove('scroll', 'wrap');
  inner.style.setProperty('--eb-k', '1');
  const over = () => inner.scrollHeight > work.clientHeight + 1 || inner.scrollWidth > inner.clientWidth + 1;
  if(say) { // a short table leaves the words more room
    const bodyH = body.clientHeight, need = inner.scrollHeight + 18;
    say.style.maxHeight = Math.max(bodyH * 0.48, bodyH - need) + 'px';
  }
  if(canSide && (over() || (say && say.scrollHeight > say.clientHeight + 1))) {
    body.classList.add('side');
    say.style.maxHeight = '';
  }
  let k = 1;
  // Room to spare: the table/examples grow to fill the board (up to 1.6×)
  while(!over() && k < 1.6) { k += 0.05; inner.style.setProperty('--eb-k', k.toFixed(2)); }
  while(over() && k > 0.75) { k -= 0.04; inner.style.setProperty('--eb-k', k.toFixed(2)); }
  if(inner.scrollWidth > inner.clientWidth + 1) work.classList.add('wrap');
  if(inner.scrollHeight > work.clientHeight + 1) work.classList.add('scroll');
}
// Keep the newest writing in view inside a scrolling zone
function bdFollow(zone, el) {
  if(!zone || !el || zone.scrollHeight <= zone.clientHeight + 1) return;
  const r = el.getBoundingClientRect(), z = zone.getBoundingClientRect();
  if(r.bottom > z.bottom - 4 || r.top < z.top) {
    const top = zone.scrollTop + (r.top - z.top) - zone.clientHeight * 0.45;
    zone.scrollTo({ top: Math.max(0, top), behavior: bdReduced() ? 'auto' : 'smooth' });
  }
}
// The teacher says a German word or sentence: it lights up on the board.
// Returns the lit elements so the caller can write their rows if needed.
function bdPing(board, unitEl) {
  const work = board && board.querySelector('.eb-work');
  const keys = String((unitEl && unitEl.dataset.w) || '').split(' ').filter(k => k.length >= 2);
  if(!work || !keys.length) return [];
  const hits = new Set(), sent = keys.join(' ');
  work.querySelectorAll('.eb-ex[data-s]').forEach(ex => { if(ex.dataset.s === sent) hits.add(ex.querySelector('.eb-exde')); });
  if(!hits.size) work.querySelectorAll('[data-w]').forEach(el => {
    const ws = el.dataset.w.split(' ');
    if(keys.some(k => ws.includes(k))) hits.add(el);
  });
  const list = [...hits].filter(Boolean).slice(0, 8);
  list.forEach(el => {
    el.classList.remove('eb-ping'); void el.offsetWidth; el.classList.add('eb-ping');
    clearTimeout(el._ebPing); el._ebPing = setTimeout(() => el.classList.remove('eb-ping'), 1100);
  });
  return list;
}
