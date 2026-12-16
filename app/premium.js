"use strict";
/* CentPips Premium (part 1): shared helpers, premium dialogs, effects, notification centre.
   Loaded after extras.js and before app.js. Uses app globals lazily (at call time). */
window.CPP = window.CPP || {};
(function () {
  const P = window.CPP, q = (id) => document.getElementById(id);
  const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const N0 = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  Object.assign(P, { q, E, N0, pad, iso, today: () => iso(new Date()) });
  P.ext = () => (db.ext || (db.ext = CPX.ext0()));
  P.isAndroid = () => !!(window.AndroidNative);
  P.isDesktop = () => !!window.cpHost;
  P.rm = () => { const c = document.documentElement.classList; return c.contains("rm") || (!c.contains("fa") && !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)); };
  P.ago = (t) => { const s = Math.max(1, Math.round((Date.now() - t) / 1000)); if (s < 60) return "just now"; if (s < 3600) return Math.round(s / 60) + " min ago"; if (s < 86400) return Math.round(s / 3600) + " h ago"; return new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" }); };

  /* ---------------- extended persisted extras (db.ext) ---------------- */
  const REM_DEFAULTS = () => [
    { id: "journal", type: "journal", label: "Daily journal", text: "Time to log your trading day.", time: "21:00", days: [0, 1, 2, 3, 4, 5, 6], on: true, sound: "default" },
    { id: "prep", type: "prep", label: "Trading preparation", text: "Review your plan and key levels before you trade.", time: "07:30", days: [1, 2, 3, 4, 5], on: false, sound: "default" },
    { id: "pre", type: "pre", label: "Pre-session checklist", text: "Run through your pre-session checklist.", time: "08:00", days: [1, 2, 3, 4, 5], on: false, sound: "default" },
    { id: "challenge", type: "challenge", label: "Daily challenges", text: "Your daily challenges are waiting.", time: "18:00", days: [0, 1, 2, 3, 4, 5, 6], on: true, sound: "soft" },
    { id: "eod", type: "eod", label: "End-of-day review", text: "Write your end-of-day review.", time: "21:30", days: [0, 1, 2, 3, 4, 5, 6], on: false, sound: "default" },
    { id: "weekly", type: "weekly", label: "Weekly performance review", text: "Review your week in the Performance Lab.", time: "18:00", days: [0], on: true, sound: "chime" },
    { id: "backup", type: "backup", label: "Backup reminder", text: "Export a backup of your data.", time: "20:00", days: [0], on: false, sound: "default" },
  ];
  const NTP = () => ({ reminders: true, challenges: true, achievements: true, journal: true, reports: true, security: true, backup: true });
  const SND = () => ({ fx: true, fxStyle: "chime", hap: true, nvib: true });
  const hhmm = (s, d) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(String(s)) ? String(s) : d);
  const cleanDays = (a) => { const o = Array.isArray(a) ? [...new Set(a.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n <= 6))].sort() : []; return o; };
  const ext0 = CPX.ext0, ce = CPX.cleanExt;
  CPX.ext0 = () => Object.assign(ext0(), {
    dc: { done: {}, xp: 0, bonus: {} }, rem: { quiet: { on: false, from: "22:00", to: "07:00" }, snooze: 10, list: REM_DEFAULTS() },
    nt: [], ntp: NTP(), snd: SND(), fl: { on: false }, ui: { accent: "", rm: "auto" }, sb: [],
  });
  CPX.cleanExt = (e) => {
    const o = ce(e), s = e && typeof e === "object" ? e : {}, d0 = CPX.ext0();
    // playbook: richer strategy cards
    o.playbook = (Array.isArray(s.playbook) ? s.playbook : []).slice(0, 40).map((p) => ({
      id: String(p.id || Math.random().toString(36).slice(2, 8)).replace(/[^\w-]/g, "").slice(0, 12) || "x",
      name: String(p.name || "").trim().slice(0, 30), rules: String(p.rules || "").slice(0, 500),
      desc: String(p.desc || "").slice(0, 400), entry: String(p.entry || "").slice(0, 500), exit: String(p.exit || "").slice(0, 500),
      risk: String(p.risk || "").slice(0, 500), cat: String(p.cat || "").slice(0, 24), notes: String(p.notes || "").slice(0, 800),
      img: typeof p.img === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.img) && p.img.length < 160000 ? p.img : "",
    })).filter((p) => p.name);
    // daily challenges
    const dc = s.dc && typeof s.dc === "object" ? s.dc : {}, done = {};
    if (dc.done && typeof dc.done === "object") Object.keys(dc.done).sort().slice(-400).forEach((k) => { if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(dc.done[k])) done[k] = [...new Set(dc.done[k].map((x) => String(x).replace(/[^\w]/g, "").slice(0, 8)))].slice(0, 12); });
    const bonus = {}; if (dc.bonus && typeof dc.bonus === "object") Object.keys(dc.bonus).slice(-400).forEach((k) => { if (/^\d{4}-\d{2}-\d{2}$/.test(k)) bonus[k] = 1; });
    o.dc = { done, bonus, xp: Math.max(0, Math.min(1e7, Math.round(N0(dc.xp)))) };
    // reminders
    const r = s.rem && typeof s.rem === "object" ? s.rem : {}, q0 = r.quiet && typeof r.quiet === "object" ? r.quiet : {};
    const base = REM_DEFAULTS(), list = Array.isArray(r.list) ? r.list.slice(0, 30) : base;
    const types = ["journal", "prep", "pre", "challenge", "eod", "weekly", "backup", "custom"], sounds = ["default", "chime", "soft", "silent"];
    o.rem = { quiet: { on: !!q0.on, from: hhmm(q0.from, "22:00"), to: hhmm(q0.to, "07:00") }, snooze: [5, 10, 15, 30].includes(Number(r.snooze)) ? Number(r.snooze) : 10,
      list: list.map((x) => ({ id: String(x.id || Math.random().toString(36).slice(2, 8)).replace(/[^\w-]/g, "").slice(0, 12) || "x", type: types.includes(x.type) ? x.type : "custom",
        label: String(x.label || "Reminder").slice(0, 40), text: String(x.text || "").slice(0, 120), time: hhmm(x.time, "21:00"), days: cleanDays(x.days), on: !!x.on, sound: sounds.includes(x.sound) ? x.sound : "default" })) };
    if (!o.rem.list.length) o.rem.list = base;
    // notifications
    o.nt = (Array.isArray(s.nt) ? s.nt : []).slice(0, 100).map((n) => ({ id: String(n.id || "").slice(0, 20), t: N0(n.t) || Date.now(), type: ["reminders", "challenges", "achievements", "journal", "reports", "security", "backup"].includes(n.type) ? n.type : "reminders", title: String(n.title || "").slice(0, 80), body: String(n.body || "").slice(0, 200), read: !!n.read, act: String(n.act || "").replace(/[^\w-]/g, "").slice(0, 16) }));
    o.ntp = Object.assign(NTP(), Object.fromEntries(Object.keys(NTP()).map((k) => [k, !(s.ntp && s.ntp[k] === false)])));
    const sd = s.snd && typeof s.snd === "object" ? s.snd : {};
    o.snd = { fx: sd.fx !== false, fxStyle: ["chime", "bell", "pop"].includes(sd.fxStyle) ? sd.fxStyle : "chime", hap: sd.hap !== false, nvib: sd.nvib !== false };
    o.fl = { on: !!(s.fl && s.fl.on) };
    const ui = s.ui && typeof s.ui === "object" ? s.ui : {};
    o.ui = { accent: /^#[0-9a-f]{6}$/i.test(ui.accent || "") ? ui.accent : "", rm: ["auto", "on", "off"].includes(ui.rm) ? ui.rm : "auto" };
    o.sb = (Array.isArray(s.sb) ? s.sb : []).slice(0, 60).map((x) => String(x).slice(0, 30));
    void d0; return o;
  };

  /* ---------------- sound effects + haptics + confetti ---------------- */
  let actx = null;
  const tone = (f, t0, dur, type, vol) => {
    if (!actx) return; const o = actx.createOscillator(), g = actx.createGain(); o.type = type || "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, actx.currentTime + t0); g.gain.exponentialRampToValueAtTime(vol || 0.15, actx.currentTime + t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t0 + dur);
    o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + t0); o.stop(actx.currentTime + t0 + dur + 0.05);
  };
  P.sfx = (kind, force) => {
    try {
      const s = P.ext().snd; if (!force && !s.fx) return;
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume();
      const st = s.fxStyle, seq = { success: [[660, 0], [880, 0.11]], achievement: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.32]], reminder: [[784, 0], [988, 0.14]], tap: [[520, 0]] }[kind] || [[660, 0]];
      seq.forEach(([f, t]) => (st === "bell" ? (tone(f, t, 0.9, "sine", 0.12), tone(f * 2.76, t, 0.35, "sine", 0.03)) : st === "pop" ? tone(f * 0.8, t, 0.09, "triangle", 0.14) : tone(f, t, 0.35, "sine", 0.13)));
    } catch (e) { /* audio not available */ }
  };
  P.haptic = (ms) => { try { if (P.ext().snd.hap && navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) { /* ignore */ } };
  P.confetti = () => {
    if (P.rm()) return; const c = document.createElement("canvas"); c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2000"; document.body.appendChild(c);
    const W = (c.width = innerWidth), H = (c.height = innerHeight), g = c.getContext("2d"), cols = ["#2f8cff", "#2fd39a", "#d4a937", "#e5ebf5", "#8b5cf6"];
    const ps = Array.from({ length: 90 }, () => ({ x: W / 2 + (Math.random() - 0.5) * 120, y: H * 0.35, vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 9 - 3, s: 4 + Math.random() * 5, c: cols[(Math.random() * cols.length) | 0], r: Math.random() * 6 }));
    const t0 = performance.now(); (function f(t) { const k = (t - t0) / 1600; g.clearRect(0, 0, W, H); ps.forEach((p) => { p.vy += 0.3; p.x += p.vx; p.y += p.vy; p.r += 0.2; g.globalAlpha = Math.max(0, 1 - k); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); g.restore(); }); if (k < 1) requestAnimationFrame(f); else c.remove(); })(t0);
  };

  /* ---------------- premium dialogs (replace alert / confirm) ---------------- */
  const TONES = { info: ["ℹ️", "var(--accent2)"], success: ["✅", "var(--green)"], error: ["⛔", "var(--red)"], warning: ["⚠️", "var(--amber)"], danger: ["🗑️", "var(--red)"], trophy: ["🏆", "var(--amber)"], lock: ["🔒", "var(--accent2)"], backup: ["💾", "var(--green)"], bell: ["🔔", "var(--accent2)"] };
  let dlgOpen = Promise.resolve();
  P.dialog = (o) => { // returns Promise<string|null> resolving to the clicked action key
    const run = () => new Promise((res) => {
      const d = q("uiDlg"); if (!d) return res(null);
      const [ic, col] = TONES[o.tone || "info"] || TONES.info;
      q("uiIcon").textContent = o.icon || ic; q("uiIcon").style.setProperty("--tone", col);
      q("uiTitle").textContent = o.title || ""; q("uiBody").textContent = o.body || "";
      const acts = o.actions || [{ k: "ok", label: "OK", primary: true }];
      q("uiActs").innerHTML = acts.map((a) => `<button data-k="${E(a.k)}" class="${a.primary ? "primary" : a.danger ? "danger" : ""}">${E(a.label)}</button>`).join("");
      let done = false; const fin = (k) => { if (done) return; done = true; d.classList.remove("in"); setTimeout(() => { d.close(); res(k); }, P.rm() ? 0 : 120); };
      q("uiActs").onclick = (e) => { const b = e.target.closest("button[data-k]"); if (b) fin(b.dataset.k); };
      d.oncancel = (e) => { e.preventDefault(); fin(o.cancelKey === undefined ? (acts.length > 1 ? "cancel" : acts[0].k) : o.cancelKey); };
      d.showModal(); requestAnimationFrame(() => d.classList.add("in")); const pb = q("uiActs").querySelector(".primary,.danger") || q("uiActs").querySelector("button"); if (pb) pb.focus();
    });
    dlgOpen = dlgOpen.then(run, run); return dlgOpen;
  };
  P.alert = (msg, tone, title) => P.dialog({ tone: tone || (/fail|could not|error|invalid|not correct|wrong/i.test(msg) ? "error" : "info"), title: title || (/fail|could not|error|invalid|not correct|wrong/i.test(msg) ? "Something went wrong" : "Notice"), body: String(msg) });
  P.confirm = async (body, o) => (await P.dialog(Object.assign({ tone: "warning", title: "Are you sure?", body, cancelKey: "cancel", actions: [{ k: "cancel", label: o && o.cancel || "Cancel" }, { k: "ok", label: o && o.ok || "Continue", primary: !(o && o.danger), danger: !!(o && o.danger) }] }, o && { tone: o.tone || (o.danger ? "danger" : "warning"), title: o.title || "Are you sure?" }))) === "ok";
  window.alert = (m) => { P.alert(m); };
  window.uiConfirm = (m, o) => P.confirm(m, o);

  /* ---------------- notification centre ---------------- */
  const NT_ICON = { reminders: "⏰", challenges: "🎯", achievements: "🏆", journal: "📝", reports: "📊", security: "🔒", backup: "💾" };
  const NT_NAME = { reminders: "Reminders", challenges: "Challenges", achievements: "Achievements", journal: "Journal", reports: "Weekly reports", security: "Security", backup: "Backups" };
  P.NT_ICON = NT_ICON; P.NT_NAME = NT_NAME;
  P.nt = {
    add(type, title, body, act) { const x = P.ext(); if (x.ntp[type] === false) return; x.nt.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: Date.now(), type, title: String(title).slice(0, 80), body: String(body || "").slice(0, 200), read: false, act: act || "" }); x.nt = x.nt.slice(0, 100); persist(); P.bell(); },
    unread() { return (db && db.ext ? db.ext.nt : []).filter((n) => !n.read).length; },
  };
  P.bell = () => { const b = q("bellN"); if (!b) return; const n = P.nt.unread(); b.textContent = n > 9 ? "9+" : String(n); b.style.display = n ? "" : "none"; };
  P.openNotifs = () => { P.drawNotifs(); q("ntDlg").showModal(); };
  P.drawNotifs = () => {
    const x = P.ext(), list = x.nt, pr = q("ntPrefs").hidden === false;
    q("ntList").hidden = pr; q("ntPrefs").hidden = !pr;
    q("ntList").innerHTML = list.length ? list.map((n) => `<div class="nt ${n.read ? "" : "unread"}" data-id="${E(n.id)}"><span class="nt-i">${NT_ICON[n.type] || "🔔"}</span><div class="nt-b"><b>${E(n.title)}</b><div>${E(n.body)}</div><small>${E(NT_NAME[n.type] || "")} · ${E(P.ago(n.t))}</small></div><div class="nt-a">${n.act ? `<button data-a="open" data-id="${E(n.id)}">Open</button>` : ""}${n.read ? "" : `<button data-a="read" data-id="${E(n.id)}" class="ghost">Read</button>`}<button data-a="del" data-id="${E(n.id)}" class="ghost" title="Clear">✕</button></div></div>`).join("") : `<div class="empty"><div style="font-size:34px">🔔</div><b>You're all caught up</b><div class="hint">Reminders, challenge updates and achievements will appear here.</div></div>`;
    q("ntPrefs").innerHTML = Object.keys(NT_NAME).map((k) => `<label class="swrow"><span>${NT_ICON[k]} ${NT_NAME[k]}</span><input type="checkbox" data-p="${k}" ${x.ntp[k] === false ? "" : "checked"}></label>`).join("");
    q("ntPrefBtn").textContent = pr ? "Back" : "Preferences";
  };
  P.mountCore = () => {
    const host = document.createElement("div");
    host.innerHTML = `<dialog id="uiDlg" class="uidlg"><div id="uiIcon" class="ui-ic"></div><h3 id="uiTitle"></h3><p id="uiBody"></p><div class="ui-acts" id="uiActs"></div></dialog>
      <dialog id="ntDlg" class="ntdlg"><div class="card-h"><h3>Notifications</h3><div class="actions" style="margin:0"><button id="ntAll" class="ghost">Mark all read</button><button id="ntClear" class="ghost">Clear all</button><button id="ntPrefBtn" class="ghost">Preferences</button><button id="ntClose" class="icon ghost" aria-label="Close">✕</button></div></div><div id="ntList"></div><div id="ntPrefs" hidden></div></dialog>`;
    document.body.append(...host.children);
    const top = document.querySelector(".top-actions");
    if (top && !q("bellBtn")) { const b = document.createElement("button"); b.className = "icon ghost bell"; b.id = "bellBtn"; b.title = "Notifications"; b.setAttribute("aria-label", "Notifications"); b.innerHTML = '🔔<b id="bellN" style="display:none"></b>'; top.insertBefore(b, top.firstChild); b.onclick = () => { q("ntPrefs").hidden = true; P.openNotifs(); }; }
    q("ntClose").onclick = () => q("ntDlg").close();
    q("ntAll").onclick = () => { P.ext().nt.forEach((n) => (n.read = true)); persist(); P.drawNotifs(); P.bell(); };
    q("ntClear").onclick = async () => { if (!P.ext().nt.length) return; if (await P.confirm("Remove every notification from the list?", { ok: "Clear all", danger: true, title: "Clear notifications" })) { P.ext().nt = []; persist(); P.drawNotifs(); P.bell(); } };
    q("ntPrefBtn").onclick = () => { q("ntPrefs").hidden = !q("ntPrefs").hidden; P.drawNotifs(); q("ntPrefBtn").textContent = q("ntPrefs").hidden ? "Preferences" : "Back"; };
    q("ntPrefs").addEventListener("change", (e) => { const k = e.target.dataset.p; if (k) { P.ext().ntp[k] = e.target.checked; persist(); } });
    q("ntList").addEventListener("click", (e) => { const b = e.target.closest("button[data-a]"); if (!b) return; const x = P.ext(), n = x.nt.find((m) => m.id === b.dataset.id); if (!n) return; const a = b.dataset.a;
      if (a === "read") n.read = true; else if (a === "del") x.nt = x.nt.filter((m) => m !== n); else if (a === "open") { n.read = true; q("ntDlg").close(); if (n.act === "journal") openDay(Math.min(N(), Math.max(1, todayIdx()))); else goto(n.act); }
      persist(); P.drawNotifs(); P.bell(); });
    q("ntDlg").addEventListener("click", (e) => { if (e.target === q("ntDlg")) q("ntDlg").close(); });
    document.addEventListener("click", (e) => { if (e.target.closest("button")) P.haptic(8); }, true);
    P.bell();
  };
  P.applyUi = () => { const u = P.ext().ui, r = document.documentElement; r.classList.toggle("rm", u.rm === "on"); r.classList.toggle("fa", u.rm === "off");
    if (u.accent) { r.style.setProperty("--accent", u.accent); r.style.setProperty("--accent2", u.accent); } else { r.style.removeProperty("--accent"); r.style.removeProperty("--accent2"); } };
})();

