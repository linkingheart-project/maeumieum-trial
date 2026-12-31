/* 체험 사이트의 저장: 서버가 없다. 자료와 올린 파일은 이 브라우저에만 두고, 알림톡과 문자는 보내지 않는다 */
(function (root) {
  const LTC = root.LTC, NO = '체험 사이트에서는 알림톡과 문자를 보내지 않습니다.'; let db = null;
  const open = () => db || (db = new Promise((ok, no) => { const q = root.indexedDB.open('mie-trial-files', 1); q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onsuccess = () => ok(q.result); q.onerror = () => { db = null; no(q.error); }; }));
  const tx = async (mode, job) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction('f', mode), r = job(t.objectStore('f')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); };
  const yes = () => Promise.resolve(true), no = () => Promise.reject(Error(NO));
  LTC.cloud = {
    memo: (p) => (p && p.action === 'status' ? Promise.resolve({ ready: true }) : root.LTC_TRIAL.memo(p)), delivery: no, weekly: (p) => (p && p.action === 'status' ? Promise.resolve({ ready: false }) : Promise.reject(Error('체험 사이트는 상태변화 기록지 시스템과 잇지 않습니다.'))),
    files: { on: !!root.indexedDB && !root.LTC_PRACTICE_ON, async put(path, blob) { try { await tx('readwrite', (o) => o.put(blob, path)); return { ok: true }; } catch (e) { return { fail: true }; } }, async get(path) { try { return (await tx('readonly', (o) => o.get(path))) || null; } catch (e) { return null; } }, async remove(path) { try { await tx('readwrite', (o) => o.delete(path)); return true; } catch (e) { return false; } } },
    weeklyStore: { on: false }, signIn: () => Promise.resolve('체험 사이트에는 로그인이 없습니다.'), signUp: () => Promise.resolve('체험 사이트에는 로그인이 없습니다.'), signOut: yes, saveNow: yes, useServer: yes, useLocal: yes, syncNow: yes, restoreBackup: yes, dropBackup: yes, backup: null, onChange() {},
    get state() { return { on: true, email: '체험용', at: '', dirty: false, pending: false, expired: false, error: '', full: false, busy: false }; },
  };
})(window);
