/**
 * GrowUp v2 — ui.js
 * All DOM rendering functions. Pure functions where possible.
 */

"use strict";

/* ================================================================
   HELPERS
   ================================================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const el = (tag, cls, html = "") => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
};

function matchColor(pct) {
  if (pct >= 75) return "var(--mint)";
  if (pct >= 65) return "var(--amber)";
  return "var(--red)";
}

/* ================================================================
   SIDEBAR — inject user data
   ================================================================ */
function renderUserMini(u) {
  const el = $("#sidebar-user-name");
  const sub = $("#sidebar-user-sub");
  const av = $("#sidebar-avatar");
  if (el)  el.textContent = u.fullName;
  if (sub) sub.textContent = `${u.city} · ${u.age} jaar`;
  if (av)  av.textContent = u.initials;
}

/* ================================================================
   TOPBAR badge
   ================================================================ */
function renderTopbarBadge(u) {
  const el = $("#topbar-growth-badge");
  if (el) el.innerHTML = `<i class="ti ti-trending-up" aria-hidden="true"></i> Groei +${u.growthThisQuarter}% dit kwartaal`;
}

/* ================================================================
   NEXT STEP WIDGET
   ================================================================ */
function renderNextSteps(steps) {
  const wrap = $("#next-steps-list");
  if (!wrap) return;
  wrap.innerHTML = steps.map((s, i) => `
    <div class="next-step-row" role="button" tabindex="0"
         aria-label="Stap ${i+1}: ${s.label}"
         onclick="show('${s.section}', document.querySelector('[data-section=${s.section}]'))"
         onkeydown="if(event.key==='Enter')this.click()">
      <div class="next-step-num" aria-hidden="true">${i + 1}</div>
      <div class="list-icon ic-${s.color}" aria-hidden="true"><i class="ti ${s.icon}"></i></div>
      <span class="txt-md txt-sub">${s.label}</span>
    </div>
  `).join("");
}

/* ================================================================
   DASHBOARD METRIC CARDS
   ================================================================ */
function renderDashMetrics(u) {
  const scores = [
    { label: "Ontwikkelscore",    val: u.developmentScore,  unit: "/100", cls: "metric-indigo", sub: "↑ 4 punten deze maand", id: "dash-m1" },
    { label: "Passende vacatures", val: 14,                 unit: "",    cls: "",              sub: "3 nieuw deze week",      id: "dash-m2" },
    { label: "Actieve doelen",    val: u.goals.length,       unit: "",    cls: "metric-amber",  sub: "1 doel bijna bereikt",   id: "dash-m3" },
    { label: "Competentiescore",  val: u.competenceScore,   unit: "/100", cls: "metric-mint",   sub: "↑ 6 punten dit jaar",    id: "dash-m4" },
  ];
  scores.forEach(s => {
    const wrap = $(`#${s.id}`);
    if (!wrap) return;
    wrap.innerHTML = `
      <div class="metric-label">${s.label}</div>
      <div class="metric-val ${s.cls}">${s.val}<span class="unit">${s.unit}</span></div>
      <div class="metric-sub">${s.sub}</div>`;
  });
}

/* ================================================================
   SCORE RING (SVG)
   ================================================================ */
function renderScoreRing(score, maxScore = 100) {
  const r = 62, cx = 75, cy = 75;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / maxScore);
  return `
    <svg width="150" height="150" viewBox="0 0 150 150"
         role="img" aria-label="Ontwikkelscore ${score} van ${maxScore}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
              stroke="rgba(255,255,255,0.05)" stroke-width="12"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
              stroke="#6366F1" stroke-width="12" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}"
              stroke-dashoffset="${offset.toFixed(1)}"
              transform="rotate(-90 ${cx} ${cy})"/>
      <text x="${cx}" y="70" text-anchor="middle" fill="var(--txt)"
            font-size="30" font-weight="700" font-family="Inter,sans-serif">${score}</text>
      <text x="${cx}" y="90" text-anchor="middle" fill="var(--txt3)"
            font-size="12" font-family="Inter,sans-serif">van ${maxScore} punten</text>
    </svg>`;
}