"use strict";
/* CentPips Premium (part 2): Daily Micro Challenges, XP, streaks, achievements, dashboard widgets */
(function () {
  const P = window.CPP, q = P.q, E = P.E;
  const CAT = { discipline: ["🧭", "Discipline"], journal: ["📝", "Journal"], learning: ["📚", "Learning"], consistency: ["🔁", "Consistency"], risk: ["🛡️", "Risk management"] };
  const XPD = { Easy: 10, Medium: 20, Hard: 35 };
  const C = [
    { id: "d1", cat: "discipline", t: "Follow your trading plan", d: "Only take setups your plan allows. Tick this at the end of the day if you did.", lv: "Medium", min: 5 },
    { id: "d2", cat: "discipline", t: "Complete your checklist", d: "Tick every rule on today's discipline checklist in the Journal.", lv: "Easy", min: 2, auto: "rules" },
    { id: "d3", cat: "discipline", t: "Pause before every entry", d: "Take a breath and re-read your rules before each entry today.", lv: "Medium", min: 3 },
    { id: "d4", cat: "discipline", t: "Respect your risk limits", d: "Stay inside the daily loss limit and risk per trade you set in advance.", lv: "Hard", min: 5 },
    { id: "d5", cat: "discipline", t: "Review your discipline", d: "Think back over the day: where did you follow, and where did you break, your rules?", lv: "Easy", min: 4 },
    { id: "j1", cat: "journal", t: "Complete today's journal", d: "Save today's entry in the Journal (result, mood, checklist).", lv: "Easy", min: 5, auto: "journal" },
    { id: "j2", cat: "journal", t: "Record every executed trade", d: "Make sure every trade you took today is in the Journal or imported.", lv: "Medium", min: 5 },
    { id: "j3", cat: "journal", t: "Add a chart screenshot", d: "Attach at least one screenshot to today's journal entry.", lv: "Easy", min: 2, auto: "shot" },
    { id: "j4", cat: "journal", t: "Write today's biggest lesson", d: "Fill in the 'Lesson learned' field in today's journal (10+ characters).", lv: "Medium", min: 3, auto: "lesson" },
    { id: "j5", cat: "journal", t: "Review your previous entry", d: "Re-read your last journal entry before today's session.", lv: "Easy", min: 3 },
    { id: "l1", cat: "learning", t: "Study one trading concept", d: "Pick one concept (structure, risk, psychology) and study it for a few minutes.", lv: "Medium", min: 10 },
    { id: "l2", cat: "learning", t: "Review one past mistake", d: "Open a past trade you handled badly and write what you would do differently.", lv: "Medium", min: 8 },
    { id: "l3", cat: "learning", t: "Read your Playbook", d: "Open the Playbook and read through your strategy rules.", lv: "Easy", min: 3, auto: "playbook" },
    { id: "l4", cat: "learning", t: "Improve one strategy rule", d: "Tighten or clarify one rule in a strategy, based on real results.", lv: "Hard", min: 10 },
    { id: "l5", cat: "learning", t: "Write a learning note", d: "Write one thing you learned this week in your own words.", lv: "Easy", min: 4 },
    { id: "c1", cat: "consistency", t: "Keep your journal streak", d: "Log today so your journal streak stays alive.", lv: "Easy", min: 5, auto: "journal" },
    { id: "c2", cat: "consistency", t: "Complete your daily review", d: "Fill in the 'End-of-day review' field in today's journal (10+ characters).", lv: "Medium", min: 4, auto: "review" },
    { id: "c3", cat: "consistency", t: "Do your weekly review", d: "Look back over the week in the Performance Lab and note one thing to repeat and one to stop.", lv: "Hard", min: 15 },
    { id: "c4", cat: "consistency", t: "Tag your trades", d: "Give every trade today a strategy tag so your results stay meaningful.", lv: "Medium", min: 4, auto: "strat" },
    { id: "c5", cat: "consistency", t: "Tidy your trade history", d: "Open the Trades page and fix any wrong or missing details.", lv: "Easy", min: 5 },
    { id: "r1", cat: "risk", t: "Review your risk rules", d: "Re-read your predefined risk rules before you trade.", lv: "Easy", min: 2 },
    { id: "r2", cat: "risk", t: "Check your position size", d: "Use the Risk Lab to check the lot size for a planned trade.", lv: "Medium", min: 3, auto: "risklab" },
    { id: "r3", cat: "risk", t: "Review past risk mistakes", d: "Look at trades tagged Moved SL / Revenge / Overtrading and note the pattern.", lv: "Medium", min: 8 },
    { id: "r4", cat: "risk", t: "Did your trades follow the plan?", d: "Go through today's trades and mark honestly whether each one fit your plan.", lv: "Medium", min: 5 },
    { id: "r5", cat: "risk", t: "Check your maximum loss", d: "Confirm the most you can lose today and that it fits your daily limit.", lv: "Easy", min: 2 },
  ];
  P.CHALLENGES = C;
  const byId = (id) => C.find((c) => c.id === id);
  const dnum = (date) => Math.floor(Date.parse(date + "T00:00:00Z") / 864e5);
  const todayRec = () => { const t = todayIdx(); return t >= 1 && t <= N() ? db.records[t] || null : null; };
  P.visit = (k) => { try { localStorage.setItem("cp_visit_" + k, P.today()); } catch (e) { /* ignore */ } };
  const visited = (k) => { try { return localStorage.getItem("cp_visit_" + k) === P.today(); } catch (e) { return false; } };
  const autoDone = (a, rec) => {
    if (a === "playbook") return visited("playbook"); if (a === "risklab") return visited("risklab");
    if (!rec) return false;
    if (a === "journal") return true; if (a === "rules") return rec.rulesTotal > 0 && rec.rules.length === rec.rulesTotal;
    if (a === "shot") return rec.shotCount > 0; if (a === "lesson") return (rec.lesson || "").trim().length >= 10; if (a === "review") return (rec.review || "").trim().length >= 10;
    if (a === "strat") return rec.trades.length > 0 && rec.trades.every((t) => t.strat);
    return false;
  };
  const dc = () => P.ext().dc;
  P.dc = {
    pick: (date) => Object.keys(CAT).map((cat) => { const L = C.filter((c) => c.cat === cat); return L[dnum(date) % L.length]; }),
    doneOn: (date) => dc().done[date] || [],
    streak() { const x = dc().done; let d = new Date(); if (!(x[P.iso(d)] || []).length) d.setDate(d.getDate() - 1); let n = 0; while ((x[P.iso(d)] || []).length) { n++; d.setDate(d.getDate() - 1); } return n; },
    best() { const ks = Object.keys(dc().done).filter((k) => dc().done[k].length).sort(); let b = 0, run = 0, prev = null; ks.forEach((k) => { run = prev !== null && dnum(k) === prev + 1 ? run + 1 : 1; prev = dnum(k); if (run > b) b = run; }); return b; },
    total: () => Object.values(dc().done).reduce((a, v) => a + v.length, 0),
    countCat: (cat) => Object.values(dc().done).reduce((a, v) => a + v.filter((id) => (byId(id) || {}).cat === cat).length, 0),
    complete(id, auto) {
      const date = P.today(), x = dc(), c = byId(id); if (!c || !P.dc.pick(date).some((k) => k.id === id)) return false;
      const arr = x.done[date] || (x.done[date] = []); if (arr.includes(id)) return false;
      const lv0 = P.lvl(); arr.push(id); x.xp += XPD[c.lv];
      P.sfx("success"); P.haptic(20); if (typeof toast === "function") toast(`${auto ? "Auto-detected: " : ""}${c.t} · +${XPD[c.lv]} XP`);
      P.nt.add("challenges", "Challenge complete", `${c.t} (+${XPD[c.lv]} XP)`, "goals");
      const all = P.dc.pick(date).every((k) => arr.includes(k.id));
      if (all && !x.bonus[date]) { x.bonus[date] = 1; x.xp += 25; P.confetti(); P.sfx("achievement"); P.nt.add("challenges", "Daily five complete", "All five challenges done today (+25 XP bonus).", "goals"); P.dialog({ tone: "trophy", title: "Daily five complete!", body: "You finished all five of today's challenges and earned a +25 XP bonus. Discipline, preparation and review are what build consistency.", actions: [{ k: "ok", label: "Nice", primary: true }] }); }
      persist(); P.badgeCheck(); const lv1 = P.lvl(); if (lv1 > lv0) { P.confetti(); P.nt.add("achievements", "Level up", `You reached level ${lv1} · ${P.levelName(lv1)}.`, "goals"); }
      if (typeof view !== "undefined" && (view === "goals" || view === "dashboard")) renderAll(); P.syncNative && P.syncNative(); return true;
    },
  };
  const LV = ["Rookie", "Apprentice", "Observer", "Planner", "Disciplined", "Consistent", "Analyst", "Strategist", "Pro", "Master", "Legend"];
  P.levelName = (l) => LV[Math.min(LV.length - 1, l - 1)];
  CPX.levelName = P.levelName;
  P.lvl = () => { try { CPX.render.goals_base(); } catch (e) { /* ignore */ } return Math.floor(Math.sqrt((CPX.lastXp || 0) / 40)) + 1; };
  P.scan = () => {
    if (!db || !db.ext) return; const date = P.today(), rec = todayRec(), done = P.dc.doneOn(date).slice();
    P.dc.pick(date).forEach((c) => { if (c.auto && !done.includes(c.id) && autoDone(c.auto, rec)) P.dc.complete(c.id, true); });
    P.badgeCheck();
  };
  CPX.extraBadges = () => [
    ["🎯", "Challenge starter", "Complete your first daily challenge", P.dc.total(), 1], ["🖐️", "Daily five", "Complete all five challenges in one day", Object.keys(dc().bonus).length, 1],
    ["⚡", "Challenge streak ×7", "Complete a challenge 7 days in a row", P.dc.best(), 7], ["🧭", "Disciplined mind", "Complete 10 discipline challenges", P.dc.countCat("discipline"), 10],
    ["📝", "Reflective", "Complete 10 journal challenges", P.dc.countCat("journal"), 10], ["📚", "Student of the market", "Complete 10 learning challenges", P.dc.countCat("learning"), 10],
    ["🔁", "Habit builder", "Complete 10 consistency challenges", P.dc.countCat("consistency"), 10], ["🛡️", "Risk aware", "Complete 10 risk challenges", P.dc.countCat("risk"), 10],
    ["🏔️", "Challenge master", "Complete 100 challenges", P.dc.total(), 100],
  ];
  let badgeBusy = false;
  P.badgeCheck = () => {
    if (badgeBusy || !CPX.lastBadges) return; badgeBusy = true;
    try { CPX.render.goals_base(); const x = P.ext(), seen = new Set(x.sb), fresh = (CPX.lastBadges || []).filter((b) => b[3] >= b[4] && !seen.has(b[1]));
      if (fresh.length) { const first = !x.sb.length && !x.nt.length; fresh.forEach((b) => x.sb.push(b[1])); x.sb = x.sb.slice(-60); persist();
        if (!first || fresh.length <= 2) { fresh.slice(0, 3).forEach((b) => P.nt.add("achievements", "Achievement unlocked", `${b[0]} ${b[1]}: ${b[2]}`, "goals")); const b = fresh[0]; P.confetti(); P.sfx("achievement"); P.dialog({ tone: "trophy", icon: b[0], title: "Achievement unlocked", body: `${b[1]}: ${b[2]}`, actions: [{ k: "ok", label: "Awesome", primary: true }] }); } } }
    finally { badgeBusy = false; }
  };

  /* ---------------- Goals page hub: Today | Level & achievements ---------------- */
  P.gtab = "dc";
  P.showGtab = (t) => { P.gtab = t; document.querySelectorAll("#v-goals .gtab").forEach((b) => b.classList.toggle("on", b.dataset.t === t)); ["dc", "pb", "lvl", "ex"].forEach((k) => { const p = q("p-" + k); if (p) p.hidden = k !== t; }); if (t === "dc") P.drawDc(); else if (t === "pb") P.rPlaybook(); else if (t === "ex") P.drawExness(); };
  P.drawDc = () => {
    const date = P.today(), picks = P.dc.pick(date), done = P.dc.doneOn(date), n = done.filter((id) => picks.some((k) => k.id === id)).length, s = P.dc.streak();
    const lv = P.lvl(), xp = CPX.lastXp || 0, base = 40 * (lv - 1) ** 2, nxt = 40 * lv ** 2;
    const xpToday = done.reduce((a, id) => a + (XPD[(byId(id) || {}).lv] || 0), 0) + (dc().bonus[date] ? 25 : 0);
    const ring = (pc, txt, sub) => `<div class="ringw"><svg viewBox="0 0 80 80" width="84" height="84"><circle cx="40" cy="40" r="34" class="rg-bg"/><circle cx="40" cy="40" r="34" class="rg-fg" stroke-dasharray="${(2 * Math.PI * 34).toFixed(1)}" stroke-dashoffset="${((1 - pc) * 2 * Math.PI * 34).toFixed(1)}" transform="rotate(-90 40 40)"/></svg><div class="rg-t"><b>${txt}</b><small>${sub}</small></div></div>`;
    // week milestone
    const mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7)); let wk = 0; for (let i = 0; i < 7; i++) { const d = new Date(mon); d.setDate(mon.getDate() + i); if ((dc().done[P.iso(d)] || []).length >= 3) wk++; }
    q("dcTop").innerHTML = `<div class="dc-sum">${ring(n / 5, n + "/5", "today")}<div><div class="eyebrow">Level ${lv} · ${E(P.levelName(lv))}</div><div class="meter" style="margin:6px 0"><div style="width:${Math.min(100, ((xp - base) / (nxt - base)) * 100)}%"></div></div><div class="hint">${xp} XP · ${Math.max(0, nxt - xp)} to level ${lv + 1} · +${xpToday} XP earned today</div></div>
      <div class="dc-chips"><div class="sumrow" style="margin:0"><div><b>🔥 ${s}</b><small>day streak</small></div><div><b>${wk}/5</b><small>weekly milestone<br>(days with 3+ done)</small></div><div><b>${P.dc.total()}</b><small>challenges done</small></div></div></div></div>`;
    q("dcCards").innerHTML = picks.map((c) => { const ok = done.includes(c.id), [ic, nm] = CAT[c.cat];
      return `<div class="dcc ${ok ? "ok" : ""}"><div class="dcc-i">${ok ? "✅" : ic}</div><div class="dcc-b"><div class="dcc-h"><b>${E(c.t)}</b><span class="chip">+${XPD[c.lv]} XP</span></div><div class="hint">${E(c.d)}</div><div class="dcc-m"><span class="chip">${nm}</span><span class="chip lv-${c.lv}">${c.lv}</span><span class="chip">~${c.min} min</span>${c.auto ? '<span class="chip">auto-detected</span>' : ""}</div></div>
        <div class="dcc-a">${ok ? '<span class="hint">Completed today</span>' : `<button class="primary" data-dc="${c.id}">Mark complete</button>`}</div></div>`; }).join("");
    const hist = []; for (let i = 0; i < 14; i++) { const d = new Date(); d.setDate(d.getDate() - i); const k = P.iso(d), ids = dc().done[k] || []; hist.push(`<div class="hd" title="${k}: ${ids.length} done"><i class="lvl${Math.min(5, ids.length)}"></i><small>${d.toLocaleDateString(undefined, { weekday: "narrow" })}</small></div>`); }
    q("dcHist").innerHTML = hist.reverse().join("");
  };
  P.mountGoals = () => {
    const v = q("v-goals"); if (!v || q("p-dc")) return;
    const lvl = document.createElement("div"); lvl.id = "p-lvl"; lvl.hidden = true; while (v.firstChild) lvl.appendChild(v.firstChild);
    const bar = document.createElement("div"); bar.className = "tabbar"; bar.innerHTML = '<button class="tabbtn gtab on" data-t="dc">Daily challenges</button><button class="tabbtn gtab" data-t="pb">Playbook</button><button class="tabbtn gtab" data-t="lvl">Level, goal &amp; achievements</button><button class="tabbtn gtab" data-t="ex">Exness live tracking</button>';
    const dcp = document.createElement("div"); dcp.id = "p-dc";
    dcp.innerHTML = `<div class="card" id="dcTop"></div><div class="hint" style="margin:10px 4px">Challenges reward <b>discipline, learning, preparation and journaling</b>. XP is never given for trading more, risking more or making more profit.</div><div id="dcCards" class="dcgrid"></div>
      <div class="card" style="margin-top:16px"><div class="card-h"><h3>Last 14 days</h3><span class="hint">Darker = more challenges completed</span></div><div class="dchist" id="dcHist"></div></div>`;
    const pb = document.createElement("div"); pb.id = "p-pb"; pb.hidden = true; const ex = document.createElement("div"); ex.id = "p-ex"; ex.hidden = true;
    v.append(bar, dcp, pb, lvl, ex);
    bar.addEventListener("click", (e) => { const b = e.target.closest(".gtab"); if (b) P.showGtab(b.dataset.t); });
    dcp.addEventListener("click", (e) => { const b = e.target.closest("[data-dc]"); if (b) { P.dc.complete(b.dataset.dc, false); P.drawDc(); } });
  };
  const g0 = CPX.render.goals;
  CPX.render.goals_base = g0;
  CPX.render.goals = () => { g0(); P.scan(); P.showGtab(P.gtab); };

  /* ---------------- dashboard command-centre widgets ---------------- */
  const wkRange = () => { const t = new Date(); t.setHours(0, 0, 0, 0); const a = new Date(t); a.setDate(t.getDate() - 6); return [P.iso(a), P.iso(t)]; };
  const recsIn = (a, b) => Object.keys(db.records).map(Number).map((d) => ({ d, r: db.records[d], date: db.records[d].date || dayDate(d) })).filter((x) => x.date >= a && x.date <= b);
  const sumRecs = (arr) => { let net = 0, trades = 0, up = 0; arr.forEach((x) => { const n = netOf(x.r); net += n; trades += x.r.trades.length || x.r.tradeCount || 0; if (n > 0) up++; }); return { net: +net.toFixed(2), trades, up, days: arr.length }; };
  P.discipline = () => {
    const S = db.settings, parts = [], today = P.today(); let el = 0, logged = 0, rs = 0, rn = 0, lim = 0, chs = 0;
    for (let i = 0; i < 7; i++) { const d = new Date(); d.setDate(d.getDate() - i); const k = P.iso(d), idx = dayIdxOf(k); if (idx < 1 || idx > N() || k > today) continue; el++;
      const r = db.records[idx]; if (r) { logged++; if (r.rulesTotal > 0) { rs += r.rules.length / r.rulesTotal; rn++; } if (!(S.dailyLossLimit > 0) || r.loss <= S.dailyLossLimit) lim++; } chs += Math.min(5, (dc().done[k] || []).length) / 5; }
    if (!el) return null; parts.push(["Journal days logged", logged / el, 0.4]); if (rn) parts.push(["Checklist followed", rs / rn, 0.3]); if (S.dailyLossLimit > 0 && logged) parts.push(["Loss limit respected", lim / logged, 0.2]); parts.push(["Daily challenges", chs / el, 0.1]);
    const w = parts.reduce((a, p) => a + p[2], 0), score = Math.round((parts.reduce((a, p) => a + p[1] * p[2], 0) / w) * 100); return { score, parts, el };
  };
  P.dash = () => {
    const box = q("dxw"); if (!box) return; P.scan();
    const S = db.settings, [wa, wb] = wkRange(), wk = sumRecs(recsIn(wa, wb)); const now = new Date(), ms = P.iso(new Date(now.getFullYear(), now.getMonth(), 1)), mo = sumRecs(recsIn(ms, P.today()));
    const ds = P.discipline(), picks = P.dc.pick(P.today()), done = P.dc.doneOn(P.today()), st = stats(), t = todayIdx(), rec = todayRec();
    const money2 = (v) => (PRIV ? "••••" : moneyS(v));
    const ring = (pc, txt) => `<div class="ringw sm"><svg viewBox="0 0 80 80" width="92" height="92"><circle cx="40" cy="40" r="34" class="rg-bg"/><circle cx="40" cy="40" r="34" class="rg-fg" stroke-dasharray="${(2 * Math.PI * 34).toFixed(1)}" stroke-dashoffset="${((1 - pc) * 2 * Math.PI * 34).toFixed(1)}" transform="rotate(-90 40 40)"/></svg><div class="rg-t"><b>${txt}</b></div></div>`;
    const acts = []; // recent activity
    Object.keys(db.records).map(Number).sort((a, b) => b - a).slice(0, 4).forEach((d) => { const r = db.records[d]; acts.push({ k: r.date || dayDate(d), i: "📝", t: `Day ${d} journal · ${money2(netOf(r))}${r.trades.length ? " · " + r.trades.length + " trade" + (r.trades.length > 1 ? "s" : "") : ""}` }); });
    Object.keys(dc().done).sort().reverse().slice(0, 3).forEach((k) => dc().done[k].slice(-2).forEach((id) => acts.push({ k, i: "🎯", t: "Challenge: " + ((byId(id) || {}).t || id) })));
    acts.sort((a, b) => (a.k < b.k ? 1 : -1));
    const nxt = (P.nextReminders ? P.nextReminders(3) : []);
    box.innerHTML = `
      <div class="hero card"><div><div class="eyebrow">${E(new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }))}</div><h2 style="margin:4px 0">Welcome back, ${E(S.name || "trader")}</h2><div class="hint">${E(S.challenge && S.challenge.locked ? "Challenge #" + (db.archive.length + 1) + " · Day " + Math.min(Math.max(t, 1), N()) + " of " + N() : "Trade. Record. Reflect. Improve.")} · Journal today: <b>${rec ? "saved" : "not saved yet"}</b></div></div>
        <div class="qa"><button class="primary" data-q="trade">＋ Add trade</button><button data-q="journal">📝 Journal entry</button><button data-q="challenge">🎯 Daily challenge</button><button data-q="analytics">📈 Analytics</button><button data-q="playbook">📖 Playbook</button></div></div>
      <div class="dxg">
        <div class="card"><div class="card-h"><h3>Discipline score</h3><span class="hint">last 7 days</span></div>${ds ? `<div class="dsrow">${ring(ds.score / 100, ds.score)}<ul class="dsl">${ds.parts.map((p) => `<li><span>${p[0]}</span><b>${Math.round(p[1] * 100)}%</b></li>`).join("")}</ul></div><div class="hint">From your own records: logging, checklist, loss limit and challenges. Not a profit measure.</div>` : `<div class="empty"><div class="hint">Log a day to see your discipline score.</div></div>`}</div>
        <div class="card"><div class="card-h"><h3>Today's challenges</h3><button class="ghost" data-q="challenge">Open</button></div><div class="mini">${picks.map((c) => `<div class="mi ${done.includes(c.id) ? "ok" : ""}"><span>${done.includes(c.id) ? "✅" : CAT[c.cat][0]}</span><div>${E(c.t)}</div><small>+${XPD[c.lv]}</small></div>`).join("")}</div><div class="hint" style="margin-top:8px">🔥 ${P.dc.streak()}-day challenge streak · ${done.length}/5 done</div></div>
        <div class="card"><div class="card-h"><h3>Weekly & monthly</h3></div><div class="wm"><div><small>Last 7 days</small><b class="${cls(wk.net)}">${money2(wk.net)}</b><small>${wk.days} day(s) · ${wk.trades} trades · ${wk.up} green</small></div><div><small>This month</small><b class="${cls(mo.net)}">${money2(mo.net)}</b><small>${mo.days} day(s) · ${mo.trades} trades · ${mo.up} green</small></div></div><div class="hint" style="margin-top:8px">Journal streak ${st.streak} · win rate ${st.cnt ? Math.round(st.winRate * 100) + "%" : "—"} (historical)</div></div>
        <div class="card"><div class="card-h"><h3>Recent activity</h3></div><div class="act">${acts.length ? acts.slice(0, 6).map((a) => `<div><span>${a.i}</span><div>${E(a.t)}</div><small>${E(a.k.slice(5))}</small></div>`).join("") : '<div class="hint">Nothing yet. Add a trade or a journal entry.</div>'}</div></div>
        <div class="card"><div class="card-h"><h3>Upcoming reminders</h3><button class="ghost" data-q="sounds">Manage</button></div><div class="act">${nxt.length ? nxt.map((r) => `<div><span>⏰</span><div>${E(r.label)}</div><small>${E(r.when)}</small></div>`).join("") : '<div class="hint">No reminders enabled. Set them up in Sounds &amp; alerts.</div>'}</div></div>
      </div>`;
  };
  P.mountDash = () => {
    const k = q("dashKpis"); if (!k || q("dxw")) return; const d = document.createElement("div"); d.id = "dxw"; k.after(d);
    d.addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (!b) return; const a = b.dataset.q;
      if (a === "trade") { goto("trades"); const tt = Math.min(N(), Math.max(1, todayIdx())); setTimeout(() => openTradeDlg(tt, -1), 60); } else if (a === "journal") openDay(Math.min(N(), Math.max(1, todayIdx())));
      else if (a === "challenge") { goto("goals"); P.showGtab("dc"); } else goto(a === "analytics" ? "analytics" : a); });
  };
})();

