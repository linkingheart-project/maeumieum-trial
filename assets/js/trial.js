/* 체험 사이트: 기기마다 24시간만 쓸 수 있게 하고, 남은 시간을 보여 준다. 다른 화면 파일보다 먼저 열린다 */
(() => {
  const KEY = 'mie-trial', page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index', q = new URLSearchParams(location.search), ls = (v) => { try { if (v) localStorage.setItem(KEY, JSON.stringify(v)); return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } };
  const T = window.LTC_TRIAL = { look: page === 'flow' && q.get('look') === '1', inner: false };
  try { T.inner = window.top !== window.self; } catch (e) { T.inner = true; }
  const root = document.documentElement; if (T.look) root.dataset.look = '1';

  /* 같은 기기인지 알아보는 특징: 화면 크기, 그래픽, 브라우저 종류 */
  T.traits = () => { let g = ''; try { const c = document.createElement('canvas').getContext('webgl'), x = c.getExtension('WEBGL_debug_renderer_info'); g = c.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : c.RENDERER); } catch (e) { /* 모름 */ } const n = navigator; return [n.userAgent.replace(/\d+(\.\d+)*/g, '#'), screen.width, screen.height, window.devicePixelRatio, n.hardwareConcurrency, n.maxTouchPoints, n.language, Intl.DateTimeFormat().resolvedOptions().timeZone, g].join('|').slice(0, 590); };
  T.ask = async (act) => { const was = ls() || {}, r = await fetch('https://kcoqugnxunsfjfcrronp.supabase.co/functions/v1/care-trial', { method: 'POST', credentials: 'omit', body: JSON.stringify({ act, id: was.id, look: T.traits(), use: used() }) }); if (r.status === 429) throw Error('many'); if (!r.ok) throw Error('server'); const v = await r.json(); if (v.id) ls({ id: v.id, end: v.end, gap: v.now - Date.now(), at: Date.now() }); return v; };
  /* 쓴 시간: 화면이 보이고 3분 안에 누르거나 움직였을 때만 센다. 이 브라우저에 모아 두고 5분마다, 그리고 화면을 떠날 때 보낸다 */
  const USE = 'mie-trial-use'; const got = () => { try { return JSON.parse(localStorage.getItem(USE) || '{}') || {}; } catch (e) { return {}; } }, keepUse = (v) => { try { localStorage.setItem(USE, JSON.stringify(v)); } catch (e) { /* 무시 */ } }, used = () => { const v = got(), s = ls() || {}; return v.id === s.id ? v.s || 0 : 0; };
  T.send = () => { const s = ls() || {}, v = got(); if (!s.id || v.id !== s.id || (v.s || 0) - (v.sent || 0) < 20) return; const body = JSON.stringify({ act: 'use', id: s.id, use: v.s }); let ok = false; try { ok = navigator.sendBeacon('https://kcoqugnxunsfjfcrronp.supabase.co/functions/v1/care-trial', body); } catch (e) { /* 아래에서 다시 */ } if (!ok) fetch('https://kcoqugnxunsfjfcrronp.supabase.co/functions/v1/care-trial', { method: 'POST', credentials: 'omit', keepalive: true, body }).catch(() => {}); keepUse(Object.assign(v, { sent: v.s })); };
  function count() {
    let hand = Date.now(); const alive = () => { hand = Date.now(); }; ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach((k) => window.addEventListener(k, alive, { passive: true, capture: true }));
    setInterval(() => { const s = ls(); if (!s || !s.id || document.visibilityState !== 'visible' || Date.now() - hand > 180000 || !(T.left() > 0)) return; let v = got(); if (v.id !== s.id) v = { id: s.id, s: 0, sent: 0 }; if (Date.now() - (v.t || 0) < 900) return; v.s += 1; v.t = Date.now(); keepUse(v); if (v.s - (v.sent || 0) >= 300) T.send(); }, 1000);   // 창을 둘 열어도 한 번만 센다
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') T.send(); }); window.addEventListener('pagehide', T.send);
  }
  /* 지피티: 체험용 횟수 안에서 실제로 나눈다 */
  T.memo = async (p) => { const s = ls() || {}, r = await fetch('https://kcoqugnxunsfjfcrronp.supabase.co/functions/v1/care-trial', { method: 'POST', credentials: 'omit', body: JSON.stringify({ act: 'memo', id: s.id, kind: p.kind, lines: p.lines }) }).catch(() => null), b = r ? await r.json().catch(() => ({})) : {}; if (!r || !r.ok || !b.pieces) throw Error(b.error || '지피티에 닿지 못했습니다. 인터넷을 확인해 주세요.'); T.aiLeft = Math.max(0, b.limit - b.n); return b; };
  const EX = { duty: '식사량이 반 공기로 줄었고 국은 다 드심\n보호자 말로는 밤에 두 번 깬다고 함\n지팡이 짚고 마당까지 걸으심, 지난달과 비슷\n욕실 앞에 미끄럼 방지 매트를 깔아 드림', review: '밤에 화장실 가다 자주 휘청거리심\n식사는 전보다 잘 드심\n보호자가 목욕을 한 번 더 받고 싶다고 함', need: '무릎이 아파 오래 서 있기 힘들다고 하심\n딸이 저녁마다 전화한다고 함\n약 먹는 시간을 자주 잊어버림' };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-tr-ex]'); if (!b) return; const at = b.closest('[data-ai]'), t = at.querySelector('[data-ai-t]'); t.value = EX[at.dataset.ai] || EX.duty; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); });
  T.left = () => { const s = ls(); return s && s.end ? s.end - (Date.now() + (s.gap || 0)) : null; };
  /* 체험판에서는 지우지 못한다: 지우는 단추를 누르면 안내만 나온다. 확인 창으로 묻는 길은 links.js와 ui.js에서 한 번 더 막는다 */
  T.stay = () => { const say = '체험판에서는 지울 수 없습니다. 고치거나 새로 넣는 것은 할 수 있습니다.', L = window.LTC; if (L && L.ui && L.ui.toast) L.ui.toast(say); };
  const DEL = /지우기|지우고|삭제|지움|초기화|비우기|빼기|^[×✕]$/;
  window.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button, [role=button]:not(td):not(tr), a.del'); if (!b || b.closest('#tr-dlg')) return; const t = (b.textContent || '').replace(/\s+/g, ' ').trim(); if (!(t.length < 30 && DEL.test(t)) && !DEL.test(b.getAttribute('aria-label') || '')) return; e.preventDefault(); e.stopImmediatePropagation(); T.stay(); }, true);
  /* 처음 접속하면 뜨는 창: 24시간 안내와 베타테스터 모집. 닫아도 단추로 다시 연다 */
  const SEEN = 'mie-beta', beta = (o) => fetch('https://kcoqugnxunsfjfcrronp.supabase.co/functions/v1/care-trial', { method: 'POST', credentials: 'omit', body: JSON.stringify(Object.assign({ look: T.traits() }, o)) }).then((r) => r.json().then((b) => { if (!r.ok) throw Error(b.error || ''); return b; }));
  const ROWS = [['org', '기관명', 'text', 'organization', 60, ''], ['addr', '주소', 'text', 'street-address', 150, ''], ['email', '이메일', 'email', 'email', 100, ''], ['phone', '연락처', 'tel', 'tel', 20, ''], ['count', '현재 수급자 수', 'text', 'off', 4, '명']];
  T.beta = () => {
    let d = document.getElementById('tr-beta'); if (d) { if (!d.open) d.showModal(); return; }
    d = document.createElement('dialog'); d.id = 'tr-beta'; d.setAttribute('aria-labelledby', 'tr-beta-t');
    d.innerHTML = `<form novalidate><p class="tr-day"><b>24시간 이용 가능</b><span>이 기기에서 사용을 시작한 때부터 24시간 동안 쓸 수 있습니다</span></p>
      <h2 id="tr-beta-t">베타테스터 모집</h2><p class="tr-say"><b>선착순 50개 기관</b><span>2월부터 사용할 수 있습니다</span></p><div class="tr-in">
      <table>${ROWS.map(([k, n, t, a, m, u]) => `<tr><th scope="row"><label for="tb-${k}">${n}</label></th><td><input id="tb-${k}" name="${k}" type="${t}" maxlength="${m}" autocomplete="${a}"${k === 'count' ? ' inputmode="numeric"' : ''}>${u ? `<span>${u}</span>` : ''}</td></tr>`).join('')}</table>
      <label class="tr-agree"><input type="checkbox" name="agree"><span><b>개인정보 수집·이용에 동의합니다</b><small>기관명, 주소, 이메일, 연락처, 수급자 수를 받아 베타테스터 안내에만 쓰고, 베타테스트가 끝나면 지웁니다.</small><small>동의하지 않아도 체험은 그대로 쓸 수 있습니다.</small></span></label>
      <p class="tr-err" role="alert"></p></div><p class="tr-foot"><button type="button" class="tr-no" data-later>체험만 하기</button><button type="submit" class="tr-yes">신청하기</button></p></form>`;
    document.body.appendChild(d); const f = d.querySelector('form'), err = d.querySelector('.tr-err'), yes = d.querySelector('.tr-yes'), el = (k) => f.elements[k], body = d.querySelector('.tr-in'), later = d.querySelector('[data-later]');
    const over = (h, p) => { body.innerHTML = `<div class="tr-done"><b>${h}</b><span>${p}</span></div>`; yes.remove(); later.textContent = '닫기'; later.className = 'tr-yes'; later.focus(); };
    const seen = () => { try { localStorage.setItem(SEEN, '1'); } catch (e) { /* 무시 */ } }; d.addEventListener('close', seen); later.onclick = () => { seen(); d.close(); }; d.addEventListener('keydown', (e) => { e.stopPropagation(); });
    f.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); err.textContent = ''; });
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); const v = { act: 'beta', agree: el('agree').checked }; ROWS.forEach(([k]) => { v[k] = el(k).value.trim(); });
      const no = (k, t) => { err.textContent = t; el(k).setAttribute('aria-invalid', 'true'); el(k).focus(); }, empty = ROWS.find(([k]) => !v[k]);
      if (empty) { no(empty[0], `${empty[1]}${/[명호]$/.test(empty[1]) ? '을' : /처$|소$|수$/.test(empty[1]) ? '를' : '을'} 적어 주세요.`); return; }
      if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(v.email)) { no('email', '이메일 주소를 다시 확인해 주세요.'); return; }
      if (!/^\d{8,11}$/.test(v.phone.replace(/[\s-]/g, ''))) { no('phone', '연락처를 다시 확인해 주세요.'); return; }
      if (!/^\d{1,4}$/.test(v.count)) { no('count', '현재 수급자 수를 숫자로 적어 주세요.'); return; }
      if (!v.agree) { no('agree', '개인정보 수집·이용에 동의해야 신청할 수 있습니다.'); return; }
      v.count = Number(v.count); yes.disabled = true; yes.textContent = '보내는 중입니다';
      try { const r = await beta(v); if (r.full) over('모집이 끝났습니다', '선착순 50개 기관의 신청이 모두 찼습니다.'); else over(r.had ? '이미 신청하셨습니다' : '신청되었습니다', '적어 주신 이메일이나 연락처로 안내해 드리겠습니다.'); } catch (x) { err.textContent = (x.message && !/fetch|json|network/i.test(x.message) && x.message) || '보내지 못했습니다. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.'; yes.disabled = false; yes.textContent = '신청하기'; }
    });
    d.showModal(); d.focus(); beta({ act: 'seats' }).then((r) => { if (r.open === false) over('모집이 끝났습니다', '선착순 50개 기관의 신청이 모두 찼습니다.'); }).catch(() => {});
  };
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-beta]')) T.beta(); });
  if (!T.inner && !T.look && ['start', 'index'].includes(page)) document.addEventListener('DOMContentLoaded', () => { let was = ''; try { was = localStorage.getItem(SEEN); } catch (e) { /* 무시 */ } if (!was && (page === 'start' || T.left() > 0)) T.beta(); });
  if (page === 'end' && !T.inner && (ls() || {}).id) T.ask('check').then((v) => { if (v.state === 'on') location.replace('index.html'); }).catch(() => {});   // 시간을 다시 받은 기기는 끝 화면에서 바로 들어간다
  if (T.inner || page === 'start' || page === 'end') return;
  const go = (to) => { root.style.visibility = 'hidden'; location.replace(to); }, left = T.left();
  if (left === null) { go('start.html'); return; }
  if (left <= 0) { if (!T.look) { root.style.visibility = 'hidden'; T.ask('check').then((v) => { if (v.state === 'on') location.reload(); else go('end.html'); }).catch(() => go('end.html')); return; } } else if (T.look) root.dataset.early = '1';
  const check = () => T.ask('check').then((v) => { if (v.state === 'new') go('start.html'); else if (v.state === 'over' && !T.look) go('end.html'); }).catch(() => {});
  if (Date.now() - ((ls() || {}).at || 0) > 1800000) check(); setInterval(check, 1800000); if (!T.look) count();

  /* 남은 시간: 제목 줄 오른쪽 끝, 휴대폰은 위 띠 오른쪽 */
  const chip = document.createElement('span'); chip.id = 'tr-time'; chip.setAttribute('role', 'timer');
  const two = (n) => String(n).padStart(2, '0');
  function tick() { const ms = T.left(); if (T.look) { chip.innerHTML = '<a href="end.html">보기 전용 · 닫기</a>'; return; } if (ms === null || ms <= 0) { go('end.html'); return; } if (ms > 31536e6) { chip.innerHTML = '<b>시간 제한 없음</b>'; return; } const s = Math.ceil(ms / 1000); chip.className = s <= 1800 ? 'low' : ''; const t = `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`; if (!chip.firstChild) chip.innerHTML = '<small>남은 시간</small> <b></b>'; chip.querySelector('b').textContent = t; }
  function seat() { const small = window.matchMedia('(max-width: 760px)').matches, at = small ? document.querySelector('#mtop') : document.querySelector('#app .pagehead .actions') || document.querySelector('#app .pagehead') || null, to = at || document.body; if (chip.parentElement !== to || (to === at && chip !== at.lastElementChild)) { to.appendChild(chip); chip.classList.toggle('free', !at); } chip.classList.toggle('free', !at); }
  document.addEventListener('DOMContentLoaded', () => {
    tick(); setInterval(tick, 1000); seat(); new MutationObserver(seat).observe(document.body, { childList: true, subtree: true });
    if (T.look) document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href]'); if (a && !a.closest('#tr-time') && !/^#/.test(a.getAttribute('href'))) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  });
  /* 가상 자료가 새로 채워지기 전에 시작한 기기: 바꿀지 한 번 묻는다 */
  if (page === 'index' && !T.look) { let n = 0; const see = setInterval(() => { if (document.querySelector('#tr-beta[open]')) return; const D = window.LTC && window.LTC.store && window.LTC.store.data; if ((n += 1) > 40) clearInterval(see); if (!D || !(D.clients || []).length) return; clearInterval(see); let no = ''; try { no = localStorage.getItem('mie-trial-old'); } catch (e) { /* 무시 */ } if (D.trialSeed !== 1 || no) return;
    const d = document.createElement('dialog'); d.id = 'tr-dlg'; d.setAttribute('aria-labelledby', 'tr-dlg-t'); d.innerHTML = '<h2 id="tr-dlg-t">가상 자료가 새로 채워졌습니다</h2><p>수급자 20명과 직원 20명의 기록이 모두 들어 있는 자료로 바꿀 수 있습니다. 바꾸면 이 브라우저에서 고친 내용은 없어집니다. 남은 시간은 그대로입니다.</p><p class="tr-foot"><a class="btn main" href="start.html?fresh=1">새 자료로 바꾸기</a> <button type="button" class="btn" id="tr-shut">지금 자료 그대로 쓰기</button></p>';
    document.body.appendChild(d); d.addEventListener('close', () => { try { localStorage.setItem('mie-trial-old', '1'); } catch (e) { /* 무시 */ } d.remove(); }); d.querySelector('#tr-shut').onclick = () => d.close(); d.showModal(); }, 250); }
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('#tr-files')) window.LTC_TRIAL.files(); });

  /* 올려 볼 예시 파일. 모두 지어낸 이름과 내용이다 */
  const need = (has, n) => (has() ? Promise.resolve() : new Promise((ok, no) => { const x = document.createElement('script'); x.src = `assets/js/${n}.js?${(document.querySelector('script[src*="trial.js"]').src.split('?')[1] || '')}`; x.onload = () => ok(); x.onerror = no; document.body.appendChild(x); }));
  T.files = () => {
    const L = [['장기요양인정서_강보리.jpg', '장기요양인정서 사진', '1. 수급자 → 수급자 정보 → 강보리 → 초기상담·계약의 서류 대장'], ['개인별장기요양이용계획서_강보리.pdf', '이용계획서 PDF', '같은 서류 대장'], ['복지용구급여확인서_강보리.jpg', '복지용구 급여확인서 사진', '같은 서류 대장'], ['다른분_장기요양인정서.jpg', '이름이 다른 분의 인정서', '같은 서류 대장. 이름이 다르다고 알려 줍니다']];
    let d = document.getElementById('tr-dlg'); if (!d) { d = document.createElement('dialog'); d.id = 'tr-dlg'; d.setAttribute('aria-labelledby', 'tr-dlg-t'); document.body.appendChild(d); d.addEventListener('click', (e) => { if (e.target.id === 'tr-shut') d.close(); if (e.target.id === 'tr-bank') T.bank(); }); }
    d.innerHTML = `<h2 id="tr-dlg-t">올려 볼 예시 파일</h2><p>모두 지어낸 이름과 내용입니다. 받은 뒤 적힌 곳에서 올려 보세요. 가지고 있는 파일을 올려도 이 브라우저 안에서만 읽습니다.</p>
      <ul>${L.map(([f, n, w]) => `<li><div><b>${n}</b><span>${w}</span></div><a class="btn" href="sample/${encodeURIComponent(f)}" download="${f}">받기</a></li>`).join('')}
      <li><div><b>통장 입금 내역 엑셀</b><span>5. 본인부담금 → 입금 맞추기 → 은행 입금내역 올리기</span></div><button type="button" class="btn" id="tr-bank">받기</button></li></ul><p class="tr-foot"><button type="button" class="btn main" id="tr-shut">닫기</button></p>`; d.showModal();
  };
  T.bank = async () => {
    const LTC = window.LTC; await need(() => LTC.billing, 'billing'); await need(() => LTC.sheet, 'sheet');
    const d = LTC.store.data, n = new Date(), day = `${n.getFullYear()}.${two(n.getMonth() + 1)}.${two(n.getDate())}`, rows = [['거래일시', '적요', '보낸분/받는분', '출금액(원)', '입금액(원)', '잔액(원)', '거래점']], had = (d.deposits || []).map((x) => x.name); let sum = 3000000;
    LTC.billing.monthsWith(d).filter((ym) => ym < day.slice(0, 7).replace('.', '-')).slice(-3).forEach((ym) => LTC.billing.monthRows(d, ym).filter((r) => r.left > 0 && !had.includes(r.client.name) && !had.includes(r.client.guardian)).forEach((r) => { const i = rows.length; sum += r.left; rows.push([`${day} 09:${two(10 + i)}`, '타행이체', i % 2 ? r.client.name : r.client.guardian || r.client.name, 0, r.left, sum, '예시은행']); }));
    rows.push([`${day} 11:20`, '타행이체', '모르는분', 0, 30000, sum + 30000, '예시은행']); LTC.ui.download('예시_통장입금내역.xlsx', LTC.sheet.writeXlsx(rows, '거래내역'));
  };
})();