/* ================================================================
   PROFIEL — goals
   ================================================================ */
function renderGoalCards(goals) {
  const wrap = $("#profile-goals");
  if (!wrap) return;
  wrap.innerHTML = goals.map(g => `
    <div class="goal-card card-${g.color}" style="border-radius:var(--radius-md);padding:16px;border:1px solid var(--border);margin-bottom:10px">
      <div class="flex items-center justify-between mb-8">
        <span class="txt-lg fw-600">${g.title}</span>
        <span class="badge badge-${g.color}">${g.readiness}% gereed</span>
      </div>
      <div class="progress-bar" role="progressbar"
           aria-valuenow="${g.readiness}" aria-valuemin="0" aria-valuemax="100"
           aria-label="${g.title}: ${g.readiness}% gereed">
        <div class="progress-fill w-p-${g.readiness}" style="background:var(--${g.color})"></div>
      </div>
      <div class="txt-xs txt-muted mt-8">Ontbreekt: ${g.missing.join(", ")}</div>
    </div>`).join("");
}

/* ================================================================
   COMPETENTIES
   ================================================================ */
function renderCompetencies(comps) {
  const wrap = $("#comp-list");
  if (!wrap) return;
  wrap.innerHTML = comps.map(c => `
    <div class="comp-row">
      <span class="comp-name">${c.name}</span>
      <div class="comp-bars">
        <div class="comp-bar-wrap"
             role="progressbar" aria-label="Huidig niveau ${c.name}: ${c.current}"
             aria-valuenow="${c.current * 10}" aria-valuemin="0" aria-valuemax="100">
          <div class="comp-bar-fill" style="width:${c.current * 10}%;background:var(--indigo)"></div>
        </div>
        <div class="comp-bar-wrap"
             role="progressbar" aria-label="Gewenst niveau ${c.name}: ${c.desired}"
             aria-valuenow="${c.desired * 10}" aria-valuemin="0" aria-valuemax="100">
          <div class="comp-bar-fill" style="width:${c.desired * 10}%;background:var(--track-bg)"></div>
        </div>
      </div>
      <span class="comp-nums">${c.current}/${c.desired}</span>
    </div>`).join("");
}

/* ================================================================
   VACATURES
   ================================================================ */
let _currentJobs = [];

function renderJobs(list, containerId = "job-list") {
  _currentJobs = list;
  const wrap = $(`#${containerId}`);
  if (!wrap) return;
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state"><i class="ti ti-mood-empty" aria-hidden="true"></i><p>Geen vacatures gevonden.</p></div>`;
    return;
  }
  wrap.innerHTML = list.map(j => {
    const color = matchColor(j.match);
    const saved = user.savedJobs.includes(j.id);
    return `
      <article class="job-card" tabindex="0" role="button"
               aria-label="${j.title} bij ${j.company} — ${j.match}% match"
               onclick="openJobModal('${j.id}')"
               onkeydown="if(event.key==='Enter')openJobModal('${j.id}')">
        <div class="job-header">
          <div>
            <div class="job-title">${j.title}</div>
            <div class="job-co">${j.company} · ${j.location}</div>
            <div class="txt-xs txt-muted mt-4">
              <i class="ti ti-clock" aria-hidden="true"></i> ${j.posted}
              &nbsp;·&nbsp; ${j.salary}
            </div>
          </div>
          <div class="text-right" style="flex-shrink:0;margin-left:12px">
            <div class="match-score" style="color:${color}">${j.match}%</div>
            <div class="match-pct">match</div>
          </div>
        </div>
        <div class="mb-8">
          ${j.skills_have.map(s => `<span class="tag tag-g">${s}</span>`).join("")}
        </div>
        <div class="flex items-center justify-between">
          <div>${j.skills_miss.slice(0, 3).map(s => `<span class="tag tag-r">– ${s}</span>`).join("")}</div>
          <div class="flex gap-8">
            <button class="btn btn-ghost btn-xs" id="save-btn-${j.id}"
                    aria-label="${saved ? "Verwijder uit opgeslagen" : "Sla vacature op"}"
                    onclick="event.stopPropagation(); toggleSaveJob('${j.id}')">
              <i class="ti ${saved ? "ti-bookmark-filled job-saved" : "ti-bookmark"}" aria-hidden="true"></i>
            </button>
            <button class="btn btn-primary btn-xs" onclick="event.stopPropagation(); openJobModal('${j.id}')">
              Bekijken
            </button>
          </div>
        </div>
      </article>`;
  }).join("");
}