"use strict";
/* CentPips Premium (part 3): smart reminders, Sound Center, "Sounds & alerts" page, floating (pinned) reminder */
(function () {
  const P = window.CPP, q = P.q, E = P.E, pad = P.pad;
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const mins = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };
  const rem = () => P.ext().rem;
  const FIRED = "cp_rem_fired", DONEK = "cp_rem_done", SNZ = "cp_rem_snz";
  const ls = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "null") || d; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } };

  /* ---------------- reminder list (the journal reminder mirrors the classic Settings reminder) ---------------- */
  P.remList = () => rem().list.map((r) => (r.id === "journal" ? Object.assign({}, r, { time: db.settings.reminder.time || r.time, on: !!db.settings.reminder.on }) : r));
  P.quiet = (m) => { const z = rem().quiet; if (!z.on) return false; const a = mins(z.from), b = mins(z.to); return a <= b ? m >= a && m < b : m >= a || m < b; };
  P.remDone = (r) => {
    const today = P.today(), t = todayIdx(), rec = t >= 1 && t <= N() ? db.records[t] : null;
    if (ls(DONEK, {})[r.id + "|" + today]) return true;
    if (r.type === "journal") return !!rec;
    if (r.type === "eod") return !!(rec && (rec.review || "").trim().length >= 10);
    if (r.type === "challenge") return P.dc.pick(today).every((c) => P.dc.doneOn(today).includes(c.id));
    if (r.type === "backup") return typeof backupDue === "function" ? !backupDue() : false;
    if (r.type === "pre" || r.type === "prep") return !!(rec && rec.rulesTotal > 0 && rec.rules.length === rec.rulesTotal);
    return false;
  };
  P.nextReminders = (n) => {
    const out = [], now = new Date();
    P.remList().filter((r) => r.on && r.days.length).forEach((r) => { for (let i = 0; i < 8; i++) { const d = new Date(now); d.setDate(now.getDate() + i); if (!r.days.includes(d.getDay())) continue; const [h, m] = r.time.split(":").map(Number); d.setHours(h, m, 0, 0); if (d <= now) continue; if (i === 0 && P.remDone(r)) continue; out.push({ label: r.label, t: +d, when: (i === 0 ? "Today" : i === 1 ? "Tomorrow" : DAYS[d.getDay()]) + " " + r.time }); break; } });
    return out.sort((a, b) => a.t - b.t).slice(0, n);
  };

  /* ---------------- in-app engine (desktop + whenever the app is open) ---------------- */
  P.remFire = (r) => {
    P.nt.add("reminders", r.label, r.text || "Reminder", r.type === "journal" || r.type === "eod" ? "journal" : r.type === "challenge" ? "goals" : r.type === "weekly" ? "analytics" : r.type === "backup" ? "reports" : "dashboard");
    if (!P.isAndroid()) { // Android posts the system notification natively (works when the app is closed)
      if (P.ext().snd.fx && r.sound !== "silent") P.sfx("reminder");
      if ("Notification" in window && Notification.permission === "granted" && typeof notify === "function") notify(r.label, r.text || "Reminder");
    }
    P.remToast(r);
  };
  P.remToast = (r) => {
    let b = q("remPop"); if (!b) { b = document.createElement("div"); b.id = "remPop"; b.className = "rempop"; document.body.appendChild(b); }
    b.innerHTML = `<div><b>⏰ ${E(r.label)}</b><div class="hint">${E(r.text || "")}</div></div><div class="ra"><button data-r="open" class="primary">Open</button><button data-r="snooze">Snooze ${rem().snooze}m</button><button data-r="done" class="ghost">Done</button></div>`;
    b.classList.add("show"); b.onclick = (e) => { const k = e.target.closest("button"); if (!k) return; const a = k.dataset.r;
      if (a === "snooze") { const s = ls(SNZ, {}); s[r.id] = Date.now() + rem().snooze * 60000; lsSet(SNZ, s); const f = ls(FIRED, {}); delete f[r.id + "|" + P.today()]; lsSet(FIRED, f); toast("Snoozed for " + rem().snooze + " min"); }
      else if (a === "done") { const d = ls(DONEK, {}); d[r.id + "|" + P.today()] = 1; lsSet(DONEK, d); toast("Marked done for today"); P.syncNative(); }
      else { if (r.type === "journal" || r.type === "eod") openDay(Math.min(N(), Math.max(1, todayIdx()))); else goto(r.type === "challenge" ? "goals" : r.type === "weekly" ? "analytics" : r.type === "backup" ? "reports" : "dashboard"); }
      b.classList.remove("show"); };
    clearTimeout(P._rt); P._rt = setTimeout(() => b.classList.remove("show"), 30000);
  };
  P.remTick = () => {
    if (!db || !db.ext || document.body.classList.contains("locked") || !P.ext().ntp.reminders) return;
    const now = new Date(), m = now.getHours() * 60 + now.getMinutes(), today = P.today(), fired = ls(FIRED, {}), snz = ls(SNZ, {});
    Object.keys(fired).forEach((k) => { if (Date.now() - fired[k] > 3 * 864e5) delete fired[k]; });
    P.remList().forEach((r) => {
      if (!r.on || !r.days.includes(now.getDay())) return; const key = r.id + "|" + today, rm = mins(r.time);
      if (snz[r.id] && Date.now() < snz[r.id]) return;
      const snoozed = snz[r.id] && Date.now() >= snz[r.id]; if (snoozed) delete snz[r.id];
      if (fired[key] && !snoozed) return; if (!snoozed && (m < rm || m - rm > 180)) return;
      fired[key] = Date.now(); if (P.remDone(r) || P.quiet(m)) { lsSet(FIRED, fired); return; }
      P.remFire(r);
    });
    lsSet(FIRED, fired); lsSet(SNZ, snz);
  };

  /* ---------------- Android native bridge (scheduling, pinned reminder, permission) ---------------- */
  let st1 = 0, st2 = 0;
  P.syncNative = () => { clearTimeout(st1); st1 = setTimeout(() => { if (!P.isAndroid() || !AndroidNative.setReminders || !db || !db.ext) return; const x = P.ext(), today = P.today();
    try { AndroidNative.setReminders(JSON.stringify({ quiet: x.rem.quiet, vib: x.snd.nvib, enabled: x.ntp.reminders !== false, items: P.remList().filter((r) => r.on && r.days.length).map((r) => { const [h, m] = r.time.split(":").map(Number); return { id: r.id, type: r.type, title: r.label, text: r.text || "Reminder", h, m, days: r.days, sound: r.sound, skip: P.remDone(r) ? today : "" }; }) })); } catch (e) { /* ignore */ } P.syncPinned(); }, 700); };
  P.syncPinned = () => { clearTimeout(st2); st2 = setTimeout(() => { if (!P.isAndroid() || !AndroidNative.setPinned || !db || !db.ext) return; const on = P.ext().fl.on, t = todayIdx(), rec = t >= 1 && t <= N() ? db.records[t] : null;
    try { AndroidNative.setPinned(on, "CentPips Tracker", `Day ${Math.min(Math.max(t, 1), N())} · journal ${rec ? "saved" : "not saved"} · challenges ${P.dc.doneOn(P.today()).length}/5`); } catch (e) { /* ignore */ } }, 500); };
  P.permState = () => { try { if (P.isAndroid() && AndroidNative.notifPermission) return AndroidNative.notifPermission() ? "granted" : "denied"; } catch (e) { /* ignore */ } return "Notification" in window ? Notification.permission : "unsupported"; };
  P.askPerm = async () => { if (P.isAndroid() && AndroidNative.requestNotifPermission) { AndroidNative.requestNotifPermission(); setTimeout(() => P.drawSounds(), 1500); return; } if ("Notification" in window) { await Notification.requestPermission(); P.drawSounds(); } };

  /* ---------------- "Sounds & alerts" page ---------------- */
  const chip = (on, a, v, txt) => `<button class="chipb ${on ? "on" : ""}" data-s="${a}" data-v="${v}">${txt}</button>`;
  P.drawSounds = () => {
    if (!q("p-snd") || !q("rmList")) return;
    const x = P.ext(), z = x.rem.quiet, perm = P.permState(), list = P.remList();
    q("rmList").innerHTML = list.map((r) => `<div class="rmi ${r.on ? "" : "off"}"><label class="sw"><input type="checkbox" data-s="rtog" data-id="${E(r.id)}" ${r.on ? "checked" : ""}><i></i></label><div class="rmb"><b>${E(r.label)}</b><div class="hint">${E(r.text)}</div><div class="rmd">${r.days.length === 7 ? "Every day" : r.days.length ? r.days.map((d) => DAYS[d]).join(", ") : "No days selected"} · ${E(r.time)} · sound: ${E(r.sound)}</div></div><div class="actions" style="margin:0"><button data-s="redit" data-id="${E(r.id)}" class="ghost">Edit</button>${r.type === "custom" ? `<button data-s="rdel" data-id="${E(r.id)}" class="ghost">✕</button>` : ""}</div></div>`).join("");
    q("qhOn").checked = z.on; q("qhFrom").value = z.from; q("qhTo").value = z.to; q("qhSnooze").value = String(x.rem.snooze);
    q("ntTypes").innerHTML = Object.keys(P.NT_NAME).map((k) => `<label class="swrow"><span>${P.NT_ICON[k]} ${P.NT_NAME[k]}</span><input type="checkbox" data-s="ntp" data-k="${k}" ${x.ntp[k] === false ? "" : "checked"}></label>`).join("");
    q("permRow").innerHTML = `<span class="chip ${perm === "granted" ? "good" : ""}">Notification permission: ${E(perm)}</span> ${perm !== "granted" && perm !== "unsupported" ? '<button data-s="perm" class="primary">Allow notifications</button>' : ""} <button data-s="testnt">Send a test notification</button>${P.isAndroid() && AndroidNative.openNotifSettings ? ' <button data-s="chan">Android channel settings</button>' : ""}`;
    q("fxOn").checked = x.snd.fx; q("hapOn").checked = x.snd.hap; q("nvibOn").checked = x.snd.nvib;
    q("fxStyle").innerHTML = ["chime", "bell", "pop"].map((k) => chip(x.snd.fxStyle === k, "fxs", k, k[0].toUpperCase() + k.slice(1))).join("");
    q("flState").innerHTML = P.isAndroid() ? `<label class="swrow"><span>Show a pinned reminder in the notification shade (journal and challenge status, tap to open the app)</span><input type="checkbox" data-s="fl" ${x.fl.on ? "checked" : ""}></label>` : `<div class="hint">The pinned reminder is available in the Android app.</div>`;
  };
  const remDlg = (id) => {
    const isNew = !id, r = isNew ? { id: "c" + Math.random().toString(36).slice(2, 7), type: "custom", label: "", text: "", time: "20:00", days: [1, 2, 3, 4, 5], on: true, sound: "default" } : Object.assign({}, P.remList().find((k) => k.id === id));
    q("rdTitle").textContent = isNew ? "New reminder" : "Edit reminder"; q("rdLabel").value = r.label; q("rdText").value = r.text; q("rdTime").value = r.time; q("rdSound").value = r.sound; q("rdOn").checked = r.on;
    q("rdDays").innerHTML = DAYS.map((d, i) => `<button type="button" class="chipb ${r.days.includes(i) ? "on" : ""}" data-d="${i}">${d}</button>`).join("");
    q("rdDays").onclick = (e) => { const b = e.target.closest("button"); if (b) b.classList.toggle("on"); };
    q("rdSave").onclick = () => { const label = q("rdLabel").value.trim().slice(0, 40); if (!label) { toast("Give the reminder a name"); return; } const days = [...q("rdDays").querySelectorAll(".on")].map((b) => +b.dataset.d);
      if (!days.length) { toast("Pick at least one day"); return; } Object.assign(r, { label, text: q("rdText").value.trim().slice(0, 120), time: q("rdTime").value || "20:00", sound: q("rdSound").value, on: q("rdOn").checked, days });
      const L = rem().list, i = L.findIndex((k) => k.id === r.id); if (i >= 0) L[i] = Object.assign({}, L[i], r); else L.push(r);
      if (r.id === "journal") { db.settings.reminder.time = r.time; db.settings.reminder.on = r.on; }
      persist(); q("rdDlg").close(); P.drawSounds(); P.syncNative(); toast("Reminder saved"); };
    q("rdPrev").onclick = () => P.prevSound(q("rdSound").value); q("rdCancel").onclick = () => q("rdDlg").close(); q("rdDlg").showModal();
  };
  P.prevSound = (s) => { if (s === "silent") { toast("Silent"); return; } if (s === "default") { P.sfx("reminder", true); return; } try { const a = new Audio("sounds/" + s + ".ogg"); a.volume = 0.7; a.play(); } catch (e) { /* ignore */ } };
  P.mountAlerts = () => {
    const v = q("p-snd"); if (!v || v.dataset.m) return; v.dataset.m = "1";
    v.innerHTML = `
      <div class="card"><div class="card-h"><h3>Daily reminders</h3><button class="primary" data-s="radd">＋ New reminder</button></div><div class="hint">Reminders for tasks you've already completed are skipped, and nothing rings during quiet hours.</div><div id="rmList"></div></div>
      <div class="g2" style="margin-top:16px">
        <div class="card"><h3>Quiet hours & snooze</h3><label class="swrow"><span>Silence notifications during quiet hours</span><input type="checkbox" id="qhOn"></label><div class="row2"><div><label for="qhFrom">From</label><input type="time" id="qhFrom"></div><div><label for="qhTo">Until</label><input type="time" id="qhTo"></div></div><label for="qhSnooze">Snooze length</label><select id="qhSnooze"><option value="5">5 minutes</option><option value="10">10 minutes</option><option value="15">15 minutes</option><option value="30">30 minutes</option></select></div>
        <div class="card"><h3>Notification preferences</h3><div id="permRow" style="margin:8px 0"></div><div id="ntTypes"></div><label class="swrow"><span>Vibrate for reminders</span><input type="checkbox" id="nvibOn"></label></div>
      </div>
      <div class="g2" style="margin-top:16px"><div class="card"><h3>Sound effects</h3><label class="swrow"><span>Play sounds for completed challenges and achievements</span><input type="checkbox" id="fxOn"></label><div class="chipbar" id="fxStyle"></div><div class="actions"><button data-s="fxprev">Preview</button></div></div>
        <div class="card"><h3>Haptic feedback</h3><label class="swrow"><span>Vibrate lightly when you tap buttons (where supported)</span><input type="checkbox" id="hapOn"></label><h3 style="margin-top:16px">Floating reminder</h3><div id="flState"></div></div></div>`;
    document.body.insertAdjacentHTML("beforeend", `<dialog id="rdDlg"><h3 id="rdTitle"></h3><label for="rdLabel">Name</label><input id="rdLabel" maxlength="40"><label for="rdText">Message</label><input id="rdText" maxlength="120"><div class="row2"><div><label for="rdTime">Time</label><input type="time" id="rdTime"></div><div><label for="rdSound">Sound</label><select id="rdSound"><option value="default">Default</option><option value="chime">Chime</option><option value="soft">Soft</option><option value="silent">Silent</option></select></div></div><label>Days</label><div class="chipbar" id="rdDays"></div><label class="swrow"><span>Enabled</span><input type="checkbox" id="rdOn"></label><div class="dlg-actions"><button id="rdPrev">Preview sound</button><button id="rdCancel">Cancel</button><button class="primary" id="rdSave">Save</button></div></dialog>`);
    v.addEventListener("click", async (e) => { const b = e.target.closest("[data-s]"); if (!b) return; const a = b.dataset.s, x = P.ext();
      if (a === "fxs") { x.snd.fxStyle = b.dataset.v; persist(); P.drawSounds(); P.sfx("success", true); }
      else if (a === "fxprev") P.sfx("achievement", true); else if (a === "radd") remDlg(null); else if (a === "redit") remDlg(b.dataset.id);
      else if (a === "rdel") { if (await P.confirm("Delete this reminder?", { ok: "Delete", danger: true, title: "Delete reminder" })) { x.rem.list = x.rem.list.filter((r) => r.id !== b.dataset.id); persist(); P.drawSounds(); P.syncNative(); } }
      else if (a === "perm") P.askPerm(); else if (a === "chan") { try { AndroidNative.openNotifSettings(); } catch (er) { /* ignore */ } }
      else if (a === "testnt") { if (P.isAndroid() && AndroidNative.testNotification) { if (!AndroidNative.notifPermission()) { P.askPerm(); return; } AndroidNative.testNotification("CentPips Tracker", "This is a test notification.", "default"); } else if ("Notification" in window) { if (Notification.permission !== "granted") await Notification.requestPermission(); if (Notification.permission === "granted") { notify("CentPips Tracker", "This is a test notification."); P.sfx("reminder"); } else P.alert("Notifications are blocked. Allow them in your system settings."); } P.drawSounds(); } });
    v.addEventListener("change", (e) => { const t = e.target, x = P.ext(), a = t.dataset.s;
      if (a === "rtog") { const r = x.rem.list.find((k) => k.id === t.dataset.id); if (r) { r.on = t.checked; if (r.id === "journal") db.settings.reminder.on = t.checked; persist(); P.syncNative(); P.drawSounds(); } }
      else if (a === "ntp") { x.ntp[t.dataset.k] = t.checked; persist(); P.syncNative(); } else if (a === "fl") { x.fl.on = t.checked; persist(); P.syncPinned(); if (t.checked && P.permState() !== "granted") P.askPerm(); }
      else if (t.id === "qhOn" || t.id === "qhFrom" || t.id === "qhTo") { x.rem.quiet = { on: q("qhOn").checked, from: q("qhFrom").value || "22:00", to: q("qhTo").value || "07:00" }; persist(); P.syncNative(); }
      else if (t.id === "qhSnooze") { x.rem.snooze = +t.value; persist(); } else if (t.id === "fxOn") { x.snd.fx = t.checked; persist(); } else if (t.id === "hapOn") { x.snd.hap = t.checked; persist(); } else if (t.id === "nvibOn") { x.snd.nvib = t.checked; persist(); P.syncNative(); } });
  };
  CPX.icons.bell = '<path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 01-3.4 0"/>';
  P.stab = "gen";
  P.showStab = (t) => { P.stab = t; document.querySelectorAll("#v-settings .stab").forEach((b) => b.classList.toggle("on", b.dataset.t === t)); const g = q("p-set"), n = q("p-snd"); if (g) g.hidden = t !== "gen"; if (n) n.hidden = t !== "snd"; if (t === "snd") { P.mountAlerts(); P.drawSounds(); } };
  P.mountSettingsHub = () => {
    const v = q("v-settings"); if (!v || q("p-set")) return;
    const gen = document.createElement("div"); gen.id = "p-set"; while (v.firstChild) gen.appendChild(v.firstChild);
    const bar = document.createElement("div"); bar.className = "tabbar"; bar.innerHTML = '<button class="tabbtn stab on" data-t="gen">General</button><button class="tabbtn stab" data-t="snd">Sounds &amp; alerts</button>';
    const snd = document.createElement("div"); snd.id = "p-snd"; snd.hidden = true; v.append(bar, gen, snd);
    bar.addEventListener("click", (e) => { const b = e.target.closest(".stab"); if (b) P.showStab(b.dataset.t); });
  };
  P.settingsHub = () => P.showStab(P.stab);
  /* ---------------- Appearance extras in Settings ---------------- */
  P.mountAppearance = () => {
    const sw = q("sThemes"); if (!sw || q("apxCard")) return; const card = sw.closest(".card"); if (!card) return;
    const c = document.createElement("div"); c.className = "card"; c.id = "apxCard"; c.style.marginTop = "16px";
    c.innerHTML = `<h3>Accent & motion</h3><div class="hint">Optional accent colour on top of your theme, and animation control.</div><div class="accsw" id="apxAcc">${["", "#2f8cff", "#2fd39a", "#d4a937", "#8b5cf6", "#e2703f", "#ec4899"].map((h) => `<button class="sw" data-a="${h}" title="${h || "Theme default"}" style="background:${h || "linear-gradient(135deg,#888,#444)"}"></button>`).join("")}</div>
      <label for="apxRm">Animations</label><select id="apxRm"><option value="auto">Follow system setting</option><option value="off">Full animations</option><option value="on">Reduced motion</option></select>`;
    card.after(c); q("apxRm").value = P.ext().ui.rm;
    q("apxAcc").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; P.ext().ui.accent = b.dataset.a; persist(); P.applyUi(); });
    q("apxRm").onchange = (e) => { P.ext().ui.rm = e.target.value; persist(); P.applyUi(); };
  };
})();

"use strict";
/* CentPips Premium (part 4): Performance Lab, Playbook 2.0, Risk Lab additions, journal fields/history, trade media */
(function () {
  const P = window.CPP, q = P.q, E = P.E;
  const pal = () => { const s = getComputedStyle(document.documentElement), g = (k) => s.getPropertyValue(k).trim(); return { text: g("--text"), muted: g("--muted"), line: g("--line"), accent: g("--accent2"), green: g("--green"), red: g("--red"), amber: g("--amber") }; };
  const m2 = (v) => (PRIV ? "••••" : moneyS(v));
  const f2 = (v) => (Number.isFinite(v) ? v.toFixed(2) : "—");

  /* ============ Performance Lab ============ */
  const LAB = { range: "30", from: "", to: "" };
  const inRange = () => { const t = P.today(); if (LAB.range === "all") return ["0000-00-00", "9999-99-99"]; if (LAB.range === "custom") return [LAB.from || "0000-00-00", LAB.to || "9999-99-99"]; const d = new Date(); d.setDate(d.getDate() - (+LAB.range - 1)); return [P.iso(d), t]; };
  P.labData = () => {
    const [a, b] = inRange(), days = [], trades = [];
    Object.keys(db.records).map(Number).sort((x, y) => x - y).forEach((d) => { const r = db.records[d], date = r.date || dayDate(d); if (date < a || date > b) return;
      days.push({ d, date, net: netOf(r), n: r.trades.length, r }); r.trades.forEach((t) => trades.push(Object.assign({ date, d }, t))); });
    const wins = trades.filter((t) => t.pnl > 0), loss = trades.filter((t) => t.pnl < 0), gp = wins.reduce((s, t) => s + t.pnl, 0), gl = -loss.reduce((s, t) => s + t.pnl, 0);
    let eq = 0, pk = 0, dd = 0; days.forEach((x) => { eq += x.net; if (eq > pk) pk = eq; if (pk - eq > dd) dd = pk - eq; });
    const best = days.slice().sort((x, y) => y.net - x.net)[0], worst = days.slice().sort((x, y) => x.net - y.net)[0];
    return { days, trades, wins, loss, gp, gl, dd, best, worst, net: days.reduce((s, x) => s + x.net, 0), pf: gl > 0 ? gp / gl : gp > 0 ? Infinity : 0 };
  };
  const group = (trades, key) => { const m = {}; trades.forEach((t) => { const k = (typeof key === "function" ? key(t) : t[key]) || "Unspecified"; const o = m[k] || (m[k] = { k, n: 0, w: 0, net: 0, gp: 0, gl: 0 }); o.n++; o.net += t.pnl; if (t.pnl > 0) { o.w++; o.gp += t.pnl; } else o.gl -= t.pnl; }); return Object.values(m).sort((a, b) => b.net - a.net); };
  const SESS = (t) => t.sess || "";
  const prep = (cv, h) => { const dpr = window.devicePixelRatio || 1, r = cv.getBoundingClientRect(), w = Math.max(200, r.width), hh = h || r.height || 220; cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr); const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h: hh }; };
  const anim = (fn) => { if (P.rm()) { fn(1); return; } const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 550); fn(1 - Math.pow(1 - k, 3)); if (k < 1) requestAnimationFrame(f); })(t0); };
  const empty = (cv, msg) => { const { g, w, h } = prep(cv); g.fillStyle = pal().muted; g.font = "13px system-ui,sans-serif"; g.textAlign = "center"; g.fillText(msg || "No data in this range", w / 2, h / 2); };
  const bars = (cv, labels, vals, o) => {
    if (!vals.length) return empty(cv); o = o || {}; const C = pal(); const lo = Math.min(0, ...vals), hi = Math.max(0, ...vals) || 1;
    anim((k) => { const { g, w, h } = prep(cv), L = 44, T = 10, B = 24, R = 8, iw = w - L - R, ih = h - T - B, y = (v) => T + (1 - (v - lo) / (hi - lo || 1)) * ih; g.clearRect(0, 0, w, h);
      g.font = "10.5px system-ui,sans-serif"; g.fillStyle = C.muted; g.strokeStyle = C.line; g.textAlign = "right";
      for (let i = 0; i <= 3; i++) { const v = lo + ((hi - lo) * i) / 3, yy = y(v); g.beginPath(); g.moveTo(L, yy); g.lineTo(w - R, yy); g.stroke(); g.fillText(Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(1), L - 4, yy + 3); }
      const bw = Math.max(2, Math.min(36, iw / vals.length - 4)), y0 = y(0); g.textAlign = "center";
      vals.forEach((v, i) => { const x = L + (i + 0.5) * (iw / vals.length), yy = y0 + (y(v) - y0) * k; g.fillStyle = v >= 0 ? C.green : C.red; g.fillRect(x - bw / 2, Math.min(y0, yy), bw, Math.max(1, Math.abs(yy - y0))); if (vals.length <= 14 || i % Math.ceil(vals.length / 10) === 0) { g.fillStyle = C.muted; g.fillText(String(labels[i]).slice(0, 8), x, h - 8); } }); });
  };
  const line = (cv, labels, vals) => {
    if (!vals.length) return empty(cv); const C = pal(), lo = Math.min(0, ...vals), hi = Math.max(0.01, ...vals);
    anim((k) => { const { g, w, h } = prep(cv), L = 44, T = 10, B = 24, R = 8, iw = w - L - R, ih = h - T - B, x = (i) => L + (vals.length === 1 ? iw / 2 : (i / (vals.length - 1)) * iw), y = (v) => T + (1 - (v - lo) / (hi - lo || 1)) * ih; g.clearRect(0, 0, w, h);
      g.font = "10.5px system-ui,sans-serif"; g.fillStyle = C.muted; g.strokeStyle = C.line; g.textAlign = "right"; for (let i = 0; i <= 3; i++) { const v = lo + ((hi - lo) * i) / 3, yy = y(v); g.beginPath(); g.moveTo(L, yy); g.lineTo(w - R, yy); g.stroke(); g.fillText(v.toFixed(Math.abs(v) >= 100 ? 0 : 1), L - 4, yy + 3); }
      const n = Math.max(1, Math.floor((vals.length - 1) * k) + 1); g.beginPath(); for (let i = 0; i < n; i++) i ? g.lineTo(x(i), y(vals[i])) : g.moveTo(x(i), y(vals[i])); g.strokeStyle = C.green; g.lineWidth = 2.2; g.stroke();
      g.lineTo(x(n - 1), y(0)); g.lineTo(x(0), y(0)); g.closePath(); g.globalAlpha = 0.12; g.fillStyle = C.green; g.fill(); g.globalAlpha = 1; g.fillStyle = C.muted; g.textAlign = "center"; g.fillText(labels[0] || "", L + 20, h - 8); g.fillText(labels[labels.length - 1] || "", w - R - 22, h - 8); });
  };
  const weekKey = (date) => { const d = new Date(date + "T00:00:00"); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return P.iso(d); };
  P.drawLab = () => {
    if (!q("labStats")) return; const D = P.labData(), T = D.trades, nT = T.length;
    document.querySelectorAll("#labRange .chipb").forEach((b) => b.classList.toggle("on", b.dataset.r === LAB.range)); q("labCustom").hidden = LAB.range !== "custom";
    const st = (l, v, s, c) => `<div class="kpi"><span class="eyebrow">${l}</span><strong class="${c || ""}">${v}</strong><small>${s || ""}</small></div>`;
    q("labStats").innerHTML = [st("Net result", m2(D.net), `${D.days.length} journal day(s)`, cls(D.net)), st("Trades recorded", nT, nT ? `${D.wins.length} won · ${D.loss.length} lost` : "No individual trades"), st("Win rate", nT ? Math.round((D.wins.length / nT) * 100) + "%" : "—", "historical"),
      st("Profit factor", nT ? (Number.isFinite(D.pf) ? D.pf.toFixed(2) : "∞") : "—", "gross profit ÷ gross loss"), st("Total profit", m2(D.gp), "winning trades", "pos"), st("Total loss", m2(-D.gl), "losing trades", D.gl ? "neg" : ""),
      st("Avg win", nT && D.wins.length ? m2(D.gp / D.wins.length) : "—", ""), st("Avg loss", nT && D.loss.length ? m2(-D.gl / D.loss.length) : "—", ""), st("Avg per trade", nT ? m2(T.reduce((s, t) => s + t.pnl, 0) / nT) : "—", ""),
      st("Max drawdown", D.dd ? m2(-D.dd) : "—", "peak to trough, daily net", D.dd ? "neg" : ""), st("Best day", D.best ? m2(D.best.net) : "—", D.best ? D.best.date : "", "pos"), st("Worst day", D.worst ? m2(D.worst.net) : "—", D.worst ? D.worst.date : "", D.worst && D.worst.net < 0 ? "neg" : "")].join("");
    q("labNote").textContent = D.days.length ? `Historical statistics from ${D.days.length} journal day(s)${nT ? " and " + nT + " recorded trades" : " (day totals only; add trades for trade-level statistics)"}. They describe the past, not the future.` : "No journal days in this range yet.";
    let c = 0; const eq = D.days.map((x) => (c += x.net)); line(q("lcEq"), D.days.map((x) => x.date.slice(5)), eq.map((v) => +v.toFixed(2)));
    bars(q("lcDay"), D.days.map((x) => x.date.slice(5)), D.days.map((x) => +x.net.toFixed(2)));
    const wk = {}, mo = {}; D.days.forEach((x) => { const w = weekKey(x.date); wk[w] = (wk[w] || 0) + x.net; const k = x.date.slice(0, 7); mo[k] = (mo[k] || 0) + x.net; });
    bars(q("lcWeek"), Object.keys(wk).map((k) => k.slice(5)), Object.values(wk).map((v) => +v.toFixed(2))); bars(q("lcMonth"), Object.keys(mo), Object.values(mo).map((v) => +v.toFixed(2)));
    const hist = []; if (nT) { const v = T.map((t) => t.pnl), lo = Math.min(...v), hi = Math.max(...v), bw = (hi - lo) / 10 || 1, cnt = Array(10).fill(0); v.forEach((x) => cnt[Math.min(9, Math.floor((x - lo) / bw))]++); cnt.forEach((n, i) => hist.push([(lo + i * bw).toFixed(1), n])); }
    { const cv = q("lcDist"); if (!hist.length) empty(cv); else bars(cv, hist.map((h) => h[0]), hist.map((h) => h[1])); }
    const gs = group(T, "strat"), gp = group(T, "pair"), gse = group(T, SESS);
    bars(q("lcStrat"), gs.map((g) => g.k), gs.map((g) => +g.net.toFixed(2))); bars(q("lcSess"), gse.map((g) => g.k), gse.map((g) => +g.net.toFixed(2)));
    const tbl = (arr, name) => `<table><tr><th>${name}</th><th>Trades</th><th>Win %</th><th>Net</th><th>Avg</th><th>PF</th></tr>${arr.length ? arr.map((g) => `<tr><td>${E(g.k)}${g.n < 5 ? ' <span class="chip" title="Fewer than 5 trades">small sample</span>' : ""}</td><td>${g.n}</td><td>${Math.round((g.w / g.n) * 100)}%</td><td class="${cls(g.net)}">${m2(+g.net.toFixed(2))}</td><td>${m2(+(g.net / g.n).toFixed(2))}</td><td>${g.gl > 0 ? (g.gp / g.gl).toFixed(2) : g.gp > 0 ? "∞" : "—"}</td></tr>`).join("") : '<tr><td colspan="6" style="text-align:center;color:var(--muted)">No trades in this range</td></tr>'}</table>`;
    q("labTblS").innerHTML = tbl(gs, "Strategy"); q("labTblP").innerHTML = tbl(gp, "Instrument"); q("labTblSe").innerHTML = tbl(gse, "Session");
    // calendar heat map (last 12 weeks, Monday first)
    const map = {}; Object.keys(db.records).forEach((d) => { const r = db.records[d]; map[r.date || dayDate(+d)] = netOf(r); }); const end = new Date(); end.setHours(0, 0, 0, 0); const start = new Date(end); start.setDate(end.getDate() - 83 - ((end.getDay() + 6) % 7)); const mx = Math.max(0.01, ...Object.values(map).map(Math.abs)); let h = "";
    for (let col = 0; col < 12; col++) { h += '<div class="hcol">'; for (let row = 0; row < 7; row++) { const d = new Date(start); d.setDate(start.getDate() + col * 7 + row); const k = P.iso(d), v = map[k]; const fut = d > end; const a = v === undefined ? 0 : Math.min(1, Math.abs(v) / mx) * 0.8 + 0.2; h += `<i title="${k}${v === undefined ? "" : ": " + (PRIV ? "••••" : moneyS(v))}" style="${fut ? "opacity:.15;" : ""}${v === undefined ? "" : `background:${v >= 0 ? "var(--green)" : "var(--red)"};opacity:${a.toFixed(2)}`}"></i>`; } h += "</div>"; }
    q("labHeat").innerHTML = h;
  };
  P.labHub = (classic) => { const t = P.atab || "lab"; document.querySelectorAll("#v-analytics .atab").forEach((b) => b.classList.toggle("on", b.dataset.t === t)); q("p-lab").hidden = t !== "lab"; q("p-classic").hidden = t !== "classic"; if (t === "lab") P.drawLab(); else classic(); };
  P.mountLab = () => {
    const v = q("v-analytics"); if (!v || q("p-lab")) return;
    const cl = document.createElement("div"); cl.id = "p-classic"; cl.hidden = true; while (v.firstChild) cl.appendChild(v.firstChild);
    const bar = document.createElement("div"); bar.className = "tabbar"; bar.innerHTML = '<button class="tabbtn atab on" data-t="lab">Performance Lab</button><button class="tabbtn atab" data-t="classic">Classic analytics</button>';
    const lab = document.createElement("div"); lab.id = "p-lab";
    lab.innerHTML = `<div class="card"><div class="card-h"><h3>Performance Lab</h3><div class="chipbar" id="labRange">${[["7", "7 days"], ["30", "30 days"], ["90", "90 days"], ["all", "All time"], ["custom", "Custom"]].map(([k, t]) => `<button class="chipb" data-r="${k}">${t}</button>`).join("")}</div></div>
      <div class="row2" id="labCustom" hidden><div><label for="labFrom">From</label><input type="date" id="labFrom"></div><div><label for="labTo">To</label><input type="date" id="labTo"></div></div>
      <div class="kpis" id="labStats" style="margin-top:12px"></div><div class="hint" id="labNote" style="margin-top:8px"></div></div>
      <div class="g21" style="margin-top:16px"><div class="card"><div class="card-h"><h3>Equity curve</h3></div><canvas id="lcEq" class="lc"></canvas></div><div class="card"><div class="card-h"><h3>Calendar heatmap</h3><span class="hint">last 12 weeks</span></div><div class="heat" id="labHeat"></div><div class="hint" style="margin-top:8px">Green = positive day, red = negative; stronger colour = larger result.</div></div></div>
      <div class="g2" style="margin-top:16px"><div class="card"><div class="card-h"><h3>Daily P/L</h3></div><canvas id="lcDay" class="lc"></canvas></div><div class="card"><div class="card-h"><h3>Win / loss distribution</h3><span class="hint">trade results, count per bucket</span></div><canvas id="lcDist" class="lc"></canvas></div></div>
      <div class="g2" style="margin-top:16px"><div class="card"><div class="card-h"><h3>Weekly P/L</h3></div><canvas id="lcWeek" class="lc"></canvas></div><div class="card"><div class="card-h"><h3>Monthly P/L</h3></div><canvas id="lcMonth" class="lc"></canvas></div></div>
      <div class="g2" style="margin-top:16px"><div class="card"><div class="card-h"><h3>Strategy comparison</h3><span class="hint">net by strategy</span></div><canvas id="lcStrat" class="lc"></canvas></div><div class="card"><div class="card-h"><h3>Session comparison</h3><span class="hint">net by trading session</span></div><canvas id="lcSess" class="lc"></canvas></div></div>
      <div class="card" style="margin-top:16px"><div class="card-h"><h3>By strategy</h3></div><div class="tscroll" id="labTblS"></div></div>
      <div class="card" style="margin-top:16px"><div class="card-h"><h3>By instrument</h3></div><div class="tscroll" id="labTblP"></div></div>
      <div class="card" style="margin-top:16px"><div class="card-h"><h3>By trading session</h3><span class="hint">set a session on each trade (Trades page)</span></div><div class="tscroll" id="labTblSe"></div></div>`;
    v.append(bar, lab, cl);
    bar.addEventListener("click", (e) => { const b = e.target.closest(".atab"); if (b) { P.atab = b.dataset.t; P.labHub(rAnalytics); } });
    q("labRange").addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (b) { LAB.range = b.dataset.r; P.drawLab(); } });
    q("labFrom").onchange = () => { LAB.from = q("labFrom").value; P.drawLab(); }; q("labTo").onchange = () => { LAB.to = q("labTo").value; P.drawLab(); };
    window.addEventListener("resize", () => { if (typeof view !== "undefined" && view === "analytics" && P.atab !== "classic") { clearTimeout(P._lr); P._lr = setTimeout(P.drawLab, 200); } });
  };

  /* ============ Playbook 2.0 ============ */
  const PCAT = ["Trend", "Breakout", "Reversal", "Range", "Scalping", "News", "Other"];
  const stratStats = (name) => { const T = []; Object.keys(db.records).forEach((d) => db.records[d].trades.forEach((t) => { if (t.strat === name) T.push(Object.assign({ date: db.records[d].date || dayDate(+d) }, t)); })); const w = T.filter((t) => t.pnl > 0), gp = w.reduce((s, t) => s + t.pnl, 0), gl = -T.filter((t) => t.pnl < 0).reduce((s, t) => s + t.pnl, 0); return { T, n: T.length, w: w.length, net: T.reduce((s, t) => s + t.pnl, 0), pf: gl > 0 ? gp / gl : gp > 0 ? Infinity : 0 }; };
  let pbEdit = null, pbImg = "";
  const pbX = () => P.ext().playbook;
  const downscale = (file, max, qual) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", qual)); }; im.onerror = rej; im.src = fr.result; }; fr.onerror = rej; fr.readAsDataURL(file); });
  P.downscale = downscale;
  P.rPlaybook = () => {
    P.visit("playbook"); const L = pbX(), box = q("pbCards"); if (!box) return;
    box.innerHTML = L.length ? L.map((p) => { const s = stratStats(p.name); return `<div class="pbc" data-pb="${E(p.id)}" tabindex="0" role="button"><div class="pbc-h"><b>${E(p.name)}</b>${p.cat ? `<span class="chip">${E(p.cat)}</span>` : ""}</div><div class="hint">${E(p.desc || p.rules || "No description yet.").slice(0, 140)}</div><div class="pbc-s">${s.n ? `<span>${s.n} trades</span><span>${Math.round((s.w / s.n) * 100)}% win</span><span class="${cls(s.net)}">${m2(+s.net.toFixed(2))}</span>` : '<span class="hint">No trades tagged yet</span>'}</div></div>`; }).join("") : `<div class="empty"><div style="font-size:34px">📖</div><b>Your playbook is empty</b><div class="hint">Add the strategies you trade, with the rules that make each one valid. Then tag trades with them to see how each performs.</div></div>`;
  };
  const showPb = (id) => {
    const p = pbX().find((k) => k.id === id); if (!p) return; const s = stratStats(p.name), sec = (t, v) => (v ? `<div class="pbs"><h4>${t}</h4><div style="white-space:pre-wrap">${E(v)}</div></div>` : "");
    q("pbdBody").innerHTML = `<div class="card-h"><div><div class="eyebrow">${E(p.cat || "Strategy")}</div><h2 style="margin:2px 0">${E(p.name)}</h2></div><button class="icon ghost" id="pbdX" aria-label="Close">✕</button></div>${p.img ? `<img class="pbimg" src="${p.img}" alt="Strategy screenshot">` : ""}
      <div class="sumrow">${s.n ? `<div><b>${s.n}</b><small>trades tagged</small></div><div><b>${Math.round((s.w / s.n) * 100)}%</b><small>win rate</small></div><div><b class="${cls(s.net)}">${m2(+s.net.toFixed(2))}</b><small>net result</small></div><div><b>${Number.isFinite(s.pf) ? s.pf.toFixed(2) : "∞"}</b><small>profit factor</small></div>` : '<div><b>—</b><small>no tagged trades yet</small></div>'}</div>${s.n && s.n < 5 ? '<div class="hint">Fewer than 5 trades, so treat these numbers as a first impression only.</div>' : ""}
      ${sec("Description", p.desc)}${sec("Entry conditions", p.entry)}${sec("Exit conditions", p.exit)}${sec("Risk rules", p.risk)}${sec("Rules / checklist", p.rules)}${sec("Notes", p.notes)}
      ${s.n ? `<div class="pbs"><h4>Recent trades</h4>${s.T.slice(-6).reverse().map((t) => `<div class="hist"><div>${E(t.date)} · ${E(t.pair || "—")} ${E(t.side)}</div><b class="${cls(t.pnl)}">${m2(t.pnl)}</b></div>`).join("")}</div>` : ""}
      <div class="dlg-actions"><button class="danger ghost" id="pbdDel">Delete</button><button id="pbdEdit" class="primary">Edit</button></div>`;
    q("pbdDlg").showModal(); q("pbdX").onclick = () => q("pbdDlg").close(); q("pbdEdit").onclick = () => { q("pbdDlg").close(); editPb(id); };
    q("pbdDel").onclick = async () => { if (await P.confirm(`Delete "${p.name}"? Trades already tagged with it keep their tag.`, { ok: "Delete", danger: true, title: "Delete strategy" })) { P.ext().playbook = pbX().filter((k) => k.id !== id); persist(); q("pbdDlg").close(); P.rPlaybook(); CPX.fillSetups && CPX.fillSetups(); } };
  };
  const editPb = (id) => {
    const p = id ? pbX().find((k) => k.id === id) : null; pbEdit = id || null; pbImg = p ? p.img : "";
    q("pbeTitle").textContent = p ? "Edit strategy" : "New strategy";
    [["name", "name"], ["cat", "cat"], ["desc", "desc"], ["entry", "entry"], ["exit", "exit"], ["risk", "risk"], ["rules", "rules"], ["notes", "notes"]].forEach(([i, k]) => { q("pbe_" + i).value = p ? p[k] || "" : ""; });
    q("pbeImg").innerHTML = pbImg ? `<img class="pbimg" src="${pbImg}" alt=""><button class="ghost" data-i="rm">Remove picture</button>` : ""; q("pbeDlg").showModal(); q("pbe_name").focus();
  };
  P.mountPlaybook = () => {
    const v = q("p-pb"); if (!v || v.dataset.m2) return; v.dataset.m2 = "1";
    v.innerHTML = `<div class="card"><div class="card-h"><h3>Your strategies</h3><button class="primary" id="pbNew">＋ New strategy</button></div><div class="hint">Your personal strategy library. Tag trades with a strategy (Journal, Trades page) to see how each one performs.</div><div class="pbgrid" id="pbCards"></div></div>`;
    document.body.insertAdjacentHTML("beforeend", `<dialog id="pbdDlg" class="wide"><div id="pbdBody"></div></dialog>
      <dialog id="pbeDlg" class="wide"><h3 id="pbeTitle"></h3><div class="row2"><div><label for="pbe_name">Name</label><input id="pbe_name" maxlength="30"></div><div><label for="pbe_cat">Category</label><select id="pbe_cat"><option value="">—</option>${PCAT.map((c) => `<option>${c}</option>`).join("")}</select></div></div>
        <label for="pbe_desc">Description</label><textarea id="pbe_desc" maxlength="400"></textarea><label for="pbe_entry">Entry conditions</label><textarea id="pbe_entry" maxlength="500"></textarea><label for="pbe_exit">Exit conditions</label><textarea id="pbe_exit" maxlength="500"></textarea><label for="pbe_risk">Risk rules</label><textarea id="pbe_risk" maxlength="500"></textarea><label for="pbe_rules">Checklist / rules</label><textarea id="pbe_rules" maxlength="500"></textarea><label for="pbe_notes">Notes</label><textarea id="pbe_notes" maxlength="800"></textarea>
        <label>Picture (optional)</label><div id="pbeImg"></div><div class="actions"><button id="pbeAddImg">🖼 Add picture</button><input type="file" id="pbeFile" accept="image/*" style="display:none"></div>
        <div class="dlg-actions"><button id="pbeCancel">Cancel</button><button class="primary" id="pbeSave">Save strategy</button></div></dialog>`);
    q("pbNew").onclick = () => editPb(null); q("pbCards").addEventListener("click", (e) => { const c = e.target.closest("[data-pb]"); if (c) showPb(c.dataset.pb); }); q("pbCards").addEventListener("keydown", (e) => { if (e.key === "Enter") { const c = e.target.closest("[data-pb]"); if (c) showPb(c.dataset.pb); } });
    q("pbeCancel").onclick = () => q("pbeDlg").close(); q("pbeAddImg").onclick = () => q("pbeFile").click();
    q("pbeFile").onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { pbImg = await downscale(f, 900, 0.6); if (pbImg.length > 150000) pbImg = await downscale(f, 600, 0.5); if (pbImg.length > 150000) { pbImg = ""; toast("Picture is too large"); } } catch (er) { toast("Couldn't read that picture"); } q("pbeImg").innerHTML = pbImg ? `<img class="pbimg" src="${pbImg}" alt=""><button class="ghost" data-i="rm">Remove picture</button>` : ""; e.target.value = ""; };
    q("pbeImg").onclick = (e) => { if (e.target.dataset.i === "rm") { pbImg = ""; q("pbeImg").innerHTML = ""; } };
    q("pbeSave").onclick = async () => { const name = q("pbe_name").value.trim().slice(0, 30); if (!name) { toast("Give the strategy a name"); return; } const L = pbX(); if (L.some((k) => k.id !== pbEdit && k.name.toLowerCase() === name.toLowerCase())) { toast("You already have a strategy with that name"); return; }
      const rec = { name, cat: q("pbe_cat").value, desc: q("pbe_desc").value.slice(0, 400), entry: q("pbe_entry").value.slice(0, 500), exit: q("pbe_exit").value.slice(0, 500), risk: q("pbe_risk").value.slice(0, 500), rules: q("pbe_rules").value.slice(0, 500), notes: q("pbe_notes").value.slice(0, 800), img: pbImg };
      if (pbEdit) { const old = L.find((k) => k.id === pbEdit); if (old.name !== name) { const used = stratStats(old.name).n; if (used && await P.confirm(`Also rename the strategy tag on ${used} existing trade(s)?`, { ok: "Rename tags", cancel: "Keep old tags", title: "Rename strategy", tone: "info" })) Object.keys(db.records).forEach((d) => db.records[d].trades.forEach((t) => { if (t.strat === old.name) t.strat = name; })); } Object.assign(old, rec); }
      else { if (L.length >= 40) { toast("Strategy limit reached"); return; } L.push(Object.assign({ id: Math.random().toString(36).slice(2, 8) }, rec)); }
      persist(); q("pbeDlg").close(); P.rPlaybook(); CPX.fillSetups && CPX.fillSetups(); toast("Strategy saved"); P.scan(); };
  };

  /* ============ Risk Lab additions ============ */
  const RCK = ["I know my maximum loss for today", "My stop-loss is set before entry", "Risk per trade is within my limit", "Position size was calculated, not guessed", "Reward is worth the risk (R:R checked)", "No trade right after a loss to 'win it back'"];
  const rck = () => { try { return JSON.parse(localStorage.getItem("cp_rck_" + P.today()) || "[]"); } catch (e) { return []; } };
  P.drawRiskExtra = () => {
    const el = q("rxBox"); if (!el) return;
    const T = []; Object.keys(db.records).forEach((d) => db.records[d].trades.forEach((t) => T.push(t))); const lo = T.filter((t) => t.pnl < 0), S = db.settings, br = Object.values(db.records).filter((r) => S.dailyLossLimit > 0 && r.loss > S.dailyLossLimit).length;
    const mt = {}; T.forEach((t) => { if (t.tag) mt[t.tag] = (mt[t.tag] || 0) + 1; }); const top = Object.entries(mt).sort((a, b) => b[1] - a[1]).slice(0, 3);
    q("rxHist").innerHTML = T.length ? `<div class="sumrow"><div><b>${lo.length ? m2(-(lo.reduce((s, t) => s + t.pnl, 0) / lo.length)) : "—"}</b><small>average losing trade</small></div><div><b>${lo.length ? m2(Math.min(...lo.map((t) => t.pnl))) : "—"}</b><small>largest loss</small></div><div><b>${S.dailyLossLimit > 0 ? br : "—"}</b><small>daily-limit breaches</small></div><div><b>${T.filter((t) => t.sl).length}/${T.length}</b><small>trades with a recorded stop-loss</small></div></div>${top.length ? `<div class="hint">Most common tags: ${top.map(([k, n]) => `${E(k)} (${n})`).join(", ")}</div>` : ""}` : '<div class="hint">Record trades to see historical risk statistics.</div>';
    const on = rck(); q("rxCheck").innerHTML = RCK.map((t, i) => `<label class="rule"><input type="checkbox" data-rk="${i}" ${on.includes(i) ? "checked" : ""}> ${E(t)}</label>`).join(""); q("rxCkN").textContent = `${on.length}/${RCK.length} today`;
  };
  const rrCalc = () => { const e = +q("rrE").value, s = +q("rrS").value, t = +q("rrT").value, side = q("rrSide").value; if (![e, s, t].every((x) => x > 0)) { q("rrOut").innerHTML = '<div class="hint">Enter entry, stop-loss and take-profit prices.</div>'; return; }
    const risk = side === "Buy" ? e - s : s - e, rew = side === "Buy" ? t - e : e - t; if (risk <= 0 || rew <= 0) { q("rrOut").innerHTML = '<div class="status warn">Check your levels: for a ' + side.toLowerCase() + ", the stop must be on the losing side and the target on the winning side.</div>"; return; }
    const rr = rew / risk; q("rrOut").innerHTML = `<div class="out"><div><span>Risk distance</span><strong>${risk.toFixed(5).replace(/0+$/, "").replace(/\.$/, "")}</strong></div><div><span>Reward distance</span><strong>${rew.toFixed(5).replace(/0+$/, "").replace(/\.$/, "")}</strong></div><div><span>Reward : risk</span><strong>1 : ${rr.toFixed(2)}</strong></div><div><span>Break-even win rate</span><strong>${(100 / (1 + rr)).toFixed(1)}%</strong></div></div>`; };
  P.mountRisk = () => {
    const pnl = q("p-risklab"); if (!pnl || q("rxBox")) return; const d = document.createElement("div"); d.id = "rxBox";
    d.innerHTML = `<div class="g2" style="margin-top:16px"><div class="card"><h3>Risk / reward & levels</h3><div class="hint">Enter any three prices to check the stop, target and ratio before you trade.</div><div class="row3" style="grid-template-columns:1fr 1fr 1fr 1fr"><div><label for="rrSide">Side</label><select id="rrSide"><option>Buy</option><option>Sell</option></select></div><div><label for="rrE">Entry</label><input id="rrE" type="number" step="any"></div><div><label for="rrS">Stop-loss</label><input id="rrS" type="number" step="any"></div><div><label for="rrT">Take-profit</label><input id="rrT" type="number" step="any"></div></div><div id="rrOut"></div></div>
      <div class="card"><div class="card-h"><h3>Risk-management checklist</h3><span class="hint" id="rxCkN"></span></div><div id="rxCheck"></div></div></div><div class="card" style="margin-top:16px"><h3>Your historical risk statistics</h3><div id="rxHist"></div></div>`;
    pnl.appendChild(d); ["rrSide", "rrE", "rrS", "rrT"].forEach((i) => q(i).addEventListener("input", rrCalc)); rrCalc();
    q("rxCheck").addEventListener("change", (e) => { const i = e.target.dataset.rk; if (i === undefined) return; let on = rck(); on = e.target.checked ? [...new Set([...on, +i])] : on.filter((x) => x !== +i); try { localStorage.setItem("cp_rck_" + P.today(), JSON.stringify(on)); } catch (er) { /* ignore */ } q("rxCkN").textContent = `${on.length}/${RCK.length} today`; if (on.length === RCK.length) { toast("Risk checklist complete"); P.sfx("success"); } });
  };

  /* ============ Journal: structured fields + history ============ */
  const JF = ["sess", "mkt", "prep", "mist", "lesson", "review"], JID = { sess: "jSess", mkt: "jMkt", prep: "jPrep", mist: "jMist", lesson: "jLesson", review: "jReview" };
  P.jfill = () => { JF.forEach((k) => { const el = q(JID[k]); if (el) el.value = draft[k] || ""; }); P.jhist(); };
  P.jbind = () => { JF.forEach((k) => { const el = q(JID[k]); if (el) el.addEventListener("input", () => { draft[k] = el.value; markDirty(); }); });
    ["jhQ", "jhRes", "jhPair", "jhFrom", "jhTo"].forEach((i) => q(i) && q(i).addEventListener("input", () => P.jhist()));
    q("jhList").addEventListener("click", (e) => { const b = e.target.closest("[data-od]"); if (b) openDay(+b.dataset.od); }); };
  P.jhist = () => {
    const box = q("jhList"); if (!box) return; const k = (q("jhQ").value || "").trim().toLowerCase(), res = q("jhRes").value, pair = q("jhPair").value, a = q("jhFrom").value, b = q("jhTo").value;
    const pairs = new Set(); Object.values(db.records).forEach((r) => r.trades.forEach((t) => t.pair && pairs.add(t.pair))); const cur = q("jhPair").value; q("jhPair").innerHTML = '<option value="">All instruments</option>' + [...pairs].sort().map((p) => `<option ${p === cur ? "selected" : ""}>${E(p)}</option>`).join("");
    const rows = Object.keys(db.records).map(Number).sort((x, y) => y - x).map((d) => ({ d, r: db.records[d], date: db.records[d].date || dayDate(d) })).filter(({ r, date }) => { const n = netOf(r);
      if (res === "win" && !(n > 0)) return false; if (res === "loss" && !(n < 0)) return false; if (res === "flat" && n !== 0) return false; if (pair && !r.trades.some((t) => t.pair === pair)) return false; if (a && date < a) return false; if (b && date > b) return false;
      if (k && !`${r.note} ${r.prep || ""} ${r.mist || ""} ${r.lesson || ""} ${r.review || ""} ${r.mkt || ""} ${r.trades.map((t) => t.pair + " " + t.strat + " " + t.note).join(" ")}`.toLowerCase().includes(k)) return false; return true; });
    box.innerHTML = rows.length ? rows.slice(0, 40).map(({ d, r, date }) => `<div class="hist"><div style="min-width:0"><b>Day ${d} · ${E(date)}</b> <span class="${cls(netOf(r))}">${PRIV ? "••••" : moneyS(netOf(r))}</span>${r.sess ? ` <span class="chip">${E(r.sess)}</span>` : ""}<div class="hint" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${E((r.lesson || r.review || r.note || "No notes").slice(0, 120))}</div></div><button data-od="${d}">Open</button></div>`).join("") : '<div class="hint" style="padding:8px 0">No journal days match these filters.</div>';
  };
  P.mountJournal = () => {
    const v = q("v-journal"); if (!v || q("jhList")) return;
    const note = q("jNote"); if (note) note.insertAdjacentHTML("afterend", `<div id="jx" class="jx"><div class="row2"><div><label for="jSess">Trading session</label><select id="jSess"><option value="">—</option><option>Asia</option><option>London</option><option>New York</option><option>London + New York</option><option>Outside sessions</option></select></div><div><label for="jMkt">Market conditions</label><input id="jMkt" maxlength="60" placeholder="e.g. trending, news day, choppy"></div></div>
      <label for="jPrep">Trading preparation</label><textarea id="jPrep" maxlength="300" placeholder="Levels, plan and bias before the session…"></textarea><label for="jMist">Mistakes made</label><textarea id="jMist" maxlength="300" placeholder="What went against your rules?"></textarea><label for="jLesson">Lesson learned</label><textarea id="jLesson" maxlength="300" placeholder="Your biggest lesson today (10+ characters)"></textarea><label for="jReview">End-of-day review</label><textarea id="jReview" maxlength="400" placeholder="How did the day go overall?"></textarea></div>`);
    const card = document.createElement("div"); card.className = "card"; card.style.marginTop = "16px";
    card.innerHTML = `<div class="card-h"><h3>Journal history</h3><span class="hint">Search and filter every saved day</span></div><div class="tr-tools" style="grid-template-columns:2fr 1fr 1fr"><input id="jhQ" placeholder="Search notes, lessons, strategies…" aria-label="Search journal"><select id="jhRes" aria-label="Result"><option value="">All results</option><option value="win">Profit days</option><option value="loss">Loss days</option><option value="flat">Flat days</option></select><select id="jhPair" aria-label="Instrument"></select></div><div class="row2"><div><label for="jhFrom">From</label><input type="date" id="jhFrom"></div><div><label for="jhTo">To</label><input type="date" id="jhTo"></div></div><div id="jhList" style="margin-top:8px"></div>`;
    v.appendChild(card); P.jbind();
  };

  /* ============ Trade extras: richer dialog fields + entry/exit pictures ============ */
  const TX = { shotE: "", shotX: "" };
  P.txFill = (t) => { ["ep", "xp", "sl", "tp"].forEach((k) => { const e = q("tx_" + k); if (e) e.value = t && t[k] ? t[k] : ""; }); q("tx_sess").value = (t && t.sess) || ""; q("tx_exq").value = (t && t.exq) || ""; q("tx_emo").value = (t && t.emo) || ""; TX.shotE = (t && t.shotE) || ""; TX.shotX = (t && t.shotX) || ""; P.txShots();
    const r = t && t.ep && t.sl && t.tp ? Math.abs(t.tp - t.ep) / Math.abs(t.ep - t.sl) : 0; q("tx_rr").textContent = r && Number.isFinite(r) ? `Planned reward : risk 1 : ${r.toFixed(2)}` : ""; };
  P.txRead = () => ({ ep: Math.max(0, +q("tx_ep").value || 0), xp: Math.max(0, +q("tx_xp").value || 0), sl: Math.max(0, +q("tx_sl").value || 0), tp: Math.max(0, +q("tx_tp").value || 0), sess: q("tx_sess").value, exq: +q("tx_exq").value || 0, emo: q("tx_emo").value, shotE: TX.shotE, shotX: TX.shotX });
  P.txShots = () => { q("tx_shots").innerHTML = [["shotE", "Entry"], ["shotX", "Exit"]].map(([k, n]) => `<div class="txs"><b>${n} screenshot</b>${TX[k] ? `<img class="pbimg" src="${TX[k]}" alt="${n} screenshot"><button class="ghost" data-tx="rm" data-k="${k}">Remove</button>` : `<button data-tx="add" data-k="${k}">🖼 Add ${n.toLowerCase()}</button>`}</div>`).join(""); };
  P.mountTrade = () => {
    const d = q("trDlg"); if (!d || q("tx_box")) return; const anchor = q("trNote").previousElementSibling ? q("trStrat") : q("trNote");
    const box = document.createElement("div"); box.id = "tx_box";
    box.innerHTML = `<details class="txd"><summary>More details: prices, session, execution & screenshots</summary><div class="row3" style="grid-template-columns:repeat(4,1fr)"><div><label for="tx_ep">Entry price</label><input id="tx_ep" type="number" step="any"></div><div><label for="tx_xp">Exit price</label><input id="tx_xp" type="number" step="any"></div><div><label for="tx_sl">Stop-loss</label><input id="tx_sl" type="number" step="any"></div><div><label for="tx_tp">Take-profit</label><input id="tx_tp" type="number" step="any"></div></div><div class="hint" id="tx_rr"></div>
      <div class="row3" style="grid-template-columns:repeat(3,1fr)"><div><label for="tx_sess">Session</label><select id="tx_sess" style="width:100%"><option value="">—</option><option>Asia</option><option>London</option><option>New York</option><option>Overlap</option><option>Other</option></select></div><div><label for="tx_exq">Execution quality</label><select id="tx_exq" style="width:100%"><option value="">—</option><option value="5">5 · Excellent</option><option value="4">4 · Good</option><option value="3">3 · Okay</option><option value="2">2 · Poor</option><option value="1">1 · Very poor</option></select></div><div><label for="tx_emo">Emotional state</label><select id="tx_emo" style="width:100%"><option value="">—</option><option>Calm</option><option>Confident</option><option>Anxious</option><option>Fearful</option><option>Greedy</option><option>Frustrated</option><option>Bored</option></select></div></div>
      <div class="row2" id="tx_shots"></div><input type="file" id="tx_file" accept="image/*" style="display:none"></details>`;
    anchor.after(box); let which = "";
    q("tx_shots").addEventListener("click", (e) => { const b = e.target.closest("[data-tx]"); if (!b) return; if (b.dataset.tx === "rm") { TX[b.dataset.k] = ""; P.txShots(); } else { which = b.dataset.k; q("tx_file").click(); } });
    q("tx_file").onchange = async (e) => { const f = e.target.files[0]; e.target.value = ""; if (!f || !which) return; try { let u = await downscale(f, 760, 0.55); if (u.length > 140000) u = await downscale(f, 520, 0.45); if (u.length > 140000) { toast("Picture is too large"); return; } TX[which] = u; P.txShots(); } catch (er) { toast("Couldn't read that picture"); } };
  };
  P.stratFilter = () => { const s = q("trSF"); if (!s) return; const cur = s.value, set = new Set(pbX().map((p) => p.name)); Object.values(db.records).forEach((r) => r.trades.forEach((t) => t.strat && set.add(t.strat))); s.innerHTML = '<option value="">All strategies</option>' + [...set].sort().map((n) => `<option ${n === cur ? "selected" : ""}>${E(n)}</option>`).join(""); };
})();

"use strict";
/* CentPips Premium (part 6): PIN keypad lock screen */
window.LKP = (function () {
  const q = (id) => document.getElementById(id);
  const L = { pin: "", forcePass: false, busy: false };
  const kind = () => { try { return localStorage.getItem("cp_lk_" + PID) === "pin" ? "pin" : "pass"; } catch (e) { return "pass"; } };
  const mode = () => (kind() === "pin" && !L.forcePass ? "pin" : "pass");
  const dots = () => { const d = q("padDots"); if (d) [...d.children].forEach((i, n) => i.classList.toggle("on", n < L.pin.length)); };
  L.setKind = (pw) => { try { localStorage.setItem("cp_lk_" + PID, /^\d{6}$/.test(String(pw)) ? "pin" : "pass"); } catch (e) { /* ignore */ } };
  L.show = () => {
    const el = q("lock"); if (!el) return; L.pin = ""; dots(); const m = mode(); el.classList.toggle("lock-pin", m === "pin");
    q("lockTitle").textContent = m === "pin" ? "Enter PIN to proceed" : "Unlock CentPipsTracker";
    q("lockForgot").textContent = m === "pin" ? "Forgot PIN?" : "Forgot password?";
    const sw = q("lockMode"); sw.style.display = kind() === "pin" ? "" : "none"; sw.textContent = m === "pin" ? "Use password instead" : "Use PIN keypad";
    const bk = q("padBio"); bk.style.visibility = "hidden"; Promise.resolve(BIO.has() ? BIO.avail() : false).then((ok) => { bk.style.visibility = ok ? "visible" : "hidden"; });
  };
  L.key = (d) => { if (L.busy || Date.now() < SEC.disabledUntil || L.pin.length >= 6) return; L.pin += d; dots(); if (window.CPP) CPP.haptic(10); if (L.pin.length === 6) { q("lockPw").value = L.pin; L.busy = true; Promise.resolve(submitLock()).finally(() => { L.busy = false; if (q("lockPw").value === "") { L.pin = ""; dots(); } }); } };
  L.back = () => { if (L.busy) return; L.pin = L.pin.slice(0, -1); dots(); };
  L.fail = () => { if (mode() === "pin") { q("lockErr").textContent = "Wrong PIN. Try again."; const p = q("padDots"); p.classList.remove("shake"); void p.offsetWidth; p.classList.add("shake"); if (navigator.vibrate) { try { navigator.vibrate(60); } catch (e) { /* ignore */ } } } L.pin = ""; dots(); };
  L.ok = (pw) => { L.setKind(pw); L.forcePass = false; L.pin = ""; };
  window.CPP = window.CPP || {};
  CPP.mountLockPad = () => {
    const pad = q("lockPad"); if (!pad || pad.dataset.m) return; pad.dataset.m = "1";
    q("padDots").innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i>";
    const fp = '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 11v3.5c0 2-.5 3.6-1.6 5"/><path d="M8.6 18.3c.7-1.3 1-2.8 1-4.3v-1a2.4 2.4 0 014.8 0v1.4c0 1.5.3 3 .9 4.3"/><path d="M5.6 16.5c.5-1.1.7-2.2.7-3.5V12a5.7 5.7 0 0111.4 0v.6c0 1.6.3 3.1 1 4.6"/><path d="M4 9.5A8.5 8.5 0 0112 4a8.5 8.5 0 018 5.5"/><path d="M16.5 19.5c.4-.7.7-1.5.9-2.3"/></svg>';
    const bs = '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 5h10a2 2 0 012 2v10a2 2 0 01-2 2H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/></svg>';
    pad.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-k="${n}" aria-label="${n}">${n}</button>`).join("") + `<button type="button" id="padBio" aria-label="Use fingerprint" style="visibility:hidden">${fp}</button><button type="button" data-k="0" aria-label="0">0</button><button type="button" id="padBack" aria-label="Delete">${bs}</button>`;
    pad.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.k !== undefined) L.key(b.dataset.k); else if (b.id === "padBack") L.back(); else if (b.id === "padBio") q("lockBio").click(); });
    q("lockMode").onclick = () => { L.forcePass = !L.forcePass; L.show(); if (L.forcePass) setTimeout(() => q("lockPw").focus(), 30); };
    document.addEventListener("keydown", (e) => { if (!document.body.classList.contains("locked") || mode() !== "pin") return; if (/^\d$/.test(e.key)) L.key(e.key); else if (e.key === "Backspace") L.back(); });
  };
  return L;
})();

