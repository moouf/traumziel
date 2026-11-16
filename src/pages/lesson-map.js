// The lessons list and each lesson page drawn as a map: stations on a winding road, with the avatar standing at
// the one you are on. The screens still build their usual cards (lessons.js, course.js); lessonMap() reads those
// cards (tap action, icon, title, progress) and lays them out as stations, so nothing about what a card opens changes.

const LMAP_GAP = { lessons: 128, lesson: 108 };        // px between stations
const LMAP_DECOR = ['🌳', '🏠', '🌷', '⛲', '🌴', '🎈', '🏰', '⛰️', '🌻', '🚲']; // scenery beside the lessons road
const LMAP_BOSS = /bookQuiz|BookQuiz|s-bookquiz|s-final-exam/; // the test at the end of the road

/** kind: 'lessons' (the list of lessons) or 'lesson' (the sections inside one lesson). Returns the map's HTML. */
function lessonMap(cardsHtml, kind) {
  const box = document.createElement('div');
  box.innerHTML = cardsHtml;
  const items = [...box.children].filter(c => c.classList.contains('ls-cat-card')).map(card => {
    const q = s => card.querySelector(s), txt = s => (q(s) ? q(s).textContent.trim() : '');
    const ico = q('.ls-cat-ico'), count = /(\d+)\s*\/\s*(\d+)/.exec(txt('.ls-cat-prog'));
    const on = card.getAttribute('onclick') || '';
    return {
      on, here: card.classList.contains('here'), boss: LMAP_BOSS.test(on),
      color: card.style.borderRightColor || '#6366f1',
      icon: ico ? ico.innerHTML : '', iconBg: ico ? ico.style.background || ico.style.backgroundColor : '',
      name: txt('.ls-cat-name'), sub: txt('.ls-cat-count'),
      tracked: !!count, learned: count ? +count[1] : 0, total: count ? +count[2] : 0,
    };
  });
  if(!items.length) return cardsHtml;
  items.forEach(it => { it.pct = it.total ? Math.round(it.learned / it.total * 100) : 0; it.done = it.tracked && it.total > 0 && it.learned >= it.total; });
  // Where the avatar stands: the lesson marked "here", or inside a lesson the first section not finished yet
  let at = kind === 'lessons' ? items.findIndex(it => it.here) : items.findIndex(it => it.tracked && !it.done);
  const gap = LMAP_GAP[kind], top = kind === 'lessons' ? 96 : 88;
  // Station positions: x in % of the width (a sine wave around the middle), y in px
  // The test station is bigger: it gets extra room above it, and below it too when another station follows
  let y = top - gap;
  const pos = items.map((it, i) => { y += gap + (it.boss ? 26 : 0) + (i && items[i - 1].boss ? 34 : 0); return [50 + 24 * Math.sin(i * 1.05 + .5), y]; });
  const height = pos[pos.length - 1][1] + (items[items.length - 1].boss ? 150 : 90);
  const seg = (a, b) => `C${a[0].toFixed(1)} ${(a[1] + (b[1] - a[1]) * .55).toFixed(1)} ${b[0].toFixed(1)} ${(b[1] - (b[1] - a[1]) * .55).toFixed(1)} ${b[0].toFixed(1)} ${b[1]}`;
  const path = n => `M${pos[0][0].toFixed(1)} ${pos[0][1]} ` + pos.slice(1, n).map((p, i) => seg(pos[i], p)).join(' ');
  // The travelled part of the road reaches the station the avatar is on (or the last finished one)
  const lastDone = items.reduce((m, it, i) => (it.done ? i : m), -1), walked = Math.max(at, lastDone) + 1;
  const line = (n, cls) => n > 1 ? `<path class="${cls}" d="${path(n)}"/><path class="${cls}-dash" d="${path(n)}"/>` : '';
  let h = (kind === 'lesson' ? lessonMapHero(items) : '') + `<div class="lmap lmap-${kind}" style="height:${height}px"><svg class="lmap-road" viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true">${line(items.length, 'lmap-way')}${line(walked, 'lmap-walked')}</svg>`;
  if(kind === 'lessons') for(let i = 0; i < items.length; i++) { // scenery on the side the road is not on
    const [x, y] = pos[i];
    h += `<span class="lmap-decor" style="top:${y - 86}px;${x > 50 ? 'left:7%' : 'right:7%'}" aria-hidden="true">${LMAP_DECOR[i % LMAP_DECOR.length]}</span>`;
  }
  if(kind === 'lesson') { // section headings along the road
    const firstOther = items.findIndex(it => !it.tracked && !it.boss), boss = items.findIndex(it => it.boss);
    const pill = (i, t) => i >= 0 ? `<div class="lmap-sec" style="top:${pos[i][1] - (items[i].boss ? 84 : 62)}px"><span>${t}</span></div>` : '';
    h += pill(0, 'الكلمات') + (firstOther > 0 ? pill(firstOther, 'افهم واتمرّن') : '') + (boss > 0 ? pill(boss, 'الاختبار') : '');
  }
  items.forEach((it, i) => {
    const [x, y] = pos[i], right = x > 50, started = it.done || i === at || it.pct > 0;
    const state = it.boss ? 'boss' : it.done ? 'done' : started || !it.tracked ? 'open' : 'todo';
    const inner = it.boss ? '🏆' : kind === 'lessons' && it.done ? '✓' : it.icon;
    const tap = `onclick="${it.on.replace(/"/g, '&quot;')}"`;
    const style = `left:${x.toFixed(1)}%;top:${y}px;--c:${it.color};--p:${it.tracked ? it.pct : 0};` + (kind === 'lessons' ? '' : `--bg:${it.iconBg || 'var(--card-bg)'};`);
    h += `<button type="button" class="lmap-node ${state}${it.done ? ' fin' : ''}" style="${style}" ${tap} aria-label="${it.name.replace(/"/g, '&quot;')}"><span class="lmap-in">${inner}</span>${kind === 'lesson' && it.done ? '<i class="lmap-tick">✓</i>' : ''}</button>`;
    const bar = it.tracked && started ? `<i class="lmap-bar"><u style="width:${it.pct}%;background:${it.color}"></u></i>` : '';
    const lab = `<div class="lmap-card" ${tap}><b>${it.name}</b><span>${it.sub}</span>${bar}</div>`;
    // The last station's label sits under it; a test with stations after it gets its label at the side like the rest
    if(it.boss && i === items.length - 1) h += `<div class="lmap-lab mid" style="top:${y + 58}px">${lab}</div>`;
    else h += `<div class="lmap-lab ${right ? 'l' : 'r'}" style="top:${y}px;${right ? `right:calc(${(100 - x).toFixed(1)}% + ${it.boss ? 60 : 50}px)` : `left:calc(${x.toFixed(1)}% + ${it.boss ? 60 : 50}px)`}">${lab}</div>`;
    if(i === at) {
      const side = right ? `left:calc(${x.toFixed(1)}% + 62px)` : `left:calc(${x.toFixed(1)}% - 62px)`;
      h += `<span class="lmap-tag" style="top:${y}px;${side}">انت هنا</span><div class="lmap-me" style="top:${y}px;${side}" aria-hidden="true">${avaFigure(kind === 'lessons' ? 'wave' : 'idle')}</div>`;
    }
  });
  return h + '</div>';
}

/** The summary at the top of a lesson's map: how much of its words are learned and how many stations are left. */
function lessonMapHero(items) {
  const tracked = items.filter(it => it.tracked), sectionsLeft = tracked.filter(it => !it.done).length;
  const total = tracked.reduce((n, it) => n + it.total, 0), learned = tracked.reduce((n, it) => n + it.learned, 0), pct = total ? Math.round(learned / total * 100) : 0;
  const title = pct >= 100 ? 'خلصت كلمات الدرس 🎉' : learned ? 'كمّل من حيث وقفت' : 'يلا نبدأ الدرس';
  const left = sectionsLeft > 0 ? ` · باقيلك ${sectionsLeft} ${sectionsLeft > 2 && sectionsLeft < 11 ? 'محطات' : 'محطة'}` : '';
  return `<div class="lmap-hero"><div class="lmap-ring" style="--p:${pct}"><b>${pct}%</b></div><div><h4>${title}</h4><p>${learned} كلمة من ${total}${left}</p></div></div>`;
}