function filterJobs(q, sectorVal) {
  q = (q || "").toLowerCase();
  let list = jobsData.filter(j => {
    const matchQ = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.location.toLowerCase().includes(q);
    const matchSector = !sectorVal || j.type === sectorVal;
    return matchQ && matchSector;
  });
  renderJobs(list);
}

function sortJobs(by) {
  const list = [..._currentJobs];
  if (by === "match") list.sort((a, b) => b.match - a.match);
  renderJobs(list);
}

function toggleSaveJob(id) {
  const idx = user.savedJobs.indexOf(id);
  if (idx >= 0) user.savedJobs.splice(idx, 1);
  else user.savedJobs.push(id);
  // Re-render just the icon
  const btn = $(`#save-btn-${id}`);
  if (btn) {
    const saved = user.savedJobs.includes(id);
    btn.setAttribute("aria-label", saved ? "Verwijder uit opgeslagen" : "Sla vacature op");
    btn.innerHTML = `<i class="ti ${saved ? "ti-bookmark-filled job-saved" : "ti-bookmark"}" aria-hidden="true"></i>`;
  }
}

/* Job Modal */
function openJobModal(jobId) {
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;
  const color = matchColor(job.match);

  $("#modal-title").textContent = job.title;
  $("#modal-body").innerHTML = `
    <div class="flex items-center justify-between mb-16">
      <div>
        <div class="txt-sub">${job.company} · ${job.location}</div>
        <div class="txt-xs txt-muted mt-4">${job.posted} · ${job.salary}</div>
      </div>
      <div class="text-right">
        <div style="font-size:32px;font-weight:700;color:${color}">${job.match}%</div>
        <div class="txt-xs txt-muted">match met jouw profiel</div>
      </div>
    </div>
    <div class="progress-bar mb-16" style="height:8px"
         role="progressbar" aria-valuenow="${job.match}" aria-valuemin="0" aria-valuemax="100"
         aria-label="Match: ${job.match}%">
      <div class="progress-fill" style="width:${job.match}%;background:${color}"></div>
    </div>
    <div class="sec-title">Functieomschrijving</div>
    <p class="txt-sub txt-md mb-16" style="line-height:1.7">${job.description}</p>
    <div class="sec-title">Vereisten</div>
    <ul style="padding-left:18px;color:var(--txt2);font-size:13px;line-height:1.8;margin-bottom:16px">
      ${job.requirements.map(r => `<li>${r}</li>`).join("")}
    </ul>
    <div class="inline-grid mb-16">
      <div>
        <div class="sec-title">Aanwezig in jouw profiel</div>
        ${job.skills_have.map(s => `<span class="pill pill-mint mb-4"><i class="ti ti-check" style="font-size:10px"></i> ${s}</span>`).join("")}
      </div>
      <div>
        <div class="sec-title">Nog te ontwikkelen</div>
        ${job.skills_miss.map(s => `<span class="pill pill-red mb-4"><i class="ti ti-x" style="font-size:10px"></i> ${s}</span>`).join("")}
      </div>
    </div>
    <div>${job.tags.map(t => `<span class="badge badge-indigo" style="margin-right:6px">${t}</span>`).join("")}</div>`;

  $("#modal-backdrop").classList.add("open");
  $("#modal-close").focus();
}

function closeJobModal() {
  $("#modal-backdrop").classList.remove("open");
}

/* ================================================================
   OPLEIDINGEN
   ================================================================ */
