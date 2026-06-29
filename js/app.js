/**
 * GrowUp v2 — app.js
 * Navigation, event wiring, and initialization.
 */

"use strict";

/* ================================================================
   NAVIGATION
   ================================================================ */
const pageTitles = {
  dashboard:    "Dashboard",
  profiel:      "Mijn profiel",
  competenties: "Competenties",
  vacatures:    "Vacatures",
  opleidingen:  "Opleidingen",
  skillgap:     "Skill Gap Analyse",
  roadmap:      "Carrière Roadmap",
  aicoach:      "AI Coach",
};

function show(id, triggerEl) {
  // Hide all sections
  document.querySelectorAll(".section").forEach(s => {
    s.classList.remove("active");
    s.setAttribute("aria-hidden", "true");
  });
  // Deactivate all nav buttons
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-current", "false");
  });

  // Show target
  const section = document.getElementById("sec-" + id);
  if (section) {
    section.classList.add("active");
    section.setAttribute("aria-hidden", "false");
  }

  // Activate nav button
  if (triggerEl) {
    triggerEl.classList.add("active");
    triggerEl.setAttribute("aria-current", "page");
  }

  // Update page title
  const title = document.getElementById("page-title");
  if (title) title.textContent = pageTitles[id] ?? id;

  closeMobile();
  window.scrollTo(0, 0);
}

/* ================================================================
   MOBILE SIDEBAR
   ================================================================ */
function toggleMobile() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  sidebar.classList.toggle("open");
  overlay.classList.toggle("visible");

  const isOpen = sidebar.classList.contains("open");
  sidebar.setAttribute("aria-hidden", isOpen ? "false" : "true");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", isOpen ? "true" : "false");
}

function closeMobile() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  sidebar.classList.remove("open");
  overlay.classList.remove("visible");
  sidebar.setAttribute("aria-hidden", "true");
  document.getElementById("menu-toggle")?.setAttribute("aria-expanded", "false");
}

/* ================================================================
   VACATURE FILTERS (event wiring)
   ================================================================ */
function setupVacatureFilters() {
  const searchInput  = document.getElementById("job-search");
  const sectorSelect = document.getElementById("job-sector");
  const sortSelect   = document.getElementById("job-sort");

  function doFilter() {
    filterJobs(searchInput?.value, sectorSelect?.value);
  }

  searchInput?.addEventListener("input", doFilter);
  sectorSelect?.addEventListener("change", doFilter);
  sortSelect?.addEventListener("change", () => sortJobs(sortSelect.value));
}

/* ================================================================
   OPLEIDING FILTERS (event wiring)
   ================================================================ */
function setupCourseFilters() {
  const searchInput = document.getElementById("course-search");
  const priceSelect = document.getElementById("course-price");

  function doFilter() {
    filterCourses(searchInput?.value, priceSelect?.value);
  }

  searchInput?.addEventListener("input", doFilter);
  priceSelect?.addEventListener("change", doFilter);
}

/* ================================================================
   SKILL GAP
   ================================================================ */
function setupSkillGap() {
  const sel = document.getElementById("gap-select");
  if (!sel) return;
  sel.addEventListener("change", () => updateGap(sel.value));
}

/* ================================================================
   AI COACH
   ================================================================ */
function setupAICoach() {
  const input = document.getElementById("chat-input");
  input?.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendChat();
    }
  });
}

/* ================================================================
   PROFIEL — interest input
   ================================================================ */
function setupInterestInput() {
  const input = document.getElementById("interest-input");
  input?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      addInterest();
    }
  });
}

/* ================================================================
   KEYBOARD: close modal on Escape
   ================================================================ */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeJobModal();
    closeMobile();
  }
});

/* ================================================================
   INIT — runs on DOMContentLoaded
   ================================================================ */
function init() {
  // 1. Theme
  initTheme();

  // 2. Render user data into sidebar
  renderUserMini(user);
  renderTopbarBadge(user);

  // 3. Dashboard
  renderDashMetrics(user);
  document.getElementById("score-ring-svg").innerHTML = renderScoreRing(user.developmentScore);
  renderDashJobs(jobsData, 3);

  // 4. Next steps widget
  renderNextSteps(nextSteps);

  // 5. Profiel
  renderInterests(user.interests);
  renderGoalCards(user.goals);

  // 6. Competenties
  renderCompetencies(user.competencies);

  // 7. Vacatures
  renderJobs(jobsData);
  setupVacatureFilters();

  // 8. Opleidingen
  renderCourses(coursesData);
  setupCourseFilters();

  // 9. Skill Gap
  updateGap("Business Analist");
  setupSkillGap();

  // 10. AI Coach
  setupAICoach();

  // 11. Profiel form
  setupInterestInput();

  // Mark initial section as visible
  document.getElementById("sec-dashboard")?.setAttribute("aria-hidden", "false");
}

document.addEventListener("DOMContentLoaded", init);