"use strict";
/* CentPips Premium (part 7): Exness / MetaTrader live tracking via a local connector file (no passwords, no internet) */
(function () {
  const P = window.CPP, q = P.q, E = P.E;
  const K = { path: "cp_mt_path", auto: "cp_mt_auto", mtime: "cp_mt_mtime", log: "cp_mt_log", name: "cp_mt_name" };
  const ls = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const lset = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } };
  const host = () => (window.cpHost && window.cpHost.mt) || null;
  const log = (m) => { let a = []; try { a = JSON.parse(ls(K.log, "[]")); } catch (e) { /* ignore */ } a.unshift(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " · " + m); lset(K.log, JSON.stringify(a.slice(0, 6))); };
  P.exFound = [];
  P.exSync = async (manual) => {
    const h = host(), path = ls(K.path, ""); if (!h || !path || !db || document.body.classList.contains("locked")) return;
    let r = null; try { r = await h.read(path); } catch (e) { r = null; }
    if (!r) { if (manual) { toast("Couldn't read the connector file. Is the terminal running the connector?"); log("Could not read the file"); P.drawExness(); } return; }
    if (!manual && String(r.mtime) === ls(K.mtime, "")) return;
    let tr = []; try { tr = parseBroker(tableRows(r.text)); } catch (e) { tr = []; }
    const rows = annotateImport(tr), fresh = rows.filter((x) => x.st === "new"), manualDays = rows.filter((x) => x.st === "manual").length;
    if (fresh.some((x) => dirty && x.d === selected)) { if (manual) toast("Save or discard the open Journal day first, then sync again"); return; }
    lset(K.mtime, String(r.mtime));
    let added = 0; const touched = new Set();
    fresh.forEach((t) => { const rec = ensureRec(t.d); if (rec.trades.length >= 200) return; rec.trades.push({ pair: t.pair, side: t.side, lots: +t.lots.toFixed(2), pnl: t.pnl, note: "", setup: "", tag: "", strat: "", hr: t.hr, src: "mt", tk: t.key, tm: String(t.time || "").slice(0, 19) }); touched.add(t.d); added++; });
    touched.forEach((d) => recalc(db.records[d]));
    if (added) { persist(); loadDraft(); renderAll(); P.nt.add("journal", "Trades synced", added + " new trade(s) from your trading terminal", "trades"); toast(added + " new trade(s) synced"); P.sfx("success"); }
    log((added ? added + " new trade(s) imported" : "No new trades") + (manualDays ? ` · ${manualDays} skipped (days with manual totals)` : "") + ` · ${tr.length} closed trades in file`);
    if (typeof view !== "undefined" && view === "goals" && P.gtab === "ex") P.drawExness();
  };
  setInterval(() => { if (host() && ls(K.auto, "0") === "1" && ls(K.path, "")) P.exSync(false); }, 30000);
  P.drawExness = () => {
    const box = q("p-ex"); if (!box) return; const h = host(), path = ls(K.path, ""), auto = ls(K.auto, "0") === "1";
    let logs = []; try { logs = JSON.parse(ls(K.log, "[]")); } catch (e) { /* ignore */ }
    const steps = `<ol class="steps"><li><b>Install the connector.</b> It's a tiny script (CentPipsSync) for MetaTrader 5 or 4 that writes your <i>closed</i> trades to a file on your PC. It never connects to the internet and never needs your password.</li>
      <li>In MetaTrader open <b>MetaEditor</b> (press F4), open <b>CentPipsSync</b> from <i>Experts</i>, press <b>F7</b> (Compile).</li>
      <li>Back in the terminal drag <b>CentPipsSync</b> from the Navigator onto any chart and tick <b>Allow Algo Trading</b> (press the Algo Trading button).</li>
      <li>MT4 only: in <i>Account History</i> right-click → <b>All History</b> once, so MT4 loads your full history.</li>
      <li>Come back here: <b>Find terminal</b>, choose your Exness account, then <b>Connect</b> and turn on <b>Auto-sync</b>.</li></ol>`;
    if (!h) {
      box.innerHTML = `<div class="card"><div class="card-h"><h3>Exness live tracking</h3><span class="chip">Windows app</span></div><div class="hint">Live tracking reads a file written by your MetaTrader terminal, so it works in the <b>Windows app</b> on the same PC as MT4/MT5. A phone can't run MetaTrader connectors.</div>${steps}
        <div class="hint" style="margin-top:10px">On this device you can still bring trades in by hand: save the connector, run it on your PC, copy the <b>centpips_trades_&lt;account&gt;.csv</b> file here and import it.</div>
        <div class="actions"><button data-ex="save5">Save MT5 connector</button><button data-ex="save4">Save MT4 connector</button><button class="primary" data-ex="pickfile">Import a connector CSV…</button><input type="file" id="exFile" accept=".csv,.txt" style="display:none"></div></div>`;
    } else {
      const acc = P.exFound.length ? P.exFound.map((f) => `<label class="exacc"><input type="radio" name="exacc" value="${E(f.path)}" ${f.path === path ? "checked" : ""}><span><b>Account ${E(f.account)}</b><small>updated ${E(new Date(f.mtime).toLocaleString())}</small></span></label>`).join("") : '<div class="hint">No connector files found yet. Install the connector, run it in the terminal, then scan again.</div>';
      box.innerHTML = `<div class="card"><div class="card-h"><h3>Exness live tracking</h3><span class="chip ${path ? "good" : ""}">${path ? "Connected" : "Not connected"}</span></div>
        <div class="hint">Your closed trades from MetaTrader 5/4 (Exness or any broker) appear here automatically, about every 30 seconds while the terminal and this app are open. Open trades show up once they close.</div>${steps}
        <div class="actions"><button class="primary" data-ex="install">1 · Install connector</button><button data-ex="find">2 · Find terminal</button><button data-ex="pick">Choose file…</button></div><div id="exAcc" style="margin-top:10px">${acc}</div></div>
        <div class="card" style="margin-top:16px"><div class="card-h"><h3>Sync</h3></div><div class="hint">${path ? "File: " + E(ls(K.name, path)) : "Pick an account above, then press Connect."}</div>
        <label class="swrow"><span>Auto-sync every 30 seconds</span><input type="checkbox" id="exAuto" ${auto ? "checked" : ""} ${path ? "" : "disabled"}></label>
        <div class="actions"><button class="primary" data-ex="connect">Connect selected account</button><button data-ex="sync" ${path ? "" : "disabled"}>Sync now</button><button data-ex="off" class="ghost" ${path ? "" : "disabled"}>Disconnect</button></div>
        <div class="exlog">${logs.length ? logs.map((l) => `<div>${E(l)}</div>`).join("") : '<div class="hint">Sync activity will be listed here.</div>'}</div>
        <div class="hint" style="margin-top:8px">Trades are matched by ticket number, so syncing twice or also importing a report never creates duplicates. Trades outside your challenge dates are ignored; days where you typed manual totals are left alone.</div></div>`;
    }
    P.exBind();
  };
  P.exBind = () => {
    const box = q("p-ex"); if (!box || box.dataset.b) return; box.dataset.b = "1";
    box.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-ex]"); if (!b) return; const a = b.dataset.ex, h = host();
      if (a === "install") { const r = h ? await h.install() : null; if (r && r.ok) { P.dialog({ tone: "success", title: "Connector installed", body: "Copied CentPipsSync to:\n" + r.dirs.join("\n") + "\n\nNow open MetaEditor (F4), open CentPipsSync from Experts and press F7 to compile." }); } else P.dialog({ tone: "warning", title: "MetaTrader not found", body: "I couldn't find a MetaTrader data folder. Open MT5 or MT4 once, then try again, or use File → Open Data Folder in MetaTrader and copy the connector into MQL5\\Experts (or MQL4\\Experts) yourself." }); }
      else if (a === "find") { const r = h ? await h.find() : []; P.exFound = r || []; if (!P.exFound.length) toast("No connector file yet. Run the connector in the terminal first"); P.drawExness(); }
      else if (a === "pick") { const r = h ? await h.pick() : null; if (r) { P.exFound = [r].concat(P.exFound.filter((f) => f.path !== r.path)); lset(K.path, r.path); lset(K.name, r.name); lset(K.mtime, ""); log("Connected to " + r.name); P.drawExness(); P.exSync(true); } }
      else if (a === "connect") { const c = box.querySelector('input[name="exacc"]:checked'); if (!c) { toast("Pick an account first"); return; } const f = P.exFound.find((x) => x.path === c.value); lset(K.path, c.value); lset(K.name, f ? "Account " + f.account : c.value); lset(K.mtime, ""); log("Connected to " + (f ? "account " + f.account : "file")); await P.exSync(true); P.drawExness(); }
      else if (a === "sync") P.exSync(true); else if (a === "off") { lset(K.path, ""); lset(K.auto, "0"); log("Disconnected"); P.drawExness(); }
      else if (a === "save5" || a === "save4") { try { const r = await fetch("connector/CentPipsSync." + (a === "save5" ? "mq5" : "mq4")); download("CentPipsSync." + (a === "save5" ? "mq5" : "mq4"), await r.text(), "text/plain"); } catch (er) { P.alert("Couldn't save the connector file."); } }
      else if (a === "pickfile") q("exFile").click();
    });
    box.addEventListener("change", (e) => { if (e.target.id === "exAuto") { lset(K.auto, e.target.checked ? "1" : "0"); log(e.target.checked ? "Auto-sync on" : "Auto-sync off"); P.drawExness(); } else if (e.target.id === "exFile") { const f = e.target.files[0]; e.target.value = ""; if (f) importBroker(f); } });
  };
})();

