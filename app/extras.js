"use strict";
/* CentPips extras: Sessions, Playbook, Goals, Risk Lab, Security, command palette.
   Loaded BEFORE app.js; the hooks it exposes are merged in by app.js. All functions use
   the app's globals (db, $, esc, num, money, stats, persist, toast ...) lazily at call time. */
(function () {
  const X = (window.CPX = { views: [], panels: {}, tab: "calc", render: {}, icons: {}, titles: {}, ext0: () => ({ goal: 0, goalLabel: "", playbook: [] }) });
  const q = (id) => document.getElementById(id);
  const E = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const N0 = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
  const pad = (n) => String(n).padStart(2, "0");
  const pal = () => { const s = getComputedStyle(document.documentElement), g = (k) => s.getPropertyValue(k).trim(); return { text: g("--text"), muted: g("--muted"), line: g("--line"), accent: g("--accent2"), green: g("--green"), red: g("--red"), amber: g("--amber"), panel: g("--panel2") }; };
  const fmt = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString(undefined, { minimumFractionDigits: d, maximumFractionDigits: d }) : "—");
  const out = (rows) => rows.map(([a, b, c]) => `<div><span>${a}</span><strong class="${c || ""}">${b}</strong></div>`).join("");

  function reg(id, title, icon, short, at, sub, iconSvg, html, render, primary) {
    if (id === "sessions" || id === "risklab" || id === "playbook") { X.panels[id] = { html, render }; return; }  // shown as tabs inside Tools
    X.views.push({ id, title, icon, short, at, primary: !!primary, html });
    X.render[id] = render; X.icons[icon] = iconSvg; X.titles[id] = [title, sub];
  }

  /* ---------- persisted extras (db.ext) ---------- */
  X.cleanExt = (e) => {
    const o = X.ext0(); if (!e || typeof e !== "object") return o;
    if (N0(e.goal) >= 0) o.goal = Math.min(1e9, N0(e.goal));
    if (typeof e.goalLabel === "string") o.goalLabel = e.goalLabel.slice(0, 40);
    if (Array.isArray(e.playbook)) o.playbook = e.playbook.slice(0, 40).map((p) => ({ id: String(p.id || Math.random().toString(36).slice(2, 8)).replace(/[^\w-]/g, "").slice(0, 12) || "x", name: String(p.name || "").trim().slice(0, 30), rules: String(p.rules || "").slice(0, 500) })).filter((p) => p.name);
    return o;
  };
  const ext = () => (db.ext || (db.ext = X.ext0()));

  /* =====================================================================
     1) MARKET SESSIONS
  ===================================================================== */
  const SESS = [
    { n: "Sydney", tz: "Australia/Sydney", o: 7, c: 16, col: "#38bdf8" },
    { n: "Tokyo", tz: "Asia/Tokyo", o: 9, c: 18, col: "#f472b6" },
    { n: "London", tz: "Europe/London", o: 8, c: 17, col: "#a3e635" },
    { n: "New York", tz: "America/New_York", o: 8, c: 17, col: "#fbbf24" },
  ];
  const dfs = {};
  const parts = (tz, d) => {
    const f = dfs[tz] || (dfs[tz] = new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }));
    const o = {}; f.formatToParts(d).forEach((p) => (o[p.type] = p.value)); return o;
  };
  const isOpen = (s, d) => { const p = parts(s.tz, d); if (p.weekday === "Sat" || p.weekday === "Sun") return false; const m = +p.hour * 60 + +p.minute; return m >= s.o * 60 && m < s.c * 60; };
  const offMin = (tz, d) => { const p = parts(tz, d); return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(d.getTime() / 1000) * 1000) / 60000); };
  function nextChange(s, now) {
    const st = isOpen(s, now); let t = now.getTime();
    for (let i = 0; i < 8 * 96; i++) { t += 15 * 60000; if (isOpen(s, new Date(t)) !== st) { t -= 15 * 60000; for (let k = 0; k < 15; k++) { t += 60000; if (isOpen(s, new Date(t)) !== st) break; } return { open: st, mins: Math.max(1, Math.round((t - now.getTime()) / 60000)) }; } }
    return { open: st, mins: 0 };
  }
  const dur = (m) => (m >= 1440 ? Math.floor(m / 1440) + "d " + Math.floor((m % 1440) / 60) + "h" : Math.floor(m / 60) + "h " + (m % 60) + "m");
  let nextCache = { at: 0, v: [] };
  function drawSessions() {
    if (!q("ssClock")) return;
    const now = new Date(), tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "local";
    const lt = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const open = SESS.map((s) => isOpen(s, now)), openN = SESS.filter((s, i) => open[i]).map((s) => s.n);
    const overlap = open[2] && open[3] ? "London + New York overlap: usually the busiest, most liquid window." : open[1] && open[2] ? "Tokyo + London overlap." : open[0] && open[1] ? "Sydney + Tokyo overlap." : "";
    const wk = now.getUTCDay(), weekendish = wk === 6 || (wk === 0 && now.getUTCHours() < 21) || (wk === 5 && now.getUTCHours() >= 22);
    q("ssClock").innerHTML = `<div class="ss-big">${lt}</div><div class="hint">${E(tz)} · UTC ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}</div>
      <div class="status ${openN.length ? "good" : ""}" style="margin-top:12px">${weekendish ? "The forex market is closed for the weekend." : openN.length ? "Open now: <b>" + E(openN.join(", ")) + "</b>. " + E(overlap) : "Between sessions — liquidity is usually thin."}</div>`;
    if (now - nextCache.at > 30000) { nextCache = { at: now.getTime(), v: SESS.map((s) => nextChange(s, now)) }; }
    q("ssCards").innerHTML = SESS.map((s, i) => { const nc = nextCache.v[i], p = parts(s.tz, now);
      const el = Math.max(0, Math.round((now - nextCache.at) / 60000)), left = Math.max(1, nc.mins - el);
      return `<div class="ss-card" style="border-top:3px solid ${s.col}"><div style="display:flex;justify-content:space-between;align-items:center"><b>${s.n}</b><span class="chip ${open[i] ? "good" : ""}">${open[i] ? "OPEN" : "CLOSED"}</span></div>
      <div class="ss-t">${p.hour}:${p.minute}:${p.second}</div><div class="hint">${open[i] ? "closes" : "opens"} in ${dur(left)} · ${pad(s.o)}:00–${pad(s.c)}:00 local</div></div>`; }).join("");
    // 24h timeline in the user's own time
    const uo = -now.getTimezoneOffset(); let bars = "";
    SESS.forEach((s, i) => { const off = offMin(s.tz, now); let st = (((s.o * 60 - off + uo) % 1440) + 1440) % 1440; const len = (s.c - s.o) * 60;
      const seg = (a, b) => `<i style="left:${(a / 1440) * 100}%;width:${((b - a) / 1440) * 100}%;background:${s.col}"></i>`;
      bars += `<div class="ss-row"><span>${s.n}</span><div class="ss-bar">${st + len <= 1440 ? seg(st, st + len) : seg(st, 1440) + seg(0, st + len - 1440)}<u style="left:${((now.getHours() * 60 + now.getMinutes()) / 1440) * 100}%"></u></div></div>`; });
    q("ssBars").innerHTML = bars + `<div class="ss-row"><span></span><div class="ss-ticks">${[0, 3, 6, 9, 12, 15, 18, 21].map((h) => `<em style="left:${(h / 24) * 100}%">${pad(h)}</em>`).join("")}</div></div>`;
  }
  reg("sessions", "Market sessions", "clock", "Sessions", 8, "Live forex session clock in your own time zone",
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    `<div class="g12" style="grid-template-columns:1fr 2fr"><div class="card"><div class="card-h"><h3>Right now</h3></div><div id="ssClock"></div></div><div class="card"><div class="card-h"><h3>Sessions</h3></div><div class="ss-grid" id="ssCards"></div></div></div>
     <div class="card" style="margin-top:16px"><div class="card-h"><h3>Today in your time</h3><span class="hint">Bars show when each market is open, shifted to your clock</span></div><div id="ssBars"></div>
     <div class="hint" style="margin-top:12px">Session hours are typical local trading hours and are approximate. Your broker's hours, holidays and rollover can differ.</div></div>`,
    () => { nextCache.at = 0; drawSessions(); });
  setInterval(() => { if (typeof view !== "undefined" && view === "tools" && X.tab === "sessions") drawSessions(); }, 1000);

  /* =====================================================================
     2) PLAYBOOK (setups) — stats per setup tag
  ===================================================================== */
  function stratStats() {
    const m = {};
    Object.values(db.records).forEach((r) => (r.trades || []).forEach((t) => { const k = t.strat || ""; const o = m[k] || (m[k] = { n: 0, w: 0, net: 0, gp: 0, gl: 0 }); o.n++; o.net += t.pnl; if (t.pnl > 0) { o.w++; o.gp += t.pnl; } else o.gl += -t.pnl; }));
    return m;
  }
  function rPlaybook() {
    const e = ext(), ss = stratStats(), names = new Set(e.playbook.map((p) => p.name)), extra = Object.keys(ss).filter((k) => k && !names.has(k));
    q("pbList").innerHTML = e.playbook.length ? e.playbook.map((p) => `<div class="hist"><div style="min-width:0"><b>${E(p.name)}</b><div class="hint" style="white-space:pre-wrap">${E(p.rules) || "No rules written yet."}</div></div><div class="actions" style="margin:0"><button data-x="pbDel" data-id="${E(p.id)}" class="danger ghost">Delete</button></div></div>`).join("") : `<div class="hint" style="padding:12px 0">No strategies yet. Add the ones you trade (for example "Breakout retest") with the rules that make each valid.</div>`;
    const keys = [...e.playbook.map((p) => p.name), ...extra]; if (ss[""]) keys.push("");
    const rows = keys.map((k) => ({ k, s: ss[k] || { n: 0, w: 0, net: 0, gp: 0, gl: 0 } }));
    q("pbTbl").innerHTML = `<tr><th>Strategy</th><th>Trades</th><th>Win %</th><th>Net</th><th>Avg / trade</th><th>Profit factor</th></tr>` + (rows.length ? rows.map(({ k, s }) => `<tr><td>${k ? E(k) : "<span class='hint'>(no strategy tagged)</span>"}</td><td>${s.n}</td><td>${s.n ? ((s.w / s.n) * 100).toFixed(0) + "%" : "—"}</td><td class="${s.net > 0 ? "pos" : s.net < 0 ? "neg" : ""}">${s.n ? (typeof moneyS === "function" ? moneyS(s.net) : fmt(s.net)) : "—"}</td><td>${s.n ? (typeof money === "function" ? money(s.net / s.n) : fmt(s.net / s.n)) : "—"}</td><td>${s.gl > 0 ? (s.gp / s.gl).toFixed(2) : s.gp > 0 ? "∞" : "—"}</td></tr>`).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--muted)">Tag trades with a strategy in the Journal or on the Trades page to see results here.</td></tr>`);
    const best = rows.filter((r) => r.k && r.s.n >= 5).sort((a, b) => b.s.net / b.s.n - a.s.net / a.s.n)[0];
    q("pbNote").textContent = best ? `Among strategies with 5+ trades, "${best.k}" has the best average result so far. Small samples can mislead, so keep logging.` : "Results per strategy appear once you tag trades. Five or more trades per strategy gives a first useful read.";
  }
  reg("playbook", "Playbook", "book", "Playbook", 6, "Your strategies, their rules and how each one performs",
    '<path d="M4 4h12a4 4 0 014 4v12H8a4 4 0 01-4-4z"/><path d="M4 16a4 4 0 014-4h12"/>',
    `<div class="g2" style="margin-top:0"><div class="card"><h3>Add a strategy</h3><div class="hint">Name it, then write the conditions that must be true before you enter.</div>
      <label for="pbName">Strategy name</label><input id="pbName" maxlength="30" placeholder="Breakout retest"><label for="pbRules">Entry rules</label><textarea id="pbRules" maxlength="500" style="min-height:110px" placeholder="1) Trend agrees on H1&#10;2) Retest of the level&#10;3) Stop behind structure"></textarea>
      <div class="actions"><button class="primary" data-x="pbAdd">Save strategy</button></div></div>
      <div class="card"><h3>Your strategies</h3><div id="pbList"></div></div></div>
     <div class="card" style="margin-top:16px"><div class="card-h"><h3>Performance by strategy</h3><span class="hint" id="pbNote"></span></div><div class="tscroll"><table id="pbTbl"></table></div></div>`,
    rPlaybook);

  /* =====================================================================
     3) GOALS & ACHIEVEMENTS
  ===================================================================== */
  function rGoals() {
    const st = stats(), e = ext(), recs = Object.values(db.records);
    const perfect = recs.filter((r) => r.rulesTotal > 0 && r.rules.length === r.rulesTotal).length;
    const noted = recs.filter((r) => (r.note || "").length >= 20).length;
    const shots = recs.reduce((a, r) => a + (r.shotCount || 0), 0);
    const xp = st.cnt * 10 + st.ach * 20 + perfect * 15 + noted * 5 + db.archive.length * 100 + (ext().dc ? ext().dc.xp : 0); CPX.lastXp = xp;
    const lvl = Math.floor(Math.sqrt(xp / 40)) + 1, base = 40 * (lvl - 1) ** 2, nxt = 40 * lvl ** 2;
    const B = [
      ["🌱", "First step", "Log your first trading day", st.cnt, 1], ["📅", "One week", "Log 7 days", st.cnt, 7], ["🗓️", "Two weeks", "Log 14 days", st.cnt, 14],
      ["🏁", "Plan complete", "Log every day of your plan", st.cnt, db.settings.planDays], ["🎯", "On target ×3", "Hit your target 3 days in a row", st.bestStreak, 3],
      ["🔥", "Hot streak ×7", "Hit your target 7 days in a row", st.bestStreak, 7], ["🏅", "Ten targets", "Hit your daily target 10 times", st.ach, 10],
      ["💚", "Green cycle", "Finish a cycle in profit (5+ days logged)", st.net > 0 && st.cnt >= 5 ? 1 : 0, 1], ["🧠", "Disciplined ×5", "Tick every checklist rule on 5 days", perfect, 5],
      ["📝", "Journal keeper", "Write real notes on 10 days", noted, 10], ["📈", "Trade logger", "Record 25 individual trades", st.tCount, 25],
      ["🛡️", "Risk guardian", "5+ days without breaking your loss limit", st.cnt >= 5 && !st.lossBreaches ? 1 : 0, 1], ["📸", "Screenshot habit", "Attach 10 chart screenshots", shots, 10], ["🏆", "Cycle archived", "Complete and archive a full cycle", db.archive.length, 1],
    ];
    if (CPX.extraBadges) B.push(...CPX.extraBadges()); X.lastBadges = B; CPX.lastBadges = B;
    const done = B.filter((b) => b[3] >= b[4]).length;
    q("glLevel").innerHTML = `<div class="ss-big">Level ${lvl} · ${CPX.levelName ? CPX.levelName(lvl) : ""}</div><div class="hint">${xp} XP · ${nxt - xp} XP to level ${lvl + 1}</div><div class="meter" style="margin-top:10px"><div style="width:${Math.min(100, ((xp - base) / (nxt - base)) * 100)}%"></div></div><div class="hint" style="margin-top:10px">${done} of ${B.length} badges earned · current streak ${st.streak} day(s) · best ${st.bestStreak}</div>`;
    q("glBadges").innerHTML = B.map(([ic, n, d, c, m]) => { const ok = c >= m; return `<div class="bd ${ok ? "on" : ""}"><span class="bd-i">${ic}</span><div><b>${n}</b><div class="hint">${d}</div>${ok ? "" : `<div class="meter" style="height:5px;margin-top:6px"><div style="width:${Math.min(100, (c / m) * 100)}%"></div></div>`}</div></div>`; }).join("");
    q("glGoal").value = e.goal || ""; q("glLabel").value = e.goalLabel || "";
    const hb = typeof hasBalance === "function" && hasBalance(), cur = hb ? curBalance() : st.net, tgt = e.goal;
    let t = "Set a target below to track your progress.";
    if (tgt > 0) { const pc = Math.max(0, Math.min(100, (cur / tgt) * 100)); const avg = st.cnt ? st.net / st.cnt : 0; const rem = tgt - cur;
      t = `<div class="meter"><div style="width:${pc}%"></div></div><div class="hint" style="margin-top:6px">${E(e.goalLabel || "Goal")}: ${PRIV ? "••••" : fmt(cur)} of ${PRIV ? "••••" : fmt(tgt)} (${pc.toFixed(0)}%)${rem > 0 && avg > 0 ? ` · at your average of ${PRIV ? "••••" : fmt(avg)} per logged day, about ${Math.ceil(rem / avg)} more trading days` : rem <= 0 ? " · reached 🎉" : ""}</div>`; }
    q("glProg").innerHTML = t;
  }
  reg("goals", "Challenges", "trophy", "Rewards", 7, "Daily challenges, playbook, levels and Exness live tracking",
    '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>',
    `<div class="g2" style="margin-top:0"><div class="card"><div class="card-h"><h3>Your level</h3></div><div id="glLevel"></div></div>
      <div class="card"><div class="card-h"><h3>Balance goal</h3></div><div id="glProg"></div><div class="row2"><div><label for="glLabel">Name</label><input id="glLabel" maxlength="40" placeholder="First $100"></div><div><label for="glGoal">Target amount</label><input id="glGoal" type="number" inputmode="decimal" min="0" step="0.01"></div></div><div class="actions"><button class="primary" data-x="glSave">Save goal</button></div></div></div>
     <div class="card" style="margin-top:16px"><div class="card-h"><h3>Achievements</h3><span class="hint">Badges reward habits, such as logging and following your rules, not just profit.</span></div><div class="bd-grid" id="glBadges"></div></div>`,
    rGoals);

  /* =====================================================================
     4) RISK LAB
  ===================================================================== */
  const INST = {
    EURUSD: [100000, 0.0001, "USD"], GBPUSD: [100000, 0.0001, "USD"], AUDUSD: [100000, 0.0001, "USD"], NZDUSD: [100000, 0.0001, "USD"],
    USDJPY: [100000, 0.01, "JPY"], GBPJPY: [100000, 0.01, "JPY"], EURJPY: [100000, 0.01, "JPY"], USDCAD: [100000, 0.0001, "CAD"], USDCHF: [100000, 0.0001, "CHF"],
    XAUUSD: [100, 0.1, "USD"], BTCUSD: [1, 1, "USD"], NAS100: [1, 1, "USD"], US30: [1, 1, "USD"], Custom: [100000, 0.0001, "USD"],
  };
  const FXD = { USD: 1, JPY: 150, CAD: 1.37, CHF: 0.9 };
  function rlSize() {
    const k = q("rlInst").value, u = N0(q("rlUnits").value), pip = N0(q("rlPip").value), rate = k && q("rlQuote").value === "USD" ? 1 : N0(q("rlRate").value);
    const cent = q("rlAcct").value === "cent", bal = N0(q("rlBal").value), rk = N0(q("rlRisk").value), sl = N0(q("rlSl").value), tp = N0(q("rlTp").value);
    const unit = cent ? "USC" : "USD", balUSD = cent ? bal / 100 : bal, mul = cent ? 100 : 1;
    const pv = rate > 0 ? (u * pip) / rate : 0, risk = (balUSD * rk) / 100, raw = sl > 0 && pv > 0 ? risk / (sl * pv) : 0, lots = Math.floor(raw * 100 + 1e-9) / 100;
    let warn = "";
    if (raw > 0 && lots < 0.01) { const minRisk = 0.01 * sl * pv; warn = `<div class="status warn" style="margin-top:10px">Your risk budget is below the 0.01 minimum lot. The smallest trade would risk ${fmt(minRisk * mul)} ${unit} (${balUSD > 0 ? ((minRisk / balUSD) * 100).toFixed(1) : "—"}% of balance). Widen your risk, tighten the stop, or skip the trade.</div>`; }
    q("rlOut").innerHTML = out([["Risk budget", `${fmt(risk * mul)} ${unit}`], ["Value of 1 pip at 1.00 lot", `${fmt(pv * mul)} ${unit}`], ["Position size (rounded down)", lots >= 0.01 ? lots.toFixed(2) + " lots" : "—"], ["Actual risk at that size", lots >= 0.01 ? `${fmt(lots * sl * pv * mul)} ${unit}` : "—"], ["Reward at take profit", lots >= 0.01 && tp > 0 ? `${fmt(lots * tp * pv * mul)} ${unit}` : "—"], ["Reward : risk", sl > 0 && tp > 0 ? "1 : " + (tp / sl).toFixed(2) : "—"]]) + warn;
  }
  function rlFillInst() {
    const k = q("rlInst").value, [u, pip, qc] = INST[k]; q("rlUnits").value = u; q("rlPip").value = pip; q("rlQuote").value = qc; q("rlRate").value = FXD[qc] ?? 1; q("rlRate").disabled = qc === "USD"; rlSize();
  }
  function rlMC() {
    let wr = Math.min(0.99, Math.max(0.01, N0(q("mcWin").value) / 100)); const rr = Math.max(0.05, N0(q("mcRR").value)), rk = Math.min(0.5, Math.max(0.001, N0(q("mcRisk").value) / 100)), n = Math.min(500, Math.max(10, Math.round(N0(q("mcN").value)))), S = +q("mcSims").value, ruin = Math.min(0.99, Math.max(0.05, N0(q("mcRuin").value) / 100));
    const seed = crypto.getRandomValues(new Uint32Array(4)); let a = seed[0] | 1, b = seed[1], c = seed[2], d = seed[3];
    const rnd = () => { const t = b << 9; let r = Math.imul(b, 5); r = Math.imul((r << 7) | (r >>> 25), 9); c ^= a; d ^= b; b ^= c; a ^= d; c ^= t; d = (d << 11) | (d >>> 21); return (r >>> 0) / 4294967296; };
    const steps = n + 1, all = new Float32Array(S * steps), fin = [], dds = [], streaks = []; let ruined = 0;
    for (let s = 0; s < S; s++) { let eq = 1, pk = 1, md = 0, ls = 0, ml = 0; all[s * steps] = 1;
      for (let i = 1; i <= n; i++) { if (rnd() < wr) { eq *= 1 + rk * rr; ls = 0; } else { eq *= 1 - rk; ls++; if (ls > ml) ml = ls; } if (eq > pk) pk = eq; const dd = 1 - eq / pk; if (dd > md) md = dd; all[s * steps + i] = eq; }
      fin.push(eq); dds.push(md); streaks.push(ml); if (md >= ruin) ruined++; }
    const pct = (arr, p) => { const s = Float64Array.from(arr).sort(); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
    const exp = wr * rr - (1 - wr), pf = (wr * rr) / (1 - wr), kelly = wr - (1 - wr) / rr, win = fin.filter((v) => v > 1).length / S;
    q("mcOut").innerHTML = out([["Expectancy per trade", (exp >= 0 ? "+" : "") + exp.toFixed(2) + " R", exp > 0 ? "pos" : "neg"], ["Profit factor", pf.toFixed(2)], ["Kelly fraction (theory only)", kelly > 0 ? (kelly * 100).toFixed(1) + "% of balance" : "none: the edge is negative"], [`Chance of finishing profitable (${n} trades)`, (win * 100).toFixed(0) + "%"], ["Median ending balance", pct(fin, 0.5).toFixed(2) + "×"], ["Bad luck case (5th percentile)", pct(fin, 0.05).toFixed(2) + "×", "neg"], ["Good luck case (95th percentile)", pct(fin, 0.95).toFixed(2) + "×", "pos"], ["Typical worst drawdown", (pct(dds, 0.5) * 100).toFixed(0) + "%"], [`Chance of a ${(ruin * 100).toFixed(0)}%+ drawdown`, (ruined / S * 100).toFixed(1) + "%", ruined / S > 0.1 ? "neg" : ""], ["Longest losing streak (typical / unlucky)", pct(streaks, 0.5) + " / " + pct(streaks, 0.95) + " trades"]]) + `<div class="hint" style="display:block;margin-top:8px">A simulation using your inputs, not a forecast. It assumes every trade is independent with the same odds and risk, which real markets don't guarantee. Full Kelly is far too aggressive for real use.</div>`;
    // fan chart
    const cv = q("mcChart"), dpr = window.devicePixelRatio || 1, r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    const g = cv.getContext("2d"); g.scale(dpr, dpr); const w = r.width, h = r.height, P = pal(), L = 46, T = 10, B = 24, R = 10;
    const ks = Math.min(60, n), idx = Array.from({ length: ks + 1 }, (_, i) => Math.round((i / ks) * n)), bands = [0.05, 0.25, 0.5, 0.75, 0.95].map((p) => idx.map((i) => { const col = new Float32Array(S); for (let s = 0; s < S; s++) col[s] = all[s * steps + i]; return pct(col, p); }));
    const hi = Math.max(1.05, Math.min(bands[4].at(-1) * 1.05, 20)), lo = Math.max(0, Math.min(0.95, bands[0].reduce((m, v) => Math.min(m, v), 1) * 0.95));
    const X0 = (i) => L + (i / ks) * (w - L - R), Y0 = (v) => T + (1 - (Math.min(v, hi) - lo) / (hi - lo)) * (h - T - B);
    g.font = "11px system-ui,sans-serif"; g.fillStyle = P.muted; g.strokeStyle = P.line; g.lineWidth = 1;
    for (let k = 0; k <= 4; k++) { const v = lo + ((hi - lo) * k) / 4, y = Y0(v); g.beginPath(); g.moveTo(L, y); g.lineTo(w - R, y); g.stroke(); g.fillText(v.toFixed(2) + "×", 4, y + 4); }
    g.fillText("0", L, h - 6); g.fillText(String(n) + " trades", w - R - 52, h - 6);
    const band = (a, b, al) => { g.beginPath(); a.forEach((v, i) => (i ? g.lineTo(X0(i), Y0(v)) : g.moveTo(X0(i), Y0(v)))); for (let i = b.length - 1; i >= 0; i--) g.lineTo(X0(i), Y0(b[i])); g.closePath(); g.globalAlpha = al; g.fillStyle = P.accent; g.fill(); g.globalAlpha = 1; };
    band(bands[0], bands[4], 0.14); band(bands[1], bands[3], 0.26);
    g.setLineDash([5, 5]); g.strokeStyle = P.muted; g.beginPath(); g.moveTo(L, Y0(1)); g.lineTo(w - R, Y0(1)); g.stroke(); g.setLineDash([]);
    g.strokeStyle = P.green; g.lineWidth = 2; g.beginPath(); bands[2].forEach((v, i) => (i ? g.lineTo(X0(i), Y0(v)) : g.moveTo(X0(i), Y0(v)))); g.stroke();
  }
  function rlJournal() {
    const st = stats(); if (st.tCount < 10) { toast("Log at least 10 trades in the Journal first"); return; }
    const wins = st.tWins, loss = st.tCount - wins; q("mcWin").value = ((wins / st.tCount) * 100).toFixed(0);
    if (wins && loss && st.tLoss > 0) q("mcRR").value = (st.tProfit / wins / (st.tLoss / loss)).toFixed(2); rlMC(); toast(`Filled from your ${st.tCount} logged trades`);
  }
  function rlTable() {
    q("rlTbl").innerHTML = `<tr><th>Risk / trade</th><th>after 5 losses</th><th>after 10 losses</th><th>after 15 losses</th><th>gain to recover (10)</th></tr>` + [0.5, 1, 2, 3, 5, 10].map((r) => { const d = (n) => (1 - Math.pow(1 - r / 100, n)) * 100, d10 = d(10); return `<tr><td>${r}%</td><td>−${d(5).toFixed(1)}%</td><td>−${d10.toFixed(1)}%</td><td>−${d(15).toFixed(1)}%</td><td>+${((d10 / (100 - d10)) * 100).toFixed(1)}%</td></tr>`; }).join("");
  }
  function rRisk() {
    if (!q("rlBal").value && typeof hasBalance === "function" && hasBalance()) q("rlBal").value = curBalance().toFixed(2);
    if (db.settings.currency === "USC") q("rlAcct").value = "cent";
    if (!q("rlUnits").value) rlFillInst(); rlSize(); rlTable(); rlMC();
  }
  reg("risklab", "Risk Lab", "shield", "Risk", 9, "Position sizing, edge and what bad luck looks like",
    '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    `<div class="g2" style="margin-top:0"><div class="card"><h3>Position size</h3><div class="hint">Lots from your balance, risk % and stop-loss. Check contract size and pip definition with your broker.</div>
       <div class="row2"><div><label for="rlInst">Instrument</label><select id="rlInst">${Object.keys(INST).map((k) => `<option>${k}</option>`).join("")}</select></div><div><label for="rlAcct">Account type</label><select id="rlAcct"><option value="std">Standard (USD)</option><option value="cent">Cent (USC)</option></select></div></div>
       <div class="row3" style="grid-template-columns:1fr 1fr 1fr"><div><label for="rlBal">Balance</label><input id="rlBal" type="number" inputmode="decimal" min="0" step="0.01"></div><div><label for="rlRisk">Risk %</label><input id="rlRisk" type="number" inputmode="decimal" min="0" step="0.1" value="1"></div><div><label for="rlSl">Stop (pips)</label><input id="rlSl" type="number" inputmode="decimal" min="0" step="0.1" value="20"></div></div>
       <div class="row3" style="grid-template-columns:1fr 1fr 1fr"><div><label for="rlTp">Take profit (pips)</label><input id="rlTp" type="number" inputmode="decimal" min="0" step="0.1" value="40"></div><div><label for="rlUnits">Units per lot</label><input id="rlUnits" type="number" step="any"></div><div><label for="rlPip">Pip size (price)</label><input id="rlPip" type="number" step="any"></div></div>
       <div class="row2"><div><label for="rlQuote">Quote currency</label><select id="rlQuote"><option>USD</option><option>JPY</option><option>CAD</option><option>CHF</option></select></div><div><label for="rlRate">Quote per 1 USD (current rate)</label><input id="rlRate" type="number" step="any"></div></div>
       <div class="out" id="rlOut"></div></div>
     <div class="card"><h3>What losing streaks cost</h3><div class="hint">Drawdown after consecutive losses, by risk per trade. Smaller risk keeps you in the game.</div><div class="tscroll" style="margin-top:8px"><table id="rlTbl"></table></div></div></div>
     <div class="card" style="margin-top:16px"><div class="card-h"><h3>Edge &amp; bad-luck simulator</h3><button data-x="mcJournal">Use my journal stats</button></div><div class="hint">Simulates thousands of possible futures with your win rate and reward:risk.</div>
       <div class="row3" style="grid-template-columns:repeat(3,1fr)"><div><label for="mcWin">Win rate %</label><input id="mcWin" type="number" min="1" max="99" step="1" value="50"></div><div><label for="mcRR">Reward : risk (1 : x)</label><input id="mcRR" type="number" min="0.1" step="0.1" value="1.5"></div><div><label for="mcRisk">Risk per trade %</label><input id="mcRisk" type="number" min="0.1" max="50" step="0.1" value="1"></div></div>
       <div class="row3" style="grid-template-columns:repeat(3,1fr)"><div><label for="mcN">Trades to simulate</label><input id="mcN" type="number" min="10" max="500" step="10" value="100"></div><div><label for="mcSims">Simulations</label><select id="mcSims"><option value="1000">1,000</option><option value="3000" selected>3,000</option><option value="8000">8,000</option></select></div><div><label for="mcRuin">Alert drawdown %</label><input id="mcRuin" type="number" min="5" max="99" step="1" value="30"></div></div>
       <div class="actions"><button class="primary" data-x="mcRun">Run simulation</button></div><canvas id="mcChart" style="height:260px;margin-top:14px"></canvas><div class="hint">Shaded: 5–95% and 25–75% of outcomes. Line: median. Dashed: break-even.</div><div class="out" id="mcOut"></div></div>`,
    rRisk, true);

  /* ---------- Tools hub: Calculators | Risk Lab | Market sessions ---------- */
  X.showTab = function (t) {
    X.tab = t;
    document.querySelectorAll("#v-tools .tabbtn").forEach((b) => b.classList.toggle("on", b.dataset.t === t));
    ["calc", "risklab", "sessions"].forEach((k) => { const p = q("p-" + k); if (p) p.hidden = k !== t; });
    if (t === "risklab") X.panels.risklab.render(); else if (t === "sessions") X.panels.sessions.render();
  };
  X.hub = function (calcRender) { X.showTab(X.tab); if (X.tab === "calc") calcRender(); };
  /* ---------- command palette ---------- */
  function palette() {
    const d = q("cmdDlg"), inp = q("cmdIn"), list = q("cmdList"); let items = [], sel = 0;
    const all = () => [
      ...VIEWS.map(([id, t]) => ({ t: "Go to " + t, f: () => goto(id) })),
      { t: "Open Risk Lab", f: () => { goto("tools"); X.showTab("risklab"); } }, { t: "Open Market sessions", f: () => { goto("tools"); X.showTab("sessions"); } }, { t: "Log today", f: () => goto("journal") }, { t: "Hide / show amounts", f: () => togglePriv() }, { t: "Export backup", f: () => exportBackup(false) }, { t: "Lock app now", f: () => lockNow() },
    ];
    const draw = () => { const k = inp.value.toLowerCase().trim(); items = all().filter((i) => i.t.toLowerCase().includes(k)).slice(0, 9); sel = Math.min(sel, Math.max(0, items.length - 1)); list.innerHTML = items.map((i, n) => `<button data-n="${n}" class="${n === sel ? "on" : ""}">${E(i.t)}</button>`).join("") || `<div class="hint" style="padding:10px">No match</div>`; };
    const run = (n) => { const it = items[n]; if (it) { d.close(); it.f(); } };
    inp.oninput = () => { sel = 0; draw(); };
    inp.onkeydown = (e) => { if (e.key === "ArrowDown") { sel = Math.min(items.length - 1, sel + 1); draw(); e.preventDefault(); } else if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); } else if (e.key === "Enter") run(sel); };
    list.onclick = (e) => { const b = e.target.closest("button[data-n]"); if (b) run(+b.dataset.n); };
    inp.value = ""; sel = 0; draw(); d.showModal(); inp.focus();
  }

  /* ---------- mount (called by app.js once the DOM and db exist) ---------- */
  X.mount = function () {
    const main = document.querySelector(".main"), foot = q("footer");
    X.views.forEach((v) => { const s = document.createElement("section"); s.className = "view"; s.id = "v-" + v.id; s.innerHTML = v.html; main.insertBefore(s, foot || null); });
    // Tools becomes a hub with tabs
    const tv = q("v-tools"), calc = document.createElement("div"); calc.id = "p-calc";
    while (tv.firstChild) calc.appendChild(tv.firstChild);
    const bar = document.createElement("div"); bar.className = "tabbar";
    bar.innerHTML = '<button class="tabbtn on" data-t="calc">Calculators</button><button class="tabbtn" data-t="risklab">Risk Lab</button><button class="tabbtn" data-t="sessions">Market sessions</button>';
    tv.append(bar, calc);
    ["risklab", "sessions"].forEach((k) => { const d = document.createElement("div"); d.id = "p-" + k; d.hidden = true; d.innerHTML = X.panels[k].html; tv.appendChild(d); });
    bar.addEventListener("click", (e) => { const b = e.target.closest(".tabbtn"); if (b) X.showTab(b.dataset.t); });
    const host = document.createElement("div");
    host.innerHTML = `<dialog id="cmdDlg" class="cmd"><input id="cmdIn" placeholder="Type a command or page…" autocomplete="off" aria-label="Command"><div id="cmdList"></div></dialog>`;
    document.body.append(...host.children);
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-x]"); if (!b) return; const a = b.dataset.x;
      if (a === "pbAdd") { const n = q("pbName").value.trim(); if (!n) { toast("Give the strategy a name"); return; } const e2 = ext(); if (e2.playbook.length >= 40) { toast("Strategy limit reached"); return; } if (e2.playbook.some((p) => p.name.toLowerCase() === n.toLowerCase())) { toast("You already have that strategy"); return; } e2.playbook.push({ id: Math.random().toString(36).slice(2, 8), name: n.slice(0, 30), rules: q("pbRules").value.slice(0, 500) }); q("pbName").value = q("pbRules").value = ""; persist(); rPlaybook(); fillSetups(); toast("Strategy saved"); }
      else if (a === "pbDel") { if (confirm("Delete this strategy? Past trades keep their tag.")) { const e2 = ext(); e2.playbook = e2.playbook.filter((p) => p.id !== b.dataset.id); persist(); rPlaybook(); fillSetups(); } }
      else if (a === "glSave") { const e2 = ext(); e2.goal = Math.max(0, N0(q("glGoal").value)); e2.goalLabel = q("glLabel").value.trim().slice(0, 40); persist(); rGoals(); toast("Goal saved"); }
      else if (a === "mcRun") rlMC(); else if (a === "mcJournal") rlJournal();
    });
    q("rlInst").addEventListener("change", rlFillInst);
    document.querySelectorAll("#p-risklab input,#p-risklab select").forEach((i) => { if (!/^mc/.test(i.id)) i.addEventListener("input", () => { if (i.id !== "rlInst") rlSize(); }); });
    q("rlQuote").addEventListener("change", () => { q("rlRate").value = FXD[q("rlQuote").value] ?? 1; q("rlRate").disabled = q("rlQuote").value === "USD"; rlSize(); });
    document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !document.body.classList.contains("locked")) { e.preventDefault(); palette(); } });
    fillSetups();
  };
  function fillSetups() { const dl = q("setups"); if (dl) dl.innerHTML = ext().playbook.map((p) => `<option value="${E(p.name)}">`).join(""); }
  X.fillSetups = fillSetups;
})();
