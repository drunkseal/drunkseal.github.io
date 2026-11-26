/**
 * ============================================================================
 * drunkseal.github.io — Application Logic (Ableton Live Light Style)
 * ============================================================================
 */

import { PROFILE, PROJECTS, EDUCATION, HOBBIES, SKILL_CATEGORIES } from "./data.js";

class WebsiteApp {
  constructor() {
    this.currentFilter = "all";
    this.init();
  }

  init() {
    this.renderAbout();
    this.renderCounts();
    this.renderProjects();
    this.renderEducation();
    this.renderHobbies();
    this.renderSkills();
    this.bindEvents();
    this.initScrollSpy();
  }

  renderAbout() {
    const container = document.getElementById("about-paragraphs");
    if (!container) return;
    container.innerHTML = PROFILE.about.map((p) => `<p>${p}</p>`).join("");
  }

  renderCounts() {
    const allCount = PROJECTS.length;
    const hpcCount = PROJECTS.filter((p) => p.category === "hpc").length;
    const kernelCount = PROJECTS.filter((p) => p.category === "kernel").length;
    const audioCount = PROJECTS.filter((p) => p.category === "audio").length;
    const systemsCount = PROJECTS.filter((p) => p.category === "systems").length;

    const setEl = (id, count) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(count);
    };

    setEl("count-all", allCount);
    setEl("count-hpc", hpcCount);
    setEl("count-kernel", kernelCount);
    setEl("count-audio", audioCount);
    setEl("count-systems", systemsCount);
  }

  renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const filtered =
      this.currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === this.currentFilter);

    grid.innerHTML = filtered
      .map((project) => {
        const highlightsHtml = (project.highlights || [])
          .map((h) => `<li>${h}</li>`)
          .join("");

        const tagsHtml = (project.tags || [])
          .map((t) => `<span class="tech-tag">${t}</span>`)
          .join("");

        const liveBtn = project.liveUrl
          ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-accent">Live Demo ↗</a>`
          : "";

        return `
          <article class="project-card" style="--card-color: ${project.color}">
            <div class="card-top-stripe"></div>
            <div class="card-body">
              <div class="card-header-row">
                <h3 class="project-title">${project.title}</h3>
                <span class="lang-badge">${project.language}</span>
              </div>
              <div class="project-subtitle">${project.subtitle}</div>
              <p class="project-summary">${project.summary}</p>

              <div class="highlights-wrap">
                <div class="highlights-title">KEY HIGHLIGHTS</div>
                <ul class="highlights-list">
                  ${highlightsHtml}
                </ul>
              </div>

              <div class="tags-row">
                ${tagsHtml}
              </div>

              <div class="card-footer">
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                  </svg>
                  <span>Repository</span>
                </a>
                ${liveBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  renderEducation() {
    const grid = document.getElementById("education-grid");
    if (!grid) return;

    grid.innerHTML = EDUCATION.map((edu) => {
      const detailsHtml = (edu.details || [])
        .map((d) => `<li>${d}</li>`)
        .join("");

      return `
        <article class="education-card">
          <div class="edu-top-row">
            <h3 class="edu-degree">${edu.degree}</h3>
            <span class="edu-period">${edu.period}</span>
          </div>
          <div class="edu-institution">${edu.institution} — ${edu.location}</div>
          <div class="edu-focus"><strong>Focus:</strong> ${edu.focus}</div>
          <ul class="edu-details">
            ${detailsHtml}
          </ul>
        </article>
      `;
    }).join("");
  }

  renderHobbies() {
    const grid = document.getElementById("hobbies-grid");
    if (!grid) return;

    grid.innerHTML = HOBBIES.map((h) => {
      return `
        <article class="hobby-card">
          <div class="hobby-icon-row">
            <span class="hobby-icon">${h.icon}</span>
            <span class="hobby-cat-badge">${h.category}</span>
          </div>
          <h3 class="hobby-title">${h.title}</h3>
          <p class="hobby-desc">${h.description}</p>
        </article>
      `;
    }).join("");
  }

  renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    grid.innerHTML = SKILL_CATEGORIES.map((cat) => {
      const pillsHtml = cat.skills
        .map((s) => `<span class="skill-pill">${s}</span>`)
        .join("");

      return `
        <article class="skill-card">
          <h3 class="skill-category-title">
            <span class="skill-swatch" style="background: ${cat.color}"></span>
            <span>${cat.category}</span>
          </h3>
          <div class="skill-pills">
            ${pillsHtml}
          </div>
        </article>
      `;
    }).join("");
  }

  bindEvents() {
    // Project category tabs
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".filter-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        this.currentFilter = tab.dataset.filter || "all";
        this.renderProjects();
      });
    });
  }

  initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".site-nav .nav-link");

    window.addEventListener("scroll", () => {
      let currentId = "";
      const scrollPos = window.scrollY + 100;

      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.getAttribute("id");
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
          link.classList.add("active");
        }
      });
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  new WebsiteApp();
});