"use strict";
/* CentPips Premium (part 5): wiring into the app */
function imgOk(s) { return typeof s === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) && s.length < 150000 ? s : ""; }
(function () {
  const P = window.CPP;
  const mount0 = CPX.mount;
  CPX.mount = function () {
    mount0();
    P.mountCore(); P.mountDash(); P.mountGoals(); P.mountSettingsHub(); P.mountLab(); P.mountPlaybook(); P.mountRisk(); P.mountJournal(); P.mountTrade(); P.mountAppearance(); P.mountLockPad && P.mountLockPad();
    CPX.fillSetups && CPX.fillSetups();
  };
  const st0 = CPX.showTab;
  CPX.showTab = (t) => { st0(t); if (t === "risklab") { P.visit("risklab"); P.drawRiskExtra(); } };
  P.afterSave = () => { P.scan(); P.syncNative(); P.bell(); };
  P.afterLoad = () => {
    P.applyUi(); P.bell(); P.scan(); P.syncNative(); P.remTick();
    setInterval(P.remTick, 20000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { P.remTick(); P.syncNative(); P.bell(); } });
  };
  P.onBackup = () => { try { localStorage.setItem("cp_lastbackup", P.today()); } catch (e) { /* ignore */ } P.syncNative(); };
  // premium confirm: picks a danger style for destructive wording
  window.uiConfirm = (m, o) => { const danger = /delete|erase|permanent|clear|wipe/i.test(m); return P.confirm(m, Object.assign({ danger, ok: danger ? "Yes, continue" : "Continue", title: danger ? "Please confirm" : "Are you sure?" }, o || {})); };
  window.uiChoice = async (title, body, yes, no) => (await P.dialog({ tone: "info", title, body, cancelKey: "no", actions: [{ k: "no", label: no }, { k: "yes", label: yes, primary: true }] })) === "yes";
})();

/* routes that moved into tabs, plus chart-bubble clean-up (touch screens never "leave" a chart) */
(function () {
  const P = window.CPP;
  P.alias = (v) => { if (v === "playbook") { P.gtab = "pb"; return "goals"; } if (v === "sounds") { P.stab = "snd"; return "settings"; } if (v === "goals" && P.wantEx) { P.gtab = "ex"; P.wantEx = false; } return v; };
  const hide = () => { const t = document.getElementById("tip"); if (t) t.style.display = "none"; };
  P.hideTip = hide;
  document.addEventListener("scroll", hide, true); window.addEventListener("resize", hide); window.addEventListener("blur", hide);
  document.addEventListener("touchstart", (e) => { if (!e.target.closest || !e.target.closest("canvas")) hide(); }, { passive: true });
  document.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" && (!e.target.closest || !e.target.closest("canvas"))) hide(); }, { passive: true });
  document.addEventListener("keydown", hide);
})();
