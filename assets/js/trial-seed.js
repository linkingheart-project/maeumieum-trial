/* 체험 사이트에 넣는 가상 자료: 수급자 20명, 직원 20명. 이름·연락처·내용은 모두 지어낸 것이다 */
(function (root) {
  const LTC = root.LTC = root.LTC || {}, p2 = (n) => String(n).padStart(2, '0');
  const add = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10), wd = (d) => new Date(`${d}T00:00:00Z`).getUTCDay();
  const lastDay = (ym) => new Date(Date.UTC(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)), 0)).getUTCDate(), shift = (ym, by) => { const i = Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1 + by; return `${Math.floor(i / 12)}-${p2(i % 12 + 1)}`; };

  // 이름, 직종, 성별, 태어난 달, 입사(몇 달 전), 급여 틀
  const STAFF = [
    ['김하나', 'caregiver', '여', '1970-05', 58, 'c180'], ['이두리', 'caregiver', '여', '1974-11', 28, 'c180'], ['박세은', 'caregiver', '여', '1965-02', 90, 'c180'], ['최네온', 'caregiver', '여', '1978-08', 14, 'c180'],
    ['송가온', 'caregiver', '여', '1966-09', 19, 'fam'], ['윤새봄', 'caregiver', '여', '1982-01', 22, 'c180'], ['정다솜', 'caregiver', '여', '1971-03', 40, 'c180'], ['강아람', 'caregiver', '여', '1968-12', 33, 'c180'],
    ['조보람', 'caregiver', '남', '1973-07', 17, 'c180'], ['임하람', 'caregiver', '여', '1979-10', 9, 'c180'], ['한마음', 'caregiver', '여', '1969-06', 47, 'c180'], ['오누리', 'caregiver', '남', '1975-04', 25, 'bath'],
    ['서미르', 'caregiver', '남', '1972-08', 31, 'bath'], ['신아리', 'caregiver', '여', '1964-05', 66, 'fam'], ['권슬기', 'caregiver', '여', '1976-02', 12, 'fam'], ['황두레', 'caregiver', '여', '1977-09', 5, 'c180'],
    ['한여름', 'social', '여', '1991-07', 47, 'm125/20'], ['문가을', 'social', '여', '1988-10', 20, 'm65/10'], ['배겨울', 'director', '여', '1972-01', 90, 'm50/8'], ['유하늬', 'office', '여', '1994-03', 11, 'm45/8'],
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
  /* 다섯 가지 상태. 글은 모두 짧은 기록체 */
  const LIFE = [
    { ill: ['고혈압', '관절염'], fall: 9, sore: 20, cog: 25, walk: 1, need: '실내는 지팡이로 이동하나 문턱에서 자주 걸려 이동 시 옆에서 지켜볼 필요가 있음. 점심 준비와 집안일을 혼자 하기 어려움.' },
    { ill: ['뇌졸중', '당뇨'], fall: 16, sore: 14, cog: 19, walk: 2, need: '오른쪽 팔다리에 힘이 없어 일어서기와 옷 갈아입기에 도움이 필요함. 누워 지내는 시간이 길어 피부 상태를 꾸준히 살펴야 함.' },
    { ill: ['골다공증'], fall: 11, sore: 19, cog: 22, walk: 1, need: '화장실을 다녀올 때 벽을 짚고 걸음. 끼니를 거르는 날이 있어 식사 준비와 권유가 필요함.' },
    { ill: ['치매', '고혈압'], fall: 13, sore: 18, cog: 12, walk: 1, need: '날짜와 약 먹는 시간을 자주 잊음. 가스 불을 켜 둔 적이 있어 조리할 때 함께 있어야 함.' },
    { ill: ['당뇨', '백내장'], fall: 8, sore: 21, cog: 24, walk: 1, need: '눈이 침침해 어두운 곳에서 발을 헛디딤. 단 음식을 줄이도록 식단을 챙기고 말벗이 필요함.' },
  ];
  const TALK = [
    ['점심으로 끓인 국을 잘 드시고 반찬은 부드러운 것을 찾으신다고 함. 무릎이 시려 바깥 걷기는 줄였다고 하심.', '반찬을 잘게 조리하고, 집 안에서 걷는 시간을 정해 돕도록 요양보호사에게 전달함.'],
    ['밤에 두세 번 깨어 낮에 졸음이 온다고 하심. 낮잠이 길어져 저녁 식사가 늦어짐.', '낮잠을 30분 안쪽으로 줄이고 오후에 가벼운 체조를 넣기로 함.'],
    ['요양보호사와 이야기 나누는 시간이 가장 즐겁다고 하심. 집 안이 깨끗해져 만족한다고 하심.', '지금 급여 내용을 유지함.'],
    ['화장실 앞 문턱에서 발이 걸린 적이 있다고 하심. 다친 곳은 없음.', '문턱에 색 테이프를 붙이고 이동할 때 옆에서 부축하도록 전달함.'],
    ['보호자가 약을 거른 날이 있었다고 걱정함. 약통은 있으나 요일 표시가 지워져 있음.', '요일이 적힌 약통으로 바꾸고 식사 뒤 복용 여부를 확인하기로 함.'],
    ['날이 추워 씻기를 꺼리신다고 함. 욕실이 차갑다고 하심.', '씻기 전에 욕실을 데우고 물 온도를 먼저 확인하도록 함.'],
    ['입맛이 돌아와 밥을 한 공기 드신다고 함. 몸무게도 조금 늘었다고 하심.', '식사량을 계속 살피기로 함.'],
    ['다리가 부어 신발이 꽉 낀다고 하심. 병원에서 짠 음식을 줄이라고 들었다고 함.', '국물과 절임 반찬을 줄이고 쉬는 동안 다리를 올려 드리도록 함.'],
  ];
  const DUTY = ['거실에서 요양보호사와 산책 준비를 하고 계심. 걸음이 느리지만 부축을 받아 현관까지 이동하심.', '식탁에 앉아 점심을 드시는 중이었음. 숟가락을 스스로 쓰시고 국은 조금씩 나누어 드심.', '방을 정리한 상태이고 바닥에 걸리는 물건이 없음. 어르신 표정이 밝고 대화를 이어 가심.', '낮잠에서 깨어 물을 드심. 일어설 때 무릎을 짚으셔서 옆에서 팔을 받쳐 드림.', '빨래를 개며 손을 움직이고 계심. 이름과 날짜를 여쭈니 날짜는 바로 떠올리지 못하심.', '얼굴과 손발 피부에 마른 곳이 있어 보습제를 바르는 것을 확인함. 붉어진 곳은 없음.'];
  const WEEKLY = ['점심을 거의 다 드셨고 국을 특히 잘 드셨습니다. 거실과 화장실을 오가실 때 지팡이를 짚고 천천히 걸으셨습니다. 이야기를 먼저 꺼내실 만큼 기분이 좋아 보이셨습니다.', '식사량은 평소와 비슷했습니다. 무릎이 뻐근하다고 하셔서 일어서실 때 팔을 받쳐 드렸습니다. 정서지원 시간에는 옛날 고향 이야기를 하셨습니다.', '입맛이 없다고 하셔서 죽을 끓여 드렸고 반 그릇쯤 드셨습니다. 낮에 누워 계신 시간이 길어 자세를 바꿔 드리고 등 피부를 살폈습니다. 붉어진 곳은 없었습니다.', '집 안에서 부축을 받아 걸으셨고 어지럽다는 말씀은 없으셨습니다. 약은 식사 뒤에 챙겨 드셨습니다. 날짜를 여쭤보면 가끔 헷갈려 하셨습니다.', '세수와 양치질을 스스로 하셨고 머리 감기는 도와 드렸습니다. 반찬을 고루 드셨습니다. 창가에서 화분에 물을 주시며 즐거워하셨습니다.'];

  function build(today) {
    const ym = today.slice(0, 7), y = Number(ym.slice(0, 4)), K = LTC.formKit; let no = 0; const id = (k) => `t${k}${(no += 1).toString(36)}`;
    const money = { 't-family-60': 15500, 't-family-60-copay': 15500, 't-family-90': 22000, 't-family-90-copay': 22000, 't-care-120': 12800, 't-care-180': 12800, 't-care-240': 12900, 't-bath': 30000 };
    const templates = LTC.defaultTemplates().map((t) => Object.assign(t, t.payType === 'visit' ? { perVisit: money[t.id] } : { hourly: money[t.id] }));
    const fy = (m) => LTC.fiscalYear(m), from0 = fy(shift(ym, -11)).from, to0 = fy(ym).to, deal = (t, o) => Object.assign(LTC.contractFrom(templates.find((x) => x.id === t), from0, id('k'), to0), o);
    const old = (n, d) => `${shift(ym, -n)}-${p2(d)}`, tel = (n) => `010-0000-${String(n).padStart(4, '0')}`;
    const staff = STAFF.map(([name, job, sex, birth, n, pay], i) => {
      const s = { id: `ts${i + 1}`, name, job, sex, birth: `${birth}-${p2(3 + i)}`, join: old(n, i % 2 ? 1 : 2), phone: tel(1000 + i), slipPhone: tel(1000 + i), address: `예시시 예시구 예시로 ${100 + i}`, unit: 'care', payType: 'hourly', family: 1 + i % 3, children: 0, taxPct: 100, ins: { np: true, hi: true, ei: 'full', wc: true, set: true }, severance: true, longevity: 'auto', fixed: [], meal: 0, car: 0, lic: job === 'caregiver' ? '요양보호사 1급' : job === 'office' ? '' : '사회복지사 1급', licNo: job === 'office' ? '' : `예시-${2000 + i}` };
      if (pay[0] === 'm') return Object.assign(s, { payType: 'monthly', monthly: Number(pay.slice(1).split('/')[0]) * 10000, weekly: Number(pay.split('/')[1]), meal: 100000 });
      s.hourly = 12800; s.juhyuIncluded = true; s.contracts = pay === 'fam' ? [deal('t-family-60')] : pay === 'bath' ? [deal('t-bath'), deal('t-care-120')] : [deal('t-care-180', { hourly: 12700 + (i % 4) * 100 }), deal('t-care-120')]; if (i === 7 || i === 0 || i === 5) s.contracts.push(deal('t-care-240'));
      return s;
    });
    const so = (i) => staff[16 + i % 2].id, S = (i) => staff[i].id;
    const clients = CLIENTS.map(([name, sex, birth, grade, copay, n, use, guard, rel], i) => {
      const at = old(n, 3 + i % 20), c0 = add(at, -20 - i), certFrom = `${n > 24 ? y - 1 : Number(c0.slice(0, 4))}${c0.slice(4)}`;
      const routine = use.map(([service, days, time, code, a, b]) => Object.assign({ service, days, time, code, staffId: S(a) }, b === undefined ? {} : { staffId2: S(b) }));
      let to = add(`${Number(certFrom.slice(0, 4)) + 2}${certFrom.slice(4)}`, -1); if (i === 3) to = add(today, 24); if (i === 11) to = add(today, 66); if (to < today) to = add(today, 200 + i);
      return { id: `tc${i + 1}`, name, sex, birth, grade, copay, no: i ? `L00000000${p2(i + 1)}` : 'L1234567801', issueNo: '001', tel: tel(2000 + i), addr: `예시시 예시구 예시로 ${10 + i}`, address: `예시시 예시구 예시로 ${10 + i}`, start: at, certFrom, certTo: to, guardian: guard, guardianRel: rel, guardianTel: tel(3000 + i), guardianCall: true, keeper: so(i), routine, fam: use[0][0] === 'family' ? { rel, on: '60' } : undefined,
        flow: { consult: { date: add(at, -9) }, contract: { date: add(at, -2) }, service: { date: at } },
        docs: [['장기요양인정서', 'in', certFrom, to], ['개인별장기요양이용계획서', 'in', certFrom, to], ['장기요양급여 이용계약서', 'deal', add(at, -2), '', 'done'], ['개인정보 수집·이용 동의서', 'deal', add(at, -2), '', 'done']].filter((x, j) => !(i === 19 && j === 1)).map(([nm, kind, date, until, sign]) => ({ id: id('d'), name: nm, kind, date, until, sign: sign || '' })) };
    });
    clients.forEach((c) => { if (!c.fam) delete c.fam; });

    /* 달마다: 방문 일정(최근 네 달)과 서비스 실적(최근 열두 달) */
    const HOL = LTC.attend ? LTC.attend.holiday : () => '', months = {}, NOTE = ['신체활동 60분, 정서지원 20분, 가사 및 일상생활 100분 / 신체기능 유지, 식사기능 유지, 인지기능 유지 / 특이사항: 없음.', '신체활동 70분, 인지활동 20분, 가사 및 일상생활 90분 / 신체기능 유지, 식사기능 유지, 인지기능 유지 / 특이사항: 점심을 거의 다 드심.', '신체활동 80분, 정서지원 30분, 가사 및 일상생활 70분 / 신체기능 유지, 식사기능 유지, 인지기능 유지 / 특이사항: 무릎이 뻐근하다고 하심.'];
    for (let k = 11; k >= 0; k -= 1) {
      const m = shift(ym, -k), o = months[m] = LTC.emptyMonth(), rows = {}, plans = [];
      clients.forEach((c, ci) => { let famN = 0; for (let d = 1; d <= lastDay(m); d += 1) { const date = `${m}-${p2(d)}`; if (date < c.start) continue; const w = wd(date), hol = HOL(date);
        c.routine.forEach((r) => { if (!r.days.includes(w) || (hol && ci % 3)) return; if (r.service === 'family' && (famN += 1) > 20) return; if (r.service === 'bath' && d > 28) return;
          const key = `${c.id}|${r.service}|${r.code}`, v = rows[key] = rows[key] || Object.assign({ id: id('v'), clientId: c.id, staffId: r.staffId, service: r.service, code: r.code, count: 0, sunday: 0, holiday: 0, night: 0 }, r.staffId2 ? { staffId2: r.staffId2 } : {}); v.count += 1; if (hol && r.service !== 'family') v.holiday += 1;
          if (k < 4) { const past = date < today, e = Number(r.time.slice(0, 2)) * 60 + Number(r.time.slice(3)) + (Number(r.code) || 60), late = past && k === 0 && date === add(today, -1) && ci === 4; plans.push(Object.assign({ id: id('p'), date, time: r.time, clientId: c.id, staffId: r.staffId, service: r.service, code: r.code, done: past && !late, note: '' }, r.staffId2 ? { staffId2: r.staffId2 } : {}, past && !late ? { from: r.time, to: `${p2(Math.floor(e / 60))}:${p2(e % 60)}`, note: r.service === 'care' ? NOTE[(ci + d) % 3] : '' } : {})); } }); } });
      o.visits = Object.values(rows); o.plans = plans; o.expenses = [['임차료', 550000], ['통신비·전산 사용료', 120000], ['차량 유지비', 150000 + (k % 3) * 15000], ['소모품·교육비', 70000 + (k % 4) * 10000]].map(([name, amount]) => ({ id: id('e'), name, amount }));
    }

    /* 기록: 최근 열두 달 */
    const D = K.SPECS.duty, dk = (r, n) => K.rowsOf(D).find((x) => x.type !== 'h' && x.secNo === n && r.test(x.label)).key, NK = (r) => K.keyOf(K.SPECS.need, r), PK = K.keyOf(K.SPECS.plan, /^급여제공계획 내용$/), notes = [], N = (type, c, date, o) => { if (date <= today && date >= add(c.start, -3)) notes.push(Object.assign({ id: id('n'), type, clientId: c.id, date, staffId: c.keeper, text: '' }, o)); };
    const work = (date) => { let d = date; while (wd(d) % 6 === 0 || HOL(d)) d = add(d, 1); return d; };
    const scored = (kind, total) => { const S0 = K.SPECS[kind], v = {}; let left = total; K.rowsOf(S0).filter((x) => x.type === 'p' && x.pts).forEach((x) => { /* 칸별 점수는 비워 두고 합계만 둔다 */ }); return v; };
    const halves = [`${y - 1}-02`, `${y - 1}-08`, `${y}-02`, `${y}-08`];
    clients.forEach((c, i) => {
      const L = LIFE[CLIENTS[i][9]], fam = CLIENTS[i][6][0][0] === 'family', bath = CLIENTS[i][6].length > 1, miss = i === 5 || i === 12;
      const needForm = { [NK(/^보행상태$/)]: [L.walk], [NK(/2\) 식사하기/)]: 1, [NK(/2\) 동거인/)]: [CLIENTS[i][8] === '배우자' ? 1 : 0], [NK(/4\) 영양상태/)]: 0 };
      const plan = [['방문요양', '신체활동지원', '안전하게 이동한다', '이동 도움', '실내 이동 부축', '주5회', '30', ''], ['', '', '', '몸 씻기 도움', '세면·머리 감기', '주2회', '30', ''], ['', '가사 및 일상생활지원', '끼니를 거르지 않는다', '식사 준비', '점심 식사 준비와 뒷정리', '주5회', '60', ''], ['', '정서지원', '안정된 정서를 유지한다', '말벗', '이야기 나누기', '주5회', '20', '']];
      const first = c.start, sets = [first].concat(halves.map((h) => `${h}-${p2(3 + i % 15)}`).filter((d) => d > add(first, 80)));
      sets.map(work).filter((d) => d >= `${y - 1}-01-01`).forEach((d, j) => { if (miss && j === sets.length - 1 && j) return;
        const yr = j === 0 || Number(d.slice(5, 7)) < 6 || true, e = add(d, 1), f = add(d, 3);
        N('fall', c, d, { score: L.fall + j % 2 }); N('sore', c, d, { score: L.sore }); N('cog', c, d, { score: L.cog, result: L.cog < 15 ? '치매진단' : L.cog < 21 ? '저하의심' : '정상' });
        if (yr) { N('need', c, e, { form: needForm, text: L.need }); N('plan', c, f, { kind: '방문요양', told: f, sent: add(f, 1) <= today ? add(f, 1) : '', form: { [PK]: plan }, text: '낙상을 막고 끼니를 챙기며 말벗을 이어 간다.' }); if (bath) N('plan', c, f, { kind: '방문목욕', told: f, sent: add(f, 1) <= today ? add(f, 1) : '', form: { [PK]: [['방문목욕', '신체활동지원', '몸을 깨끗이 한다', '몸 씻기', '머리 감기·몸 씻기·옷 갈아입기', '주1회', '60', '']] }, text: '피부 상태를 살피며 몸을 깨끗이 한다.' }); }
        if (!j && i % 4) N('review', c, work(add(d, 40)), { kind: '방문요양', text: '처음 두 달 동안 정한 급여를 빠짐없이 제공함. 요양보호사와 잘 지내시고 이동과 식사 상태가 이어지고 있어 지금 계획을 유지함.' });
        if (j) N('review', c, add(d, -6), { kind: '방문요양', text: '정한 급여를 빠짐없이 제공함. 이동과 식사 상태가 이어지고 있어 목표를 그대로 두되 낙상 예방을 더 살피기로 함.' }); if (j && bath) N('review', c, add(d, -6), { kind: '방문목욕', text: '몸 씻기를 편안해하시고 피부에 붉어진 곳이 없음. 지금 횟수를 유지함.' }); });
      for (let k = 11; k >= 0; k -= 1) { const m = shift(ym, -k), a = work(`${m}-${p2(4 + (i * 3 + k) % 18)}`), b = work(add(a, 2)), t = TALK[(i * 3 + k) % 8], drop = (k === 0 && (i === 2 || i === 14)) || (k === 1 && i === 6);
        if (!drop) N('consult', c, a, { kind: '방문상담(요양)', method: k % 3 === 1 ? '전화' : '방문', to: k % 3 === 1 ? '보호자' : '수급자', text: t[0], action: t[1] });
        const form = { [dk(/방문 구분/, 0)]: 0, [dk(/방문장소/, 0)]: 0, [dk(/보유질환/, 1)]: 1, [`${dk(/보유질환/, 1)}:1`]: L.ill.join(', '), [dk(/나\. 영양상태/, 1)]: 0, [dk(/식사하기/, 1)]: 0, [dk(/보행상태/, 1)]: 1, [dk(/일어서기/, 1)]: 1, [dk(/배뇨기능/, 1)]: [0], [dk(/배변기능/, 1)]: [0], [dk(/세수하기/, 1)]: 0, [dk(/1\) 인지기능/, 1)]: [L.cog < 15 ? 1 : 0], [dk(/동거인/, 1)]: [CLIENTS[i][8] === '배우자' ? 1 : 0] };
        LTC.autoDuty.ITEMS.forEach((it) => { form[K.rowsOf(D).find((x) => x.type === 'e' && it.e.test(x.label)).key] = 0; });
        if (!(k === 0 && (i === 2 || i === 9))) N('duty', c, b, { kind: '방문요양', to: '', form, text: DUTY[(i + k) % 6] }); }
      ['수급자 안전관리 자료', '직원인권 보호지침'].forEach((kind, j) => [y - 1, y].forEach((yy) => { const d = work(`${yy}-01-${p2(8 + i % 12 + j)}`); N('guide', c, d < c.start ? c.start : d, { kind, to: c.guardian }); }));
      for (let k = 11; k >= 1; k -= 1) if (!(k === 1 && i % 7 === 3)) N('notice', c, work(`${shift(ym, -k + 1)}-05`), { kind: '알림톡', x: { ym: shift(ym, -k), to: c.guardian, got: '받음', what: ['급여제공내역', '본인부담금 청구서'] } });
      N('assign', c, c.start, { kind: '처음 배정', x: { svc: fam ? '방문요양 (가족요양)' : '방문요양', to: c.routine[0].staffId, start: c.start } });
      LTC.notes && LTC.notes.fixRounds && LTC.notes.fixRounds(c, notes, String(y), () => id('r'));
    });
    /* 직원 기록 */
    const snotes = [], M = (type, s, date, o) => { if (date <= today && date >= s.join) snotes.push(Object.assign({ id: id('m'), type, clientId: s.id, date, staffId: S(18), text: '' }, o)); };
    const EDU = LTC.notes ? LTC.notes.REQUIRED_EDU.concat(LTC.notes.EVAL_EDU) : [];
    staff.forEach((s, i) => { const care = s.job === 'caregiver';
      if (s.lic) snotes.push({ id: id('m'), type: 'cert', clientId: s.id, date: `20${p2(8 + i % 14)}-0${1 + i % 9}-15`, staffId: '', kind: care ? '요양보호사' : '사회복지사', to: s.licNo, text: '예시도지사' });
      [y - 1, y].forEach((yy) => { EDU.forEach((kind, j) => { if (/보수교육|신규직원/.test(kind) || (/인지프로그램/.test(kind) && i % 5 === 3)) return; if (yy === y && j > 9 && i % 6 === 5) return; M('edu', s, work(`${yy}-${p2(2 + j % 9)}-${p2(5 + j)}`), { kind, to: '1시간 · 센터 교육' }); });
      if (care && Number(s.birth.slice(0, 4)) % 2 === yy % 2 && i % 5) M('edu', s, work(`${yy}-0${4 + i % 5}-12`), { kind: '보수교육', to: '8시간 · 예시교육원' });
      if (i !== 9 && i !== 15) M('health', s, work(`${yy}-0${3 + i % 6}-1${i % 9}`), { kind: '일반 건강검진', result: i === 6 ? '유소견' : '정상' });
      if (care) [2, 5, 8, 11].forEach((q, j) => { if (j === 3 && i % 6 === 2) return; M('talk', s, work(`${yy}-${p2(q)}-${p2(6 + i % 12)}`), { method: '대면', text: ['이동 시간이 길어 점심을 늦게 먹는 날이 있다고 함.', '어르신과 관계가 좋고 일하는 데 어려움이 없다고 함.', '무거운 어르신을 일으킬 때 허리가 아프다고 함.', '겨울철 이른 아침 길이 미끄러워 조심스럽다고 함.'][(i + j) % 4], action: ['다음 달부터 방문 사이를 30분 더 두기로 함.', '지금 배정을 유지함.', '이승 도움 요령을 다시 알려 줌.', '미끄럼 방지 덧신을 지급함.'][(i + j) % 4] }); });
      });
      M('edu', s, work(add(s.join, 2)), { kind: '신규직원 교육', to: '2시간 · 센터 교육' });
      [y - 1, y].forEach((yy) => { if (i % 5 !== 3 || yy < y) M('edu', s, work(`${yy}-03-19`), { kind: '인지프로그램', to: '1시간 · 센터 교육' }); });
      if (i % 4 === 1) M('leave', s, work(`${shift(ym, -2)}-1${i % 9}`), { kind: '연차', x: { days: '1' }, text: '개인 사정' }); });
    const social = staff.slice(16);
    const attend = {}, workSet = {}; social.forEach((s, j) => { workSet[s.id] = { from: '09:00', to: j ? '12:00' : '13:00', rest: 0, days: WEEK.slice(), start: `${shift(ym, -2)}-01` }; for (let d = `${shift(ym, -2)}-01`; d < today; d = add(d, 1)) if (wd(d) % 6 && !HOL(d)) (attend[d] = attend[d] || {})[s.id] = { in: `08:${50 + (j * 3 + Number(d.slice(8))) % 9}`, out: `${j ? 12 : 13}:0${(j + Number(d.slice(8))) % 9}`, rest: 0 }; });

    /* 주간 상태변화 기록: 최근 열 주. 이번 주에는 두 분이 남아 있다 */
    const mon = (d) => add(d, -((wd(d) + 6) % 7)), weekly = [];
    clients.forEach((c, i) => { for (let k = 10; k >= 0; k -= 1) { const w = mon(add(today, -7 * k)); if (w < c.start || (k === 0 && i % 2) || (k === 1 && i === 8)) continue; const at = add(w, 4) > today ? today : add(w, 4); weekly.push({ id: id('w'), clientId: c.id, week: w, written: at, staffId: c.routine[0].staffId, checked: k > 1 ? at : '', text: WEEKLY[(i * 2 + k) % 5] }); } });

    const all = staff.map((s) => s.id), office = [S(16), S(17), S(18), S(19)], meetings = [];
    const meet = (o) => { if (o.date <= today) meetings.push(Object.assign({ id: id('g'), by: S(16), staffIds: office, others: '', place: '센터 회의실', plan: '' }, o)); };
    [y - 1, y].forEach((yy) => { [2, 5, 8, 11].forEach((q, j) => { meet({ kind: 'staff', date: work(`${yy}-${p2(q)}-20`), staffIds: all.slice(j, j + 14).concat(office), topic: ['낙상 예방과 응급 대응', '여름철 위생과 식중독 예방', '급여제공기록지 쓰는 법', '겨울철 안전과 난방기 사용'][j], text: '사례를 함께 보고 방문할 때 확인할 것을 나누었음.', plan: '다음 회의 때 실천한 내용을 다시 확인함.' }); });
    [[1, 3], [1, 9], [8, 4], [13, 9]].forEach(([i, m], j) => meet({ kind: 'case', clientId: clients[i].id, date: work(`${yy}-${p2(m)}-14`), staffIds: office.concat(clients[i].routine[0].staffId), topic: ['누워 지내는 시간이 길어 욕창 위험이 큼', '식사량이 줄고 몸무게가 빠짐', '치매 증상으로 약을 거르는 날이 있음', '체위 변경 방법과 목욕 뒤 피부 관리'][j], text: '요양보호사와 상태를 나누고 급여 내용을 다시 맞춤.', plan: '두 시간마다 자세를 바꾸고 보호자에게 전화로 알림.', apply: j === 3 ? '' : '급여제공계획에 자세 바꾸기와 피부 확인을 넣음.', review: j === 3 ? '' : '붉어진 곳이 없어지고 식사량이 나아짐.' }));
    meet({ kind: 'board', date: work(`${yy}-06-25`), others: '운영위원 가, 운영위원 나', topic: `${yy}년 상반기 운영 보고`, text: '이용 현황과 예산 집행을 보고함.' }); });

    const near = (n) => work(add(today, -n)), eq = (i, itemId, kind, product, n, amount, to) => ({ id: id('q'), clientId: clients[i].id, itemId, kind, product, code: `예시-${itemId}`, date: near(n), to: to ? add(today, to) : '', amount, qty: 1, memo: '' });
    const data = {
      version: 2, sample: false, trialSeed: 1, claimLog: [], rateOverrides: {}, templates, staff, clients, months, notes, snotes, weekly, meetings, attend, workSet,
      org: { name: '체험용 방문요양센터', payday: '다음 달 10일', five: true, sundayPremium: true, holidayPay: true, longevityNet: true, eiSupport: false, tenurePay: 0, target: 5, bizNo: '000-00-00000', careNo: '00000000000', owner: '예시대표', zip: '00000', address: '예시시 예시구 예시로 1', tel: '000-0000-0000', fax: '000-0000-0001' },
      intakes: [['봄누리', '3', '봄자녀', '방문요양', 'talk', 2, '지인 소개', '혼자 식사를 챙기기 어려워 점심 시간 방문을 원하심.', '내일 오전에 댁으로 찾아가 상담하기로 함.'], ['여울빛', '', '여자녀', '아직 모름', 'talk', 6, '공단 안내', '장기요양 인정신청을 하는 방법을 물으심.', '신청 서류를 안내함. 결과가 나오면 다시 전화하기로 함.'], ['참새미', '4', '참배우', '방문요양 + 방문목욕', 'plan', 9, '병원·주민센터', '퇴원한 뒤 씻기와 이동에 도움이 필요하심.', '다음 주 월요일 계약하기로 함.'], ['가랑비', '4', '가자녀', '방문요양', 'out', 40, '인터넷 검색', '저녁 시간 방문을 찾으심.', '시간이 맞지 않아 이용하지 않기로 하심.']].map(([name, grade, guardian, want, state, n, route, text, action], i) => ({ id: id('i'), date: near(n), staffId: so(i), name, grade, guardian, guardianRel: /배우/.test(guardian) ? '배우자' : '자녀', guardianTel: tel(4000 + i), want, state, route, text, action })),
      equip: [eq(1, 'ebed', 'rent', '전동침대(예시)', 200, 65000, 160), eq(1, 'mattress', 'rent', '욕창예방매트리스(예시)', 200, 32000, 160), eq(8, 'wheel', 'rent', '수동휠체어(예시)', 120, 22000, 25), eq(0, 'cane', 'buy', '지팡이(예시)', 90, 38000), eq(2, 'walker', 'buy', '성인용보행기(예시)', 150, 168000), eq(13, 'handle', 'buy', '안전손잡이(예시)', 60, 45000), eq(17, 'bathchair', 'buy', '목욕의자(예시)', 75, 96000)],
      posts: [{ id: id('o'), date: near(3), by: S(18), kind: '공지', to: 'all', toIds: [], title: '겨울철 빙판길 안전 안내', text: '이른 아침 방문할 때 미끄럼 방지 덧신을 신어 주세요.', pin: true, pinTo: add(today, 30) }, { id: id('o'), date: near(20), by: S(16), kind: '서식', to: 'admin', toIds: [], title: '새 급여제공기록지 쓰는 순서', text: '제공한 시간과 상태 변화를 빠짐없이 적어 주세요.' }, { id: id('o'), date: near(45), by: S(18), kind: '고시·세부사항', to: 'all', toIds: [], title: '방문요양 급여비용 안내', text: '새해 급여비용이 바뀝니다. 계약서를 다시 확인해 주세요.' }],
      hands: [{ id: id('h'), date: near(12), why: '교체', from: S(9), to: S(15), clients: [clients[19].id], text: `${clients[19].name}: 점심 뒤 약을 챙겨 드리고 창문을 닫았는지 확인`, things: '현관 열쇠 1개', ok: near(11) }],
      goods: [['책상용 컴퓨터', '사무용품', 300, 1, 850000, '사무실'], ['이동욕조', '목욕장비', 420, 1, 620000, '목욕차량'], ['살균표백제', '목욕용품', 40, 6, 24000, '창고'], ['일회용 장갑', '간호용품', 25, 20, 60000, '창고'], ['구급상자', '간호용품', 200, 2, 48000, '사무실']].map(([name, kind, n, qty, price, place]) => ({ id: id('b'), date: near(n), name, kind, how: '구매', model: '예시 모델', place, n: qty, price, life: 5, exp: /표백|구급/.test(name) ? add(today, 20 + n) : '', state: '쓰는 중', off: '', memo: '' })),
      cleans: [], welfares: [[y - 1, '02-10', '명절선물', '과일 상자', 30000], [y - 1, '05-08', '교육·훈련비', '보수교육 참가비', 15000], [y - 1, '09-20', '명절선물', '한과 상자', 30000], [y - 1, '12-18', '교육·훈련비', '응급처치 교육비', 20000], [y, '01-20', '명절선물', '과일 상자', 30000], [y, '05-08', '교육·훈련비', '보수교육 참가비', 15000], [y, '09-18', '명절선물', '한과 상자', 30000], [y, '12-18', '교육·훈련비', '응급처치 교육비', 20000]].map(([yy, d, kind, item, price]) => ({ id: id('f'), date: work(`${yy}-${d}`), kind, item, price, buy: add(work(`${yy}-${d}`), -3), by: S(19), ids: all, signed: true, proof: '회계 서류철', memo: '' })).filter((w) => w.date <= today),
      calendar: [{ id: id('l'), date: near(-2 + 4), text: '차량 정기 점검' }, { id: id('l'), date: add(today, 5), text: '보호자 만족도 조사 시작' }], deposits: [], formDocs: [],
    };
    [3, 2, 1, 0].flatMap((k) => data.months[shift(ym, -k)].plans).filter((p) => p.service === 'bath' && p.done && !(p.date.slice(0, 7) === ym && p.clientId === 'tc18' && Number(p.date.slice(8)) > 14)).forEach((p) => data.cleans.push({ id: id('u'), date: p.date, time: p.time, clientId: p.clientId, tub: '기관용 이동욕조', product: '살균표백제', by: p.staffId }));

    /* 본인부담금: 지난 달들은 대개 받았고, 지난달 몇 분은 통장 내역을 맞추기 전 */
    const how = ['계좌이체', '계좌이체', '현금', '카드'];
    for (let k = 11; k >= 1; k -= 1) { const m = shift(ym, -k), next = shift(m, 1), bills = LTC.computeMonth(data, m).bills || [], pays = [];
      bills.forEach((b, j) => { const self = b.selfPay || 0, i = clients.findIndex((c) => c.id === b.client.id); if (self <= 0) return; const date = work(`${next}-${p2(8 + (i * 5) % 14)}`);
        if (k === 1 && (i % 3 === 0 || date > today)) { if (date <= today && i !== 9) data.deposits.push({ id: id('z'), date, name: i % 2 ? clients[i].guardian : clients[i].name, amount: self, bank: '예시은행', memo: '' }); return; }
        if (i === 7 && k <= 3) return; const part = i === 11 && k === 2; pays.push({ id: id('y'), clientId: b.client.id, date, amount: part ? Math.round(self / 2000) * 1000 : self, name: clients[i].guardian, src: 'hand', how: how[i % 4] }); });
      data.months[m].copay = Object.assign({}, data.months[m].copay, { pays }); }
    data.deposits.push({ id: id('z'), date: near(4), name: '모르는이름', amount: 50000, bank: '예시은행', memo: '' });

    if (LTC.trip && LTC.trip.blank && LTC.trip.newPlan) { data.trips = LTC.trip.blank(); data.trips.plans = [];
      [[16, shift(ym, -1)], [16, ym], [17, ym]].forEach(([si, m]) => { const p = LTC.trip.newPlan(S(si), m), mine = clients.filter((c) => c.keeper === S(si)); let q = 0; for (let d = 1; d <= lastDay(m) && q < mine.length; d += 1) { const date = `${m}-${p2(d)}`; if (![2, 4].includes(wd(date)) || HOL(date)) continue; for (let n = 0; n < 2 && q < mine.length; n += 1, q += 1) p.visits.push({ id: id('x'), day: date, seq: n + 1, clientId: mine[q].id, jobs: [], start: `${10 + n * 2}:00`, arrive: `${10 + n * 2}:00`, end: `${10 + n * 2}:40`, depart: `${10 + n * 2}:40` }); } data.trips.plans.push(p); }); }
    return LTC.store && LTC.store.normalize ? LTC.store.normalize(data) : data;
  }
  LTC.trialSeed = { build };
  if (typeof module === 'object') module.exports = LTC;
})(typeof window === 'undefined' ? globalThis : window);
