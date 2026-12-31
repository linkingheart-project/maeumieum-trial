/* 체험 시작 화면: 시작을 누르면 서버에 기기를 적고 가상 자료를 넣은 뒤 첫 화면으로 간다 */
(() => {
  const T = window.LTC_TRIAL, LTC = window.LTC, b = document.getElementById('go'), err = document.getElementById('err'), wait = (ms) => new Promise((ok) => { setTimeout(ok, ms); });
  const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const full = () => (LTC.store.data.clients || []).length > 0;
  const boot = LTC.big.boot().then(() => LTC.store.load(), () => LTC.store.load());
  const again = /[?&]fresh=1/.test(location.search);
  async function fill() { await boot; if (full() && !again) return; if (!LTC.store.replaceAll(LTC.trialSeed.build(day()))) throw Error('save'); await wait(1200); }
  T.ask('check').then(async (v) => { if (v.state === 'over') { location.replace('end.html'); return; } if (v.state === 'on') { b.textContent = again ? '새 가상 자료로 바꾸기' : '이어서 사용하기'; } b.disabled = false; }).catch(() => { b.disabled = false; });
  b.addEventListener('click', async () => {
    b.disabled = true; const was = b.textContent; b.textContent = '준비하는 중입니다'; err.textContent = '';
    try { const v = await T.ask('start'); if (v.state === 'over') { location.replace('end.html'); return; } if (T.left() === null) throw Error('save'); await fill(); location.replace('index.html'); } catch (e) { b.disabled = false; b.textContent = was; err.textContent = e.message === 'many' ? '오늘은 체험을 시작한 기기가 많습니다. 내일 다시 열어 주세요.' : e.message === 'server' || e instanceof TypeError ? '인터넷 연결을 확인한 뒤 다시 눌러 주세요.' : '이 브라우저에 자료를 저장하지 못했습니다. 시크릿 창이 아닌 보통 창에서 열어 주세요.'; }
  });
})();
