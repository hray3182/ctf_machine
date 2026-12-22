'use strict';

(() => {
  const $ = (q) => document.querySelector(q);
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const LS_ID = 'corner.scoreboard.id.v1';
  const LS_NAME = 'corner.scoreboard.name.v1';

  const form = $('#submitForm');
  const idInput = $('#studentId');
  const nameInput = $('#studentName');
  const flagInput = $('#flagInput');
  const submitBtn = $('#submitBtn');
  const feedback = $('#feedback');
  const boardRoot = $('#boardRoot');
  const summaryStats = $('#summaryStats');
  const liveStatus = $('#liveStatus');
  const projectorBtn = $('#projectorBtn');

  let latest = null;
  let flashStage = 0;

  try {
    idInput.value = localStorage.getItem(LS_ID) || '';
    nameInput.value = localStorage.getItem(LS_NAME) || '';
  } catch {}

  function fmtTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const now = new Date();
    const sameDay =
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
    const pad = (n) => String(n).padStart(2, '0');
    const hhmmss = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    if (sameDay) return hhmmss;
    return `${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${hhmmss}`;
  }

  function showFeedback(text, ok) {
    feedback.textContent = text;
    feedback.className = 'feedback ' + (ok ? 'ok' : 'err');
    feedback.hidden = false;
  }

  function myID() {
    return idInput.value.trim().toUpperCase();
  }

  function renderStageColumn(st) {
    const me = myID();
    const body = st.entries.length
      ? `<ol class="rank-list">
          ${st.entries
            .map((e) => {
              const rankCls = e.rank <= 3 ? `rank-${e.rank}` : '';
              const rowCls = me && e.student_id === me ? 'me' : '';
              const fb = e.first_blood ? '<span class="fb-tag">1ST</span>' : '';
              return `<li class="rank-row ${rowCls}">
                <span class="rank-pos ${rankCls}">#${e.rank}</span>
                <div class="rank-who">
                  <span class="rank-name">${esc(e.name)}${fb}</span>
                  <span class="rank-id">${esc(e.student_id)}</span>
                </div>
                <time class="rank-time">${esc(fmtTime(e.solved_at))}</time>
              </li>`;
            })
            .join('')}
        </ol>`
      : `<div class="empty-state">尚未有人過關</div>`;

    const cls = 'stage-col' + (flashStage === st.stage ? ' flash' : '');
    return `<article class="${cls}">
      <div class="stage-head">
        <div class="stage-title">
          <h2>${esc(st.title)}</h2>
          <small>${esc(st.subtitle)}</small>
        </div>
        <span class="count-badge">${st.count} 人</span>
      </div>
      ${body}
    </article>`;
  }

  function render() {
    if (!latest) return;
    summaryStats.textContent = `${latest.total_students} 人上榜 · ${latest.total_solves} 筆過關`;
    boardRoot.innerHTML = latest.stages.map(renderStageColumn).join('');
  }

  async function refresh() {
    try {
      const res = await fetch('/api/board', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      latest = await res.json();
      liveStatus.classList.remove('offline');
      liveStatus.innerHTML = '<i class="dot"></i>即時更新';
      render();
    } catch {
      liveStatus.classList.add('offline');
      liveStatus.innerHTML = '<i class="dot"></i>連線中斷';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const student_id = idInput.value.trim();
    const name = nameInput.value.trim();
    const flag = flagInput.value.trim();
    if (!student_id || !name || !flag) return;

    try {
      localStorage.setItem(LS_ID, student_id.toUpperCase());
      localStorage.setItem(LS_NAME, name);
    } catch {}

    submitBtn.disabled = true;
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id, name, flag }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showFeedback(data.error || '驗證失敗，請再確認一次。', false);
      } else {
        showFeedback(data.message || '驗證通過！', true);
        flagInput.value = '';
        flashStage = data.stage || 0;
        await refresh();
        setTimeout(() => {
          flashStage = 0;
          render();
        }, 2500);
      }
    } catch {
      showFeedback('無法連到排行榜伺服器，請稍後再試。', false);
    } finally {
      submitBtn.disabled = false;
    }
  });

  projectorBtn.addEventListener('click', () => {
    const on = document.body.classList.toggle('projector');
    projectorBtn.setAttribute('aria-pressed', String(on));
  });

  refresh();
  setInterval(refresh, 3000);
})();