function renderCourses(list) {
  const wrap = $("#course-list");
  if (!wrap) return;
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state"><i class="ti ti-mood-empty" aria-hidden="true"></i><p>Geen opleidingen gevonden.</p></div>`;
    return;
  }
  wrap.innerHTML = list.map(c => `
    <article class="card2 mb-12">
      <div class="flex items-start justify-between mb-8">
        <div>
          <div class="txt-xs txt-muted mb-4">${c.provider} · ${c.duration} · ${c.cost}</div>
          <div class="txt-lg fw-600">${c.name}</div>
          ${c.priority ? `<span class="badge badge-amber mt-8"><i class="ti ti-star" aria-hidden="true"></i> Prioriteit aanbevolen</span>` : ""}
        </div>
        <span class="badge badge-${c.tag}" style="flex-shrink:0;margin-left:12px" aria-label="${c.hasCert ? "Certificaat beschikbaar" : "Geen certificaat"}">
          ${c.hasCert ? `<i class="ti ti-certificate" aria-hidden="true"></i> Certificaat` : "Geen cert."}
        </span>
      </div>
      <div class="txt-sm txt-muted mb-12">
        <i class="ti ti-sparkles txt-indigo" aria-hidden="true"></i> ${c.why}
      </div>
      <div class="flex gap-8 flex-wrap">
        <button class="btn btn-primary btn-sm">Meer info</button>
        <button class="btn btn-ghost btn-sm"><i class="ti ti-bookmark" aria-hidden="true"></i> Opslaan</button>
        ${c.free ? `<span class="badge badge-mint" style="align-self:center"><i class="ti ti-tag" aria-hidden="true"></i> Gratis</span>` : ""}
        ${c.online ? `<span class="badge badge-indigo" style="align-self:center">Online</span>` : ""}
      </div>
    </article>`).join("");
}

function filterCourses(q, freeOnly) {
  let list = coursesData;
  if (q) list = list.filter(c => c.name.toLowerCase().includes(q.toLowerCase()) || c.provider.toLowerCase().includes(q.toLowerCase()));
  if (freeOnly === "free") list = list.filter(c => c.free);
  if (freeOnly === "paid") list = list.filter(c => !c.free);
  renderCourses(list);
}

/* ================================================================
   SKILL GAP
   ================================================================ */
function updateGap(roleName) {
  const d = gapData[roleName];
  if (!d) return;

  const pctEl = $("#gap-pct");
  const barEl = $("#gap-bar");
  const haveEl = $("#gap-have");
  const missEl = $("#gap-miss");
  const actEl  = $("#gap-actions");

  if (pctEl) pctEl.textContent = d.pct + "%";
  if (barEl) {
    barEl.style.width = d.pct + "%";
    barEl.setAttribute("aria-valuenow", d.pct);
  }
  if (haveEl) haveEl.innerHTML = d.have.map(s =>
    `<span class="pill pill-mint"><i class="ti ti-check" style="font-size:10px" aria-hidden="true"></i> ${s}</span>`
  ).join("");
  if (missEl) missEl.innerHTML = d.miss.map(s =>
    `<span class="pill pill-red"><i class="ti ti-x" style="font-size:10px" aria-hidden="true"></i> ${s}</span>`
  ).join("");
  if (actEl) actEl.innerHTML = d.actions.map(a => `
    <div class="list-item">
      <div class="list-icon ic-${a.tag}"><i class="ti ${a.icon}" aria-hidden="true"></i></div>
      <span class="txt-md txt-sub flex-1">${a.label}</span>
    </div>`).join("");
}

/* ================================================================
   AI COACH CHAT
   ================================================================ */
let chatHistory = [];

async function sendChat(overrideMsg) {
  const input = $("#chat-input");
  const msg = overrideMsg ?? input.value.trim();
  if (!msg) return;
  if (input) input.value = "";

  // User bubble
  appendChatBubble("user", msg);

  // Typing indicator
  const typingId = "typing-" + Date.now();
  const chatLog = $("#chat-log");
  chatLog.insertAdjacentHTML("beforeend", `
    <div id="${typingId}" class="ai-bubble">
      <div class="chat-typing" aria-label="GrowUp Coach typt...">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`);
  chatLog.scrollTop = chatLog.scrollHeight;

  try {
    const reply = await askCoach(msg, user);
    $(`#${typingId}`)?.remove();
    appendChatBubble("ai", reply);
  } catch (err) {
    $(`#${typingId}`)?.remove();
    appendChatBubble("ai", "Er ging iets mis. Probeer het opnieuw.");
  }
}

