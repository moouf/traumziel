// Level summary screens.

function renderSummaryCats() {
  const el = document.getElementById('summary-cats-container');
  if(!el) return;
  el.innerHTML = SUMMARY_CATS.map(c => `
    <div class="ls-cat-card" onclick="vibe(); openSummaryCat('${c.key}')" style="border-right-color:${c.color}">
      <div class="ls-cat-ico" style="background:${c.bg};font-size:22px">${c.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${c.title}</div>
        <div class="ls-cat-count">${SUMMARY_DATA[c.key].length} موضوع مرجعي</div>
      </div>
      <div style="color:${c.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`).join('');
}
function openSummaryCat(key) {
  const cat = SUMMARY_CATS.find(c => c.key === key);
  if(!cat) return;
  document.getElementById('summary-detail-title').textContent = cat.title;
  let h = '';
  SUMMARY_DATA[key].forEach(function(sec) {
    h += '<div class="gr-card">';
    if(sec.tag) h += '<span class="gr-tag">' + sec.tag + '</span>';
    if(sec.title) h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
    if(sec.rules) {
      h += '<div class="gr-rule"><div class="gr-rule-title">أمثلة</div>';
      sec.rules.forEach(function(r) {
        h += '<div class="gr-row"><span class="gr-de">' + r.de + '</span></div>';
        if(r.ar) h += '<div style="font-size:12px;color:var(--text-secondary);direction:rtl;margin-bottom:8px;">' + r.ar + '</div>';
      });
      h += '</div>';
    }
    if(sec.table) {
      h += '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch"><table class="gr-table"><thead><tr>';
      sec.table.headers.forEach(function(hdr) { h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row) {
        h += '<tr>';
        row.forEach(function(cell) { h += '<td>' + cell + '</td>'; });
        h += '</tr>';
      });
      h += '</tbody></table></div>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('summary-detail-body').innerHTML = h;
  goTo('s-summary-detail');
}
