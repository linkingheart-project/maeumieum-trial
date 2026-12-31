/* 체험 사이트에 넣는 가상 자료: 수급자 20명, 직원 20명. 이름·연락처·내용은 모두 지어낸 것이다 */
(function (root) {
  const LTC = root.LTC = root.LTC || {}, p2 = (n) => String(n).padStart(2, '0');
  const add = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10), wd = (d) => new Date(`${d}T00:00:00Z`).getUTCDay();
  const lastDay = (ym) => new Date(Date.UTC(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)), 0)).getUTCDate(), shift = (ym, by) => { const i = Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1 + by; return `${Math.floor(i / 12)}-${p2(i % 12 + 1)}`; };

  // 이름, 직종, 성별, 태어난 달, 입사(몇 달 전), 급여 틀
  const STAFF = [
    ['김하나', 'caregiver', '여', '1970-05', 58, 'c180'], ['이두리', 'caregiver', '여', '1974-11', 42, 'c180'], ['박세은', 'caregiver', '여', '1965-02', 90, 'c180'], ['최네온', 'caregiver', '여', '1978-08', 36, 'c180'],
    ['송가온', 'caregiver', '여', '1966-09', 19, 'fam'], ['윤새봄', 'caregiver', '여', '1982-01', 46, 'c180'], ['정다솜', 'caregiver', '여', '1971-03', 40, 'c180'], ['강아람', 'caregiver', '여', '1968-12', 33, 'c180'],
    ['조보람', 'caregiver', '남', '1973-07', 17, 'c180'], ['임하람', 'caregiver', '여', '1979-10', 14, 'c180'], ['한마음', 'caregiver', '여', '1969-06', 47, 'c180'], ['오누리', 'caregiver', '남', '1975-04', 45, 'bath'],
    ['서미르', 'caregiver', '남', '1972-08', 45, 'bath'], ['신아리', 'caregiver', '여', '1964-05', 66, 'fam'], ['권슬기', 'caregiver', '여', '1976-02', 12, 'fam'], ['황두레', 'caregiver', '여', '1977-09', 5, 'c180'],
    ['한여름', 'social', '여', '1991-07', 47, 'm125/20'], ['문가을', 'social', '여', '1988-10', 26, 'm65/10'], ['배겨울', 'director', '여', '1972-01', 90, 'm50/8'], ['유하늬', 'office', '여', '1994-03', 11, 'm45/8'],
  ];
  // 이름, 성별, 태어난 날, 등급, 본인부담, 이용 시작(몇 달 전), 기본 일정[급여, 요일, 시각, 분, 직원, 둘째 직원], 보호자, 관계, 상태
  const WEEK = [1, 2, 3, 4, 5];
  const CLIENTS = [
    ['강보리', '여', '1942-03-15', '4', 'general', 26, [['care', WEEK, '09:00', '180', 0]], '강자녀', '자녀', 0], ['나들꽃', '여', '1938-07-05', '2', 'cut40', 31, [['care', WEEK, '13:00', '240', 0], ['bath', [6], '09:00', 'home', 11, 12]], '나자녀', '자녀', 1],
    ['도라지', '여', '1942-11-20', '3', 'general', 14, [['care', WEEK, '09:00', '180', 1]], '도자녀', '자녀', 2], ['마루한', '남', '1936-01-28', '3', 'general', 40, [['care', WEEK, '13:00', '180', 1]], '마배우', '배우자', 3],
    ['바다솔', '남', '1944-09-09', '4', 'cut60', 9, [['care', WEEK, '09:00', '180', 2]], '바자녀', '자녀', 4], ['사과향', '여', '1939-05-17', '4', 'general', 22, [['care', WEEK, '13:00', '180', 2]], '사자녀', '자녀', 0],
    ['오름별', '여', '1945-12-02', '5', 'general', 7, [['care', WEEK, '09:00', '120', 3]], '오자녀', '자녀', 2], ['자작숲', '남', '1937-08-23', '3', 'cut40', 35, [['care', WEEK, '13:00', '180', 3]], '자자녀', '자녀', 1],
    ['차오름', '여', '1935-02-14', '2', 'general', 44, [['care', WEEK, '08:30', '240', 5], ['bath', [6], '10:30', 'home', 11, 12]], '차배우', '배우자', 3], ['하늘빛', '여', '1941-06-30', '4', 'general', 18, [['care', WEEK, '13:00', '180', 5]], '하자녀', '자녀', 4],
    ['송나래', '여', '1943-10-08', '4', 'cut40', 19, [['family', WEEK, '18:00', '60', 4]], '송가온', '자녀', 0], ['파란샘', '남', '1938-04-26', '3', 'general', 16, [['care', WEEK, '09:00', '180', 6]], '파자녀', '자녀', 2],
    ['은하수', '여', '1946-01-15', '4', 'general', 5, [['care', WEEK, '13:00', '120', 6]], '은자녀', '자녀', 4], ['고운님', '여', '1934-09-27', '1', 'none', 29, [['care', WEEK, '09:00', '240', 7], ['bath', [6], '13:00', 'home', 11, 12]], '고자녀', '자녀', 1],
    ['단풍비', '남', '1940-12-19', '3', 'general', 11, [['care', WEEK, '13:00', '180', 8]], '단배우', '배우자', 3], ['라일락', '여', '1937-03-03', '3', 'cut60', 37, [['family', WEEK, '19:00', '60', 13]], '신아리', '자녀', 0],
    ['모란꽃', '여', '1942-07-21', '4', 'general', 13, [['care', WEEK, '09:00', '180', 9]], '모자녀', '자녀', 2], ['새벽별', '남', '1939-11-11', '3', 'general', 24, [['care', [1, 2, 4, 5], '09:00', '180', 10], ['bath', [6], '14:30', 'home', 11, 12]], '새자녀', '자녀', 1],
    ['아침놀', '여', '1944-02-07', '4', 'cut40', 8, [['family', WEEK, '18:30', '60', 14]], '권슬기', '며느리', 4], ['해바람', '여', '1941-08-16', '3', 'general', 3, [['care', WEEK, '13:00', '180', 15]], '해자녀', '자녀', 0],
  ];
  /* 사례회의: [수급자, 달, 문제점, 나눈 이야기, 하기로 한 것, 계획에 넣은 것, 나중에 본 결과] */
  const CASES = [
    [1, 3, '휠체어로 옮길 때 허리에 힘이 들고 넘어질 뻔함', '보호자와 요양보호사가 옮기는 방법이 서로 다름을 확인함.', '성한 쪽으로 먼저 무게를 싣고 두 사람이 같은 순서로 도움.', '이동 도움 방법을 순서대로 계획에 적음.', '옮길 때 흔들림이 줄고 어르신도 덜 무서워하심.'],
    [3, 9, '가스 불을 켜 둔 채 잊는 일이 있음', '배우자가 자리를 비운 사이에 생긴 일임을 확인함.', '가스 자동 차단기를 달고 조리할 때 함께 있기로 함.', '식사 준비 때 불 확인을 넣음.', '차단기를 단 뒤 불을 켜 두는 일이 없음.'],
    [8, 4, '밤에 자주 깨어 보호자가 지침', '낮잠이 길고 저녁에 깨어 계시는 때를 맞춰 봄.', '낮에 깨어 계시는 시간을 늘리고 가족휴가제를 안내함.', '낮 활동과 말벗 시간을 앞으로 옮김.', '밤에 깨는 횟수가 줄고 보호자가 쉬는 날이 생김.'],
    [13, 10, '죽을 드시다 사레가 자주 들음', '드시는 자세와 한 숟가락 양을 확인함.', '상체를 세우고 적은 양을 천천히 드리기로 함.', '식사 도움 방법을 계획에 자세히 적음.', ''],
    [0, 5, '무릎 통증으로 바깥 활동이 줄어듦', '집 안에서만 지내시는 날이 늘었다는 의견을 나눔.', '하루 두 번 시간을 정해 거실을 함께 걷기로 함.', '이동 도움에 실내 걷기를 넣음.', '걷는 시간이 자리를 잡고 표정이 밝아짐.'],
    [2, 8, '끼니를 거르고 드시는 양이 줄어듦', '혼자 드실 때 입맛이 없다고 하신 말을 나눔.', '부드러운 반찬을 준비하고 식사할 때 곁에서 말벗을 함.', '식사 준비와 말벗을 같은 시간에 하도록 바꿈.', '점심을 거르는 날이 없어지고 드시는 양이 늘어남.'],
    [4, 9, '눈이 침침하여 밤에 움직이기 어려움', '화장실 가는 길이 어둡다는 것을 확인함.', '밝은 등으로 바꾸고 다니는 길의 물건을 치움.', '청소할 때 다니는 길 정리를 넣음.', '밤에도 벽을 짚지 않고 다니심.'],
    [5, 6, '계단을 오를 때 숨이 참', '병원 가는 날 중간에 쉬는 횟수가 늘었음을 나눔.', '쉬어 갈 곳을 정하고 병원에 증상을 알림.', '병원 동행 때 쉬는 시간을 넣음.', '진료 뒤 약이 바뀌고 숨찬 증상이 줄어듦.'],
    [6, 10, '약을 두 번 드시려고 하는 일이 있음', '드신 것을 잊고 약통을 다시 여시는 모습을 나눔.', '요일이 적힌 약통을 쓰고 남은 약을 함께 확인함.', '복약도움에 약통 확인을 넣음.', '약을 겹쳐 드시는 일이 없어짐.'],
    [7, 4, '왼손을 쓰기 어려워 옷 갈아입기가 힘듦', '단추를 채우다 그만두시는 날이 많음을 나눔.', '붙이는 옷으로 바꾸고 성한 쪽부터 입도록 도움.', '옷 갈아입기 도움 방법을 계획에 적음.', '윗옷은 혼자 입으시게 됨.'],
    [9, 5, '우울한 기분이 이어져 말수가 줄어듦', '혼자 있는 시간에 눈물이 난다는 말을 나눔.', '상담 기관을 안내하고 날이 좋으면 함께 산책함.', '정서지원에 산책을 넣음.', '산책을 먼저 청하시고 웃는 일이 늘어남.'],
    [10, 7, '욕조에 들어갈 때 다리를 들기 어려움', '가족이 혼자 부축하기 힘들어함을 나눔.', '목욕의자를 쓰고 손잡이를 먼저 잡도록 함.', '몸 씻기 도움에 목욕의자 쓰기를 넣음.', '미끄러지는 일 없이 씻으심.'],
    [11, 6, '밤에 화장실을 자주 다녀 잠이 부족함', '낮에 졸고 저녁 식사가 늦어지는 것을 나눔.', '저녁에 물을 줄이고 침대 옆에 등을 켜 둠.', '말벗 시간에 낮 활동을 늘리도록 바꿈.', '밤에 깨는 횟수가 줄어듦.'],
    [12, 10, '바깥 모임이 끊겨 외로움을 느끼심', '노래교실에 다시 나가고 싶어 하심을 나눔.', '복지관 가는 요일에 맞춰 외출 준비를 도움.', '외출 준비 도움을 넣음.', '한 주에 한 번 노래교실에 나가심.'],
    [14, 7, '씻기를 거부하고 화를 내심', '억지로 권할 때 더 싫어하시는 것을 나눔.', '기분이 좋은 때를 골라 손부터 천천히 씻김.', '개인위생 도움 순서를 바꿈.', '화를 내는 일이 줄고 스스로 세수하심.'],
    [15, 3, '귀가 어두워 전화와 말을 놓치심', '안내한 내용을 다르게 알아들으신 일을 나눔.', '가까이에서 또박또박 말하고 보호자에게도 알림.', '의사소통 방법을 유의사항에 적음.', '보청기를 맞춘 뒤 이야기를 잘 알아들으심.'],
    [16, 7, '욕실에서 미끄러져 넘어짐', '다친 곳은 없으나 욕실을 겁내심을 나눔.', '손잡이와 미끄럼 방지 매트를 달기로 함.', '욕실 이동 때 부축을 넣음.', '그 뒤로 넘어진 일이 없음.'],
    [17, 5, '첫걸음을 떼기 어려워 자주 휘청거림', '돌아설 때 위험하다는 의견을 나눔.', '박자를 세며 걷고 넓게 돌아서도록 도움.', '실내 이동 부축 방법을 계획에 적음.', '넘어지는 일이 없어지고 걷는 거리가 늘어남.'],
    [18, 9, '몸무게가 늘어 무릎이 더 아픔', '저녁 간식이 잦음을 나눔.', '간식을 줄이고 의자에 앉아 하는 운동을 함께 함.', '식사 준비에 간식 바꾸기를 넣음.', '몸무게가 더 늘지 않음.'],
    [19, 11, '퇴원한 뒤 걷는 것을 겁내심', '보행기 높이가 맞지 않았음을 확인함.', '보행기 높이를 맞추고 짧은 거리부터 걷기로 함.', '실내 이동 부축을 넣음.', '방에서 거실까지 스스로 걸으심.'],
  ];
  function build(today) {
    const ym = today.slice(0, 7), T = LTC.trialNotes, y = Number(ym.slice(0, 4)), K = LTC.formKit; let no = 0; const id = (k) => `t${k}${(no += 1).toString(36)}`;
    const money = { 't-family-60': 15500, 't-family-60-copay': 15500, 't-family-90': 22000, 't-family-90-copay': 22000, 't-care-120': 12800, 't-care-180': 12800, 't-care-240': 12900, 't-bath': 30000 };
    const templates = LTC.defaultTemplates().map((t) => Object.assign(t, t.payType === 'visit' ? { perVisit: money[t.id] } : { hourly: money[t.id] }));
    const SPAN = 11 + Number(ym.slice(5, 7)), fy = (m) => LTC.fiscalYear(m), from0 = fy(shift(ym, -SPAN)).from, to0 = fy(ym).to, deal = (t, o) => Object.assign(LTC.contractFrom(templates.find((x) => x.id === t), from0, id('k'), to0), o);
    const old = (n, d) => `${shift(ym, -n)}-${p2(d)}`, tel = (n) => `010-0000-${String(n).padStart(4, '0')}`;
    const staff = STAFF.map(([name, job, sex, birth, n, pay], i) => {
      const s = { id: `ts${i + 1}`, name, job, sex, birth: `${birth}-${p2(3 + i)}`, join: old(n, i % 2 ? 1 : 2), phone: tel(1000 + i), slipPhone: tel(1000 + i), address: `예시시 예시구 예시로 ${100 + i}`, unit: 'care', payType: 'hourly', family: 1 + i % 3, children: 0, taxPct: 100, ins: { np: true, hi: true, ei: 'full', wc: true, set: true }, severance: true, longevity: 'auto', fixed: [], meal: 0, car: 0, bank: '예시은행', account: `000-0000-${1000 + i}`, docs: [['근로계약서', 'deal', 0, 'done'], ['범죄경력 조회 회신서', 'hire', -5, ''], ['개인정보 수집·이용 동의서', 'deal', 0, 'done']].map(([nm, kind, n2, sign]) => ({ id: id('d'), name: nm, kind, date: add(old(n, i % 2 ? 1 : 2), n2), until: '', sign })), lic: job === 'caregiver' ? '요양보호사 1급' : job === 'office' ? '' : '사회복지사 1급', licNo: job === 'office' ? '' : `예시-${2000 + i}` };
      if (pay[0] === 'm') return Object.assign(s, { payType: 'monthly', monthly: Number(pay.slice(1).split('/')[0]) * 10000, weekly: Number(pay.split('/')[1]), meal: 100000 });
      s.hourly = 12800; s.juhyuIncluded = true; s.contracts = pay === 'fam' ? [deal('t-family-60')] : pay === 'bath' ? [deal('t-bath'), deal('t-care-120')] : [deal('t-care-180', { hourly: 12700 + (i % 4) * 100 }), deal('t-care-120')]; if (i === 7 || i === 0 || i === 5) s.contracts.push(deal('t-care-240'));
      return s;
    });
    const so = (i) => staff[16 + i % 2].id, S = (i) => staff[i].id;
    const clients = CLIENTS.map(([name, sex, birth, grade, copay, n, use, guard, rel], i) => {
      let at = old(n, 3 + i % 20); while (wd(at) % 6 === 0) at = add(at, 1); const c0 = add(at, -20 - i), certFrom = `${n > 24 ? y - 1 : Number(c0.slice(0, 4))}${c0.slice(4)}`;
      const routine = use.map(([service, days, time, code, a, b]) => Object.assign({ service, days, time, code, staffId: S(a) }, b === undefined ? {} : { staffId2: S(b) }));
      let to = add(`${Number(certFrom.slice(0, 4)) + 2}${certFrom.slice(4)}`, -1); if (i === 3) to = add(today, 24); if (i === 11) to = add(today, 66); if (to < today) to = add(today, 200 + i);
      return { id: `tc${i + 1}`, name, sex, birth, grade, copay, no: i ? `L00000000${p2(i + 1)}` : 'L1234567801', issueNo: '001', tel: tel(2000 + i), addr: `예시시 예시구 예시로 ${10 + i}`, address: `예시시 예시구 예시로 ${10 + i}`, start: at, certFrom, certTo: to, guardian: guard, guardianRel: rel, guardianTel: tel(3000 + i), guardianCall: true, keeper: so(i), routine, fam: use[0][0] === 'family' ? { rel, on: '60' } : undefined,
        flow: { consult: { date: add(at, -9) }, contract: { date: add(at, -2) }, service: { date: at } },
        docs: [['장기요양인정서', 'in', certFrom, to], ['개인별장기요양이용계획서', 'in', certFrom, to], ['장기요양급여 이용계약서', 'deal', add(at, -2), '', 'done'], ['개인정보 수집·이용 동의서', 'deal', add(at, -2), '', 'done']].filter((x, j) => !(i === 19 && j === 1)).map(([nm, kind, date, until, sign]) => ({ id: id('d'), name: nm, kind, date, until, sign: sign || '' })) };
    });
    clients.forEach((c) => { if (!c.fam) delete c.fam; });

    /* 달마다: 방문 일정(최근 네 달)과 서비스 실적(작년 1월부터) */
    const HOL = LTC.attend ? LTC.attend.holiday : () => '', work = (date) => { let d = date; while (wd(d) % 6 === 0 || HOL(d)) d = add(d, 1); return d; }, hand = work(add(today, -12)), months = {};
    for (let k = SPAN; k >= 0; k -= 1) {
      const m = shift(ym, -k), o = months[m] = LTC.emptyMonth(), rows = {}, plans = [];
      clients.forEach((c, ci) => { let famN = 0; for (let d = 1; d <= lastDay(m); d += 1) { const date = `${m}-${p2(d)}`; if (date < c.start) continue; const w = wd(date), hol = HOL(date);
        c.routine.forEach((r) => { if (!r.days.includes(w) || (hol && ci % 3)) return; if (r.service === 'family' && (famN += 1) > 20) return; if (r.service === 'bath' && d > 28) return;
          const by = ci === 19 && date < hand ? S(9) : r.staffId, key = `${c.id}|${r.service}|${r.code}|${by}`, v = rows[key] = rows[key] || Object.assign({ id: id('v'), clientId: c.id, staffId: by, service: r.service, code: r.code, count: 0, sunday: 0, holiday: 0, night: 0 }, r.staffId2 ? { staffId2: r.staffId2 } : {}); v.count += 1; if (hol && r.service !== 'family') v.holiday += 1;
          if (k < 4) { const past = date < today, e = Number(r.time.slice(0, 2)) * 60 + Number(r.time.slice(3)) + (Number(r.code) || 60), late = past && k === 0 && date === add(today, -1) && ci === 4; plans.push(Object.assign({ id: id('p'), date, time: r.time, clientId: c.id, staffId: by, service: r.service, code: r.code, done: past && !late, note: '' }, r.staffId2 ? { staffId2: r.staffId2 } : {}, past && !late ? { from: r.time, to: `${p2(Math.floor(e / 60))}:${p2(e % 60)}`, note: T.visitNote(ci, k, d, r.service, r.code), rec: T.visitRec(ci, k, d, r.service) } : {})); } }); } });
      o.visits = Object.values(rows); o.plans = plans;
      if (k < 4) { const lastWeek = LTC.careRec.weekOf(add(today, -7)); o.gave = {}; LTC.careRec.toGive({ months: { x: o } }, 'x', today).forEach((x, n) => { if (x.week < lastWeek || n % 5) o.gave[x.key] = add(x.end, 1) > today ? today : add(x.end, 1); }); } o.expenses = [['임차료', 550000], ['통신비·전산 사용료', 120000], ['차량 유지비', 150000 + (k % 3) * 15000], ['소모품·교육비', 70000 + (k % 4) * 10000]].map(([name, amount]) => ({ id: id('e'), name, amount }));
    }

    const notes = [], snotes = [];
    const social = staff.slice(16);
    const attend = {}, workSet = {}; social.forEach((s, j) => { workSet[s.id] = { from: j ? '11:30' : '10:00', to: j ? '13:30' : '14:00', rest: 0, days: WEEK.slice(), start: `${shift(ym, -2)}-01` }; for (let d = `${shift(ym, -2)}-01`; d < today; d = add(d, 1)) if (wd(d) % 6 && !HOL(d)) (attend[d] = attend[d] || {})[s.id] = { in: `${j ? '11:2' : '09:5'}${(j * 3 + Number(d.slice(8))) % 9}`, out: `${j ? '13:3' : '14:0'}${(j + Number(d.slice(8))) % 9}`, rest: 0 }; });

    /* 주간 상태변화 기록: 최근 반년. 이번 주에는 두 분이 남아 있다 */
    const mon = (d) => add(d, -((wd(d) + 6) % 7)), weekly = [];
    clients.forEach((c, i) => { for (let k = 26; k >= 0; k -= 1) { const w = mon(add(today, -7 * k)); if (w < c.start || (k === 0 && (i === 2 || i === 9))) continue; const at = add(w, 4) > today ? today : add(w, 4); weekly.push({ id: id('w'), clientId: c.id, week: w, written: at, staffId: i === 19 && at < hand ? S(9) : c.routine[0].staffId, checked: k > 0 ? at : '', text: T.weekText(i, Math.round(k / 4.3), k) }); } });

    const all = staff.map((s) => s.id), office = [S(16), S(17), S(18), S(19)], meetings = [];
    const meet = (o) => { if (o.date <= today) meetings.push(Object.assign({ id: id('g'), by: S(16), staffIds: office, others: '', place: '센터 회의실', plan: '' }, o)); };
    [y - 1, y].forEach((yy) => { [2, 5, 8, 11].forEach((q, j) => { meet({ kind: 'staff', date: work(`${yy}-${p2(q)}-20`), staffIds: all.slice(j, j + 14).concat(office), topic: ['낙상 예방과 응급 대응', '여름철 위생과 식중독 예방', '급여제공기록지 쓰는 법', '겨울철 안전과 난방기 사용'][j], text: ['바닥 물기와 문턱에서 넘어진 사례를 보고 부축하는 방법을 함께 연습함.', '음식을 두는 때와 온도, 손 씻는 순서를 확인함.', '제공한 시간과 특이사항을 적는 예시를 보며 빠지기 쉬운 칸을 짚어 봄.', '전기장판과 난로를 쓰는 댁을 확인하고 불이 났을 때 연락하는 순서를 맞춤.'][j], plan: ['다니는 길에 놓인 물건을 치우고 결과를 알리기로 함.', '냉장고 속 오래된 음식을 어르신과 함께 정리하기로 함.', '기록지를 방문한 날 바로 쓰기로 함.', '난방기 둘레를 비워 두고 환기 시간을 정하기로 함.'][j] }); });
    [[1, 3, '누워 지내는 시간이 길어 엉덩이 피부가 붉어짐', '보호자와 요양보호사가 본 때를 맞춰 보고, 오후에 자세를 바꾸지 못한 날이 있었음을 확인함.', '휠체어에 앉는 시간을 나누고 자세를 바꾼 때를 기록지에 적음.', '급여제공계획에 자세 바꾸기와 피부 확인을 넣음.', '붉은 곳이 없어지고 휠체어에 앉아 지내는 시간이 늘어남.'],
      [8, 4, '식사량이 줄고 몸무게가 빠짐', '한 번에 드시는 양이 적고 씹기 힘들어하시는 것을 나눔.', '부드러운 음식을 조금씩 자주 드리고 몸무게를 다달이 잼.', '식사 준비를 부드러운 음식으로 바꾸어 계획에 넣음.', '남기지 않고 드시는 날이 늘고 몸무게가 그대로 유지됨.'],
      [3, 9, '치매 증상으로 약을 거르는 날이 있음', '약통이 요일별로 나뉘어 있지 않아 헷갈려 하시는 것을 확인함.', '요일이 적힌 약통으로 바꾸고 점심 뒤 함께 확인함.', '약 드시는 것을 확인하는 일을 계획에 넣음.', '배우자와 요양보호사가 함께 확인하여 거르는 날이 없어짐.'],
      [13, 10, '체위 변경 방법과 목욕 뒤 피부 관리', '목욕할 때 꼬리뼈 쪽 피부가 약해 보인다는 의견을 나눔.', '욕창예방매트리스 바람을 확인하고 목욕 뒤 보습제를 바름.', '피부 상태 확인을 방문목욕 계획에 넣음.', '피부가 깨끗하게 유지됨.']].filter(() => yy < y).forEach(([i, m, topic, text, plan, apply, review]) => { const d = work(`${yy}-${p2(m)}-14`); if (d > clients[i].start) meet({ kind: 'case', clientId: clients[i].id, date: d, staffIds: office.concat(clients[i].routine[0].staffId), topic, text, plan, apply, review }); });
    if (yy === y) CASES.forEach(([i, m, topic, text, plan, apply, review]) => { const d = work(`${yy}-${p2(m)}-${p2(18 + i % 9)}`); if (d > add(clients[i].start, 20)) meet({ kind: 'case', clientId: clients[i].id, date: d, staffIds: office.concat(clients[i].routine[0].staffId), topic, text, plan, apply, review }); });
    meet({ kind: 'board', date: work(`${yy}-06-25`), others: '운영위원 가, 운영위원 나', topic: `${yy}년 상반기 운영 보고`, text: '이용 현황과 예산 집행을 보고함.' }); });

    const near = (n) => work(add(today, -n)), eq = (i, itemId, kind, product, n, amount, to) => ({ id: id('q'), clientId: clients[i].id, itemId, kind, product, code: `예시-${itemId}`, date: near(n), to: to ? add(today, to) : '', amount, qty: 1, memo: '' });
    const data = {
      version: 2, sample: false, trialSeed: 2, claimLog: [], rateOverrides: {}, templates, staff, clients, months, notes, snotes, weekly, meetings, attend, workSet,
      org: { name: '체험용 방문요양센터', payday: '다음 달 10일', five: true, sundayPremium: true, holidayPay: true, longevityNet: true, eiSupport: false, tenurePay: 0, target: 5, bizNo: '000-00-00000', careNo: '00000000000', owner: '예시대표', zip: '00000', address: '예시시 예시구 예시로 1', tel: '000-0000-0000', fax: '000-0000-0001' },
      intakes: [['봄누리', '3', '봄자녀', '방문요양', 'talk', 2, '지인 소개', '혼자 식사를 챙기기 어려워 점심 시간 방문을 원하심.', '내일 오전에 댁으로 찾아가 상담하기로 함.'], ['여울빛', '', '여자녀', '아직 모름', 'talk', 6, '공단 안내', '장기요양 인정신청을 하는 방법을 물으심.', '신청 서류를 안내함. 결과가 나오면 다시 전화하기로 함.'], ['참새미', '4', '참배우', '방문요양 + 방문목욕', 'plan', 9, '병원·주민센터', '퇴원한 뒤 씻기와 이동에 도움이 필요하심.', '다음 주 월요일 계약하기로 함.'], ['가랑비', '4', '가자녀', '방문요양', 'out', 40, '인터넷 검색', '저녁 시간 방문을 찾으심.', '시간이 맞지 않아 이용하지 않기로 하심.']].map(([name, grade, guardian, want, state, n, route, text, action], i) => ({ id: id('i'), date: near(n), staffId: so(i), name, grade, guardian, guardianRel: /배우/.test(guardian) ? '배우자' : '자녀', guardianTel: tel(4000 + i), want, state, route, text, action })),
      equip: [eq(1, 'ebed', 'rent', '전동침대(예시)', 200, 65000, 160), eq(1, 'mattress', 'rent', '욕창예방매트리스(예시)', 200, 32000, 160), eq(8, 'wheel', 'rent', '수동휠체어(예시)', 120, 22000, 25), eq(0, 'cane', 'buy', '지팡이(예시)', 90, 38000), eq(2, 'walker', 'buy', '성인용보행기(예시)', 150, 168000), eq(13, 'handle', 'buy', '안전손잡이(예시)', 60, 45000), eq(17, 'bathchair', 'buy', '목욕의자(예시)', 75, 96000)],
      posts: [{ id: id('o'), date: near(3), by: S(18), kind: '공지', to: 'all', toIds: [], title: '겨울철 빙판길 안전 안내', text: '이른 아침 방문할 때 미끄럼 방지 덧신을 신어 주세요.', pin: true, pinTo: add(today, 30) }, { id: id('o'), date: near(20), by: S(16), kind: '서식', to: 'admin', toIds: [], title: '새 급여제공기록지 쓰는 순서', text: '제공한 시간과 상태 변화를 빠짐없이 적어 주세요.' }, { id: id('o'), date: near(45), by: S(18), kind: '고시·세부사항', to: 'all', toIds: [], title: '방문요양 급여비용 안내', text: '새해 급여비용이 바뀝니다. 계약서를 다시 확인해 주세요.' }],
      hands: [{ id: id('h'), date: hand, why: '교체', from: S(9), to: S(15), clients: [clients[19].id], text: `${clients[19].name}: 점심 뒤 약을 챙겨 드리고 창문을 닫았는지 확인`, things: '현관 열쇠 1개', ok: work(add(hand, 1)) }],
      goods: [['책상용 컴퓨터', '사무용품', 300, 1, 850000, '사무실'], ['이동욕조', '목욕장비', 420, 1, 620000, '목욕차량'], ['살균표백제', '목욕용품', 40, 6, 24000, '창고'], ['일회용 장갑', '간호용품', 25, 20, 60000, '창고'], ['구급상자', '간호용품', 200, 2, 48000, '사무실']].map(([name, kind, n, qty, price, place]) => ({ id: id('b'), date: near(n), name, kind, how: '구매', model: '예시 모델', place, n: qty, price, life: 5, exp: /표백|구급/.test(name) ? add(today, 20 + n) : '', state: '쓰는 중', off: '', memo: '' })),
      cleans: [], welfares: [[y - 1, '02-10', '명절선물', '과일 상자', 30000], [y - 1, '05-08', '교육·훈련비', '보수교육 참가비', 15000], [y - 1, '09-20', '명절선물', '한과 상자', 30000], [y - 1, '12-18', '교육·훈련비', '응급처치 교육비', 20000], [y, '01-20', '명절선물', '과일 상자', 30000], [y, '05-08', '교육·훈련비', '보수교육 참가비', 15000], [y, '09-18', '명절선물', '한과 상자', 30000], [y, '12-18', '교육·훈련비', '응급처치 교육비', 20000]].map(([yy, d, kind, item, price]) => ({ id: id('f'), date: work(`${yy}-${d}`), kind, item, price, buy: add(work(`${yy}-${d}`), -3), by: S(19), ids: all, signed: true, proof: '회계 서류철', memo: '' })).filter((w) => w.date <= today),
      calendar: [{ id: id('l'), date: near(-2 + 4), text: '차량 정기 점검' }, { id: id('l'), date: add(today, 5), text: '보호자 만족도 조사 시작' }], deposits: [], formDocs: [],
    };
    [3, 2, 1, 0].flatMap((k) => data.months[shift(ym, -k)].plans).filter((p) => p.service === 'bath' && p.done && !(p.date.slice(0, 7) === ym && p.clientId === 'tc18' && Number(p.date.slice(8)) > 14)).forEach((p) => data.cleans.push({ id: id('u'), date: p.date, time: p.time, clientId: p.clientId, tub: '기관용 이동욕조', product: '살균표백제', by: p.staffId }));

    const x = { data, staff, clients, CLIENTS, today, id, add, wd, work, shift, ym, from: `${y - 1}-01-01`, S, hand, HOL, y, EDUS: LTC.notes.REQUIRED_EDU.concat(LTC.notes.EVAL_EDU) };
    T.build(x); T.staffNotes(x);
    /* 이용계약서: 처음 이용한 날의 계약. 한 분은 계약통보서를 아직 안 보냈고, 한 분은 부본을 드린 날이 비어 있다 */
    if (LTC.pact) clients.forEach((c, i) => { const d = LTC.pact.draft(c, data, today), at = d.date, to = c.certTo && c.certTo > d.from ? c.certTo : d.to;
      data.formDocs.push({ id: id('w'), fid: LTC.pact.FID, pid: c.id, at: `${at}T10:00:00.000Z`, year: at.slice(0, 4), pact: LTC.pact.clean(Object.assign({}, d, { to, calcDay: 5, billDay: 10, told: at, toldBy: c.keeper || S(16), how: '대면', heardBy: c.guardian || c.name, heard: true, signed: at, sgC: T.SIGN(i), sgG: T.SIGN(i + 20), copy: i === 5 ? '' : at, sent: i === 12 ? '' : work(add(at, 1)) })) }); });

    /* 개인정보 동의서: 계약한 날·입사한 날에 받은 것. 수급자와 직원 한 분씩은 아직 서명을 받지 않았다 */
    if (LTC.consent) [['client', clients], ['staff', staff]].forEach(([type, l]) => l.forEach((c, i) => { const C = type === 'client', dl = C && LTC.pact ? LTC.pact.list(data, c.id)[0] : null, at = C ? (dl ? dl.pact.date : today) : c.joined || c.hired || `${y}-01-05`, wait = i === (C ? 15 : 13);
      data.formDocs.push({ id: id('w'), fid: LTC.consent.FID[type], pid: c.id, at: `${at} 10:00`, on: LTC.consent.toOn(type, LTC.consent.ASK[type].map((q, j) => (j === 3 && i % 4 === 0 ? 'n' : 'y'))), ag: LTC.consent.clean({ told: at, toldBy: C ? c.keeper || S(16) : S(19), how: '대면', heardBy: C ? c.guardian || c.name : c.name, name: c.name, guardian: C ? c.guardian : '', rel: C ? c.guardianRel : '', signed: wait ? '' : at, sgC: wait ? '' : T.SIGN(i), sgG: C && !wait ? T.SIGN(i + 20) : '', copy: wait ? '' : at, officer: (data.org || {}).owner }) }); }));

    /* 본인부담금: 지난 달들은 대개 받았고, 지난달 몇 분은 통장 내역을 맞추기 전 */
    const how = ['계좌이체', '계좌이체', '현금', '카드'];
    for (let k = SPAN; k >= 1; k -= 1) { const m = shift(ym, -k), next = shift(m, 1), bills = LTC.computeMonth(data, m).bills || [], pays = [];
      bills.forEach((b, j) => { const self = b.selfPay || 0, i = clients.findIndex((c) => c.id === b.client.id); if (self <= 0) return; const date = work(`${next}-${p2(8 + (i * 5) % 14)}`);
        if (k === 1 && (i % 3 === 0 || date > today)) { if (date <= today && i !== 9) data.deposits.push({ id: id('z'), date, name: i % 2 ? clients[i].guardian : clients[i].name, amount: self, bank: '예시은행', memo: '' }); return; }
        if (i === 7 && k <= 3) return; const part = i === 11 && k === 2; pays.push({ id: id('y'), clientId: b.client.id, date, amount: part ? Math.round(self / 2000) * 1000 : self, name: clients[i].guardian, src: 'hand', how: how[i % 4] }); });
      data.months[m].copay = Object.assign({}, data.months[m].copay, { pays }); }
    data.deposits.push({ id: id('z'), date: near(4), name: '모르는이름', amount: 50000, bank: '예시은행', memo: '' });

    if (LTC.trip && LTC.trip.blank && LTC.trip.newPlan) { data.trips = LTC.trip.blank(); data.trips.plans = [];
      [[16, shift(ym, -1)], [17, shift(ym, -1)], [16, ym], [17, ym]].forEach(([si, m]) => { const p = LTC.trip.newPlan(S(si), m), seq = {}, go = notes.filter((r) => r.type === 'duty' && r.at && r.staffId === S(si) && r.date.slice(0, 7) === m).map((r) => ({ day: r.date, clientId: r.clientId, at: r.at }));
        if (m === ym) clients.forEach((c, i) => { if (c.keeper === S(si) && !go.some((g) => g.clientId === c.id)) go.push({ day: today, clientId: c.id, at: i % 2 ? '13:05' : '10:20' }); });
        go.sort((a, b) => a.day.localeCompare(b.day) || a.at.localeCompare(b.at)).forEach((g) => { seq[g.day] = (seq[g.day] || 0) + 1; const h = g.at.slice(0, 2), e = Number(g.at.slice(3)) + 30, end = e >= 60 ? `${p2(Number(h) + 1)}:${p2(e - 60)}` : `${h}:${p2(e)}`; p.visits.push({ id: id('x'), day: g.day, seq: seq[g.day], clientId: g.clientId, jobs: [], start: g.at, arrive: g.at, end, depart: end }); });
        data.trips.plans.push(p); }); }
    notes.forEach((r) => { delete r.at; });
    data.budgetSched = {}; [y - 1, y, y + 1].forEach((q) => { [[`${q}:plan`, `${q - 1}-12-22`], [`${q}:planPost`, `${q}-01-06`], [`${q - 1}:settle`, `${q}-03-24`], [`${q - 1}:settlePost`, `${q}-04-08`]].forEach(([k, d]) => { if (work(d) <= today) data.budgetSched[k] = work(d); }); });
    if (LTC.signs) LTC.signs.demo(data);
    return LTC.store && LTC.store.normalize ? LTC.store.normalize(data) : data;
  }
  LTC.trialSeed = { build };
  if (typeof module === 'object') module.exports = LTC;
})(typeof window === 'undefined' ? globalThis : window);