function appendChatBubble(role, text) {
  const chatLog = $("#chat-log");
  if (!chatLog) return;
  if (role === "user") {
    chatLog.insertAdjacentHTML("beforeend", `
      <div class="user-bubble" role="log">
        <div class="user-bubble-inner">${text}</div>
      </div>`);
  } else {
    chatLog.insertAdjacentHTML("beforeend", `
      <div class="ai-bubble" role="log">
        <div class="ai-bubble-row">
          <div class="ai-bubble-icon" aria-hidden="true"><i class="ti ti-robot"></i></div>
          <span class="txt-xs txt-muted fw-600">GrowUp Coach</span>
        </div>
        <div class="ai-text">${text}</div>
      </div>`);
  }
  chatLog.scrollTop = chatLog.scrollHeight;
}

/* ================================================================
   INTERESTS
   ================================================================ */
const pillColors = ["pill-indigo", "pill-mint", "pill-amber"];
let interestColorIdx = 0;

function renderInterests(interests) {
  const wrap = $("#interests-container");
  if (!wrap) return;
  wrap.innerHTML = interests.map(interest => {
    const cls = pillColors[interestColorIdx++ % 3];
    return `<span class="pill ${cls}" data-interest="${interest}">${interest}</span>`;
  }).join("");
}

function addInterest() {
  const input = $("#interest-input");
  const val = input?.value.trim();
  if (!val) return;
  if (!user.interests.includes(val)) {
    user.interests.push(val);
    const wrap = $("#interests-container");
    const cls = pillColors[interestColorIdx++ % 3];
    wrap?.insertAdjacentHTML("beforeend", `<span class="pill ${cls}" data-interest="${val}">${val}</span>`);
  }
  if (input) input.value = "";
}

/* ================================================================
   DASHBOARD JOB PREVIEW
   ================================================================ */
function renderDashJobs(jobs, limit = 3) {
  const wrap = $("#dash-jobs");
  if (!wrap) return;
  wrap.innerHTML = jobs.slice(0, limit).map(j => {
    const color = matchColor(j.match);
    return `
      <div class="job-card" tabindex="0" role="button"
           aria-label="${j.title} bij ${j.company} — ${j.match}% match"
           onclick="openJobModal('${j.id}')"
           onkeydown="if(event.key==='Enter')openJobModal('${j.id}')">
        <div class="job-header">
          <div>
            <div class="job-title">${j.title}</div>
            <div class="job-co">${j.company} · ${j.location}</div>
          </div>
          <div class="text-right" style="flex-shrink:0;margin-left:10px">
            <div class="match-score" style="color:${color}">${j.match}%</div>
            <div class="match-pct">match</div>
          </div>
        </div>
        <div>
          ${j.skills_have.slice(0,2).map(s=>`<span class="tag tag-g">${s}</span>`).join("")}
          ${j.skills_miss.slice(0,2).map(s=>`<span class="tag tag-r">– ${s}</span>`).join("")}
        </div>
      </div>`;
  }).join("");
}

/* ================================================================
   THEME TOGGLE
   ================================================================ */
function initTheme() {
  const saved = localStorage.getItem("growup-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeToggle(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("growup-theme", next);
  updateThemeToggle(next);
}

function updateThemeToggle(theme) {
  const btn = $("#theme-toggle");
  if (!btn) return;
  btn.innerHTML = theme === "dark"
    ? `<i class="ti ti-sun" aria-hidden="true"></i> Light`
    : `<i class="ti ti-moon" aria-hidden="true"></i> Dark`;
  btn.setAttribute("aria-label", `Schakel naar ${theme === "dark" ? "licht" : "donker"} thema`);
}
