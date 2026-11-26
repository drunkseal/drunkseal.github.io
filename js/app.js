/**
 * ============================================================================
 * drunkseal.github.io — Ableton Live Web Application Logic
 * ============================================================================
 */

import { PROFILE_INFO, TRACKS, SCENES, CLIPS, EQ_BANDS } from "./data.js";
import { DawAudioEngine } from "./audio.js";

class AbletonApp {
  constructor() {
    this.audio = new DawAudioEngine();
    this.selectedClipId = "opendynamo";
    this.currentView = "session"; // "session" | "arrangement"
    this.activeCategory = "all";
    this.activeTag = null;
    this.searchQuery = "";
    this.launchedClipId = null;

    // Track mixer states
    this.trackStates = {};
    TRACKS.forEach((t) => {
      this.trackStates[t.id] = {
        active: true,
        solo: false,
        volume: 0.82
      };
    });

    // EQ bands local state
    this.eqBands = JSON.parse(JSON.stringify(EQ_BANDS));
    this.activeEqBandId = null;

    // Macro knobs state
    this.macros = [
      { key: "cutoff", label: "CUTOFF", val: 68, min: 0, max: 100, unit: "%" },
      { key: "reverbMix", label: "REVERB", val: 34, min: 0, max: 100, unit: "%" },
      { key: "detune", label: "DETUNE", val: 24, min: 0, max: 100, unit: "ct" },
      { key: "drive", label: "DRIVE", val: 42, min: 0, max: 100, unit: "%" }
    ];

    this.initDOMElements();
    this.initAudioBindings();
    this.bindEvents();
    this.render();
    this.startTelemetryLoop();
    this.initVisualizers();
  }

  initDOMElements() {
    this.dom = {
      shell: document.getElementById("daw-shell"),
      sessionView: document.getElementById("session-view"),
      arrangementView: document.getElementById("arrangement-view"),
      sessionGrid: document.getElementById("session-grid"),
      arrangementTimeline: document.getElementById("arrangement-timeline"),
      tabSession: document.getElementById("tab-session"),
      tabArrangement: document.getElementById("tab-arrangement"),
      playBtn: document.getElementById("play-btn"),
      stopBtn: document.getElementById("stop-btn"),
      metroBtn: document.getElementById("metro-btn"),
      bpmInput: document.getElementById("bpm-input"),
      beatDisplay: document.getElementById("beat-display"),
      linkBtn: document.getElementById("link-btn"),
      infoViewText: document.getElementById("info-view-text"),
      browserCategories: document.getElementById("browser-categories"),
      browserPlaces: document.getElementById("browser-places"),
      tagCloud: document.getElementById("tag-cloud"),
      clipSearch: document.getElementById("clip-search"),
      browserPanel: document.getElementById("browser-panel"),
      browserCollapseBtn: document.getElementById("browser-collapse-btn"),
      toggleBrowserBtn: document.getElementById("toggle-browser-btn"),
      deviceRack: document.getElementById("device-rack"),
      rackCollapseBtn: document.getElementById("rack-collapse-btn"),
      rackTrackPill: document.getElementById("rack-track-pill"),
      rackClipName: document.getElementById("rack-clip-name"),
      inspectorTitle: document.getElementById("inspector-device-title"),
      inspectorBadge: document.getElementById("inspector-badge"),
      inspectorBody: document.getElementById("inspector-body"),
      eqCanvas: document.getElementById("eq-canvas"),
      eqBandsEl: document.getElementById("eq-bands"),
      eqActiveBand: document.getElementById("eq-active-band"),
      scopeCanvas: document.getElementById("scope-canvas"),
      scopeStatus: document.getElementById("scope-status"),
      macroGrid: document.getElementById("macro-grid"),
      cpuFill: document.getElementById("cpu-fill"),
      cpuVal: document.getElementById("cpu-val")
    };
  }

  initAudioBindings() {
    this.audio.onStep = (step) => {
      const bar = Math.floor(step / 16) + 1;
      const beat = (Math.floor(step / 4) % 4) + 1;
      const sixteenth = (step % 4) + 1;
      const pad = (n) => String(n).padStart(3, "0");
      if (this.dom.beatDisplay) {
        this.dom.beatDisplay.textContent = `${pad(bar)} . ${beat} . ${sixteenth}`;
      }
      this.animateStepMeters(step);
    };
  }

  bindEvents() {
    // View Switcher (Session vs Arrangement)
    this.dom.tabSession?.addEventListener("click", () => this.switchView("session"));
    this.dom.tabArrangement?.addEventListener("click", () => this.switchView("arrangement"));

    // Transport buttons
    this.dom.playBtn?.addEventListener("click", () => this.togglePlay());
    this.dom.stopBtn?.addEventListener("click", () => this.stopTransport());
    this.dom.metroBtn?.addEventListener("click", () => this.toggleMetronome());

    // BPM input
    this.dom.bpmInput?.addEventListener("change", (e) => {
      this.audio.setBpm(e.target.value);
    });

    // Keyboard shortcuts: Space = Play/Stop, Tab = View Toggle
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.code === "Space") {
        e.preventDefault();
        this.togglePlay();
      } else if (e.code === "Tab") {
        e.preventDefault();
        this.switchView(this.currentView === "session" ? "arrangement" : "session");
      }
    });

    // Search and filters
    this.dom.clipSearch?.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.toLowerCase().trim();
      this.renderSessionGrid();
    });

    // Panels collapse
    this.dom.browserCollapseBtn?.addEventListener("click", () => {
      this.dom.browserPanel?.classList.toggle("collapsed");
      this.dom.browserCollapseBtn.textContent = this.dom.browserPanel?.classList.contains("collapsed") ? "›" : "‹";
    });

    this.dom.toggleBrowserBtn?.addEventListener("click", () => {
      this.dom.browserPanel?.classList.toggle("mobile-open");
    });

    this.dom.rackCollapseBtn?.addEventListener("click", () => {
      this.dom.deviceRack?.classList.toggle("collapsed");
      this.dom.rackCollapseBtn.textContent = this.dom.deviceRack?.classList.contains("collapsed") ? "⌃" : "⌄";
    });

    // Quick navigation chips in header
    document.querySelectorAll(".nav-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".nav-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        const target = chip.dataset.quick;
        if (target === "all") {
          this.activeCategory = "all";
          this.activeTag = null;
          this.selectClip("opendynamo");
        } else if (target === "about") {
          this.selectClip("about-bio");
        } else if (target === "education") {
          this.selectClip("education");
        } else if (target === "hobbies") {
          this.selectClip("hobbies");
        }
        this.renderSessionGrid();
      });
    });

    // Global Info View hover handling
    document.addEventListener("mouseover", (e) => {
      const el = e.target.closest("[data-info]");
      if (el && this.dom.infoViewText) {
        this.dom.infoViewText.textContent = el.getAttribute("data-info");
      }
    });

    document.addEventListener("mouseout", (e) => {
      const el = e.target.closest("[data-info]");
      if (el && !e.relatedTarget?.closest("[data-info]") && this.dom.infoViewText) {
        this.dom.infoViewText.textContent =
          "Hover over any clip, track fader, or rack control to inspect details. Click a clip to launch it into the Device Rack.";
      }
    });

    // Link button toggle easter egg
    this.dom.linkBtn?.addEventListener("click", () => {
      this.dom.linkBtn.classList.toggle("active");
    });
  }

  switchView(view) {
    this.currentView = view;
    if (view === "session") {
      this.dom.sessionView?.removeAttribute("hidden");
      this.dom.sessionView?.classList.add("active");
      this.dom.arrangementView?.setAttribute("hidden", "true");
      this.dom.arrangementView?.classList.remove("active");
      this.dom.tabSession?.classList.add("active");
      this.dom.tabSession?.setAttribute("aria-selected", "true");
      this.dom.tabArrangement?.classList.remove("active");
      this.dom.tabArrangement?.setAttribute("aria-selected", "false");
    } else {
      this.dom.arrangementView?.removeAttribute("hidden");
      this.dom.arrangementView?.classList.add("active");
      this.dom.sessionView?.setAttribute("hidden", "true");
      this.dom.sessionView?.classList.remove("active");
      this.dom.tabArrangement?.classList.add("active");
      this.dom.tabArrangement?.setAttribute("aria-selected", "true");
      this.dom.tabSession?.classList.remove("active");
      this.dom.tabSession?.setAttribute("aria-selected", "false");
      this.renderArrangementTimeline();
    }
  }

  togglePlay() {
    if (this.audio.isPlaying) {
      this.audio.stop(false);
      this.dom.playBtn?.classList.remove("playing");
      this.dom.playBtn?.setAttribute("aria-pressed", "false");
      if (this.dom.scopeStatus) this.dom.scopeStatus.textContent = "IDLE";
    } else {
      this.audio.start();
      this.dom.playBtn?.classList.add("playing");
      this.dom.playBtn?.setAttribute("aria-pressed", "true");
      if (this.dom.scopeStatus) this.dom.scopeStatus.textContent = "STREAMING";
    }
  }

  stopTransport() {
    this.audio.stop(true);
    this.dom.playBtn?.classList.remove("playing");
    this.dom.playBtn?.setAttribute("aria-pressed", "false");
    if (this.dom.scopeStatus) this.dom.scopeStatus.textContent = "STOPPED";
    this.clearAllVUMeters();
  }

  toggleMetronome() {
    this.audio.metronome = !this.audio.metronome;
    this.dom.metroBtn?.classList.toggle("active", this.audio.metronome);
    this.dom.metroBtn?.setAttribute("aria-pressed", String(this.audio.metronome));
  }

  selectClip(clipId) {
    this.selectedClipId = clipId;
    this.launchedClipId = clipId;
    this.renderSessionGrid();
    this.renderInspector();
    if (this.currentView === "arrangement") {
      this.renderArrangementTimeline();
    }
  }

  render() {
    this.renderBrowser();
    this.renderSessionGrid();
    this.renderInspector();
    this.renderEqControls();
    this.renderMacroKnobs();
  }

  renderBrowser() {
    // Categories list
    if (this.dom.browserCategories) {
      this.dom.browserCategories.innerHTML = "";

      const allLi = document.createElement("li");
      allLi.className = `browser-item ${this.activeCategory === "all" ? "active" : ""}`;
      allLi.setAttribute("data-info", "Show all project clips across all tracks.");
      allLi.innerHTML = `
        <div class="browser-item-left">
          <span class="browser-swatch" style="background: #ffffff"></span>
          <span>All Clips</span>
        </div>
        <span class="browser-count">${CLIPS.length}</span>
      `;
      allLi.addEventListener("click", () => {
        this.activeCategory = "all";
        this.activeTag = null;
        this.render();
      });
      this.dom.browserCategories.appendChild(allLi);

      TRACKS.forEach((track) => {
        const count = CLIPS.filter((c) => c.trackId === track.id).length;
        const li = document.createElement("li");
        li.className = `browser-item ${this.activeCategory === track.id ? "active" : ""}`;
        li.setAttribute("data-info", `Filter track: ${track.name} — ${track.description}`);
        li.innerHTML = `
          <div class="browser-item-left">
            <span class="browser-swatch" style="background: ${track.color}"></span>
            <span>${track.name}</span>
          </div>
          <span class="browser-count">${count}</span>
        `;
        li.addEventListener("click", () => {
          this.activeCategory = track.id;
          this.activeTag = null;
          this.render();
        });
        this.dom.browserCategories.appendChild(li);
      });
    }

    // Places / Personal sections
    if (this.dom.browserPlaces) {
      this.dom.browserPlaces.innerHTML = "";
      const places = [
        { id: "about-bio", label: "About / Bio", iconColor: "#f2cf43", info: "Personal introduction and engineering focus." },
        { id: "education", label: "Education [Slot]", iconColor: "#f2cf43", info: "Editable Education details. Customize in js/data.js." },
        { id: "hobbies", label: "Hobbies [Slot]", iconColor: "#f2cf43", info: "Editable Hobbies and music tinkering. Customize in js/data.js." },
        { id: "contact-links", label: "Links & Socials", iconColor: "#d9b532", info: "Direct links to GitHub, X/Twitter, and lebruit.ir." }
      ];

      places.forEach((p) => {
        const li = document.createElement("li");
        li.className = `browser-item ${this.selectedClipId === p.id ? "active" : ""}`;
        li.setAttribute("data-info", p.info);
        li.innerHTML = `
          <div class="browser-item-left">
            <span class="browser-swatch" style="background: ${p.iconColor}"></span>
            <span>${p.label}</span>
          </div>
        `;
        li.addEventListener("click", () => {
          this.selectClip(p.id);
        });
        this.dom.browserPlaces.appendChild(li);
      });
    }

    // Tag cloud
    if (this.dom.tagCloud) {
      const tagSet = new Set();
      CLIPS.forEach((c) => c.tags?.forEach((t) => tagSet.add(t)));
      this.dom.tagCloud.innerHTML = "";

      Array.from(tagSet).sort().forEach((tag) => {
        const btn = document.createElement("button");
        btn.className = `tag-btn ${this.activeTag === tag ? "active" : ""}`;
        btn.textContent = tag;
        btn.setAttribute("data-info", `Filter projects tagged with "${tag}".`);
        btn.addEventListener("click", () => {
          this.activeTag = this.activeTag === tag ? null : tag;
          this.render();
        });
        this.dom.tagCloud.appendChild(btn);
      });
    }
  }

  renderSessionGrid() {
    if (!this.dom.sessionGrid) return;
    this.dom.sessionGrid.innerHTML = "";

    // Render 5 Domain Tracks
    TRACKS.forEach((track) => {
      const trackState = this.trackStates[track.id];
      const col = document.createElement("div");
      col.className = `track-column ${!trackState.active ? "muted" : ""}`;
      col.style.setProperty("--track-color", track.color);

      // Track Header
      const header = document.createElement("div");
      header.className = "track-header";
      header.setAttribute("data-info", `Track ${track.index}: ${track.name}. ${track.description}`);
      header.innerHTML = `
        <span class="track-index">${track.index}</span>
        <span class="track-title">${track.name}</span>
      `;
      col.appendChild(header);

      // 4 Clip Slots
      const slotsContainer = document.createElement("div");
      slotsContainer.className = "clip-slots";

      for (let row = 0; row < 4; row++) {
        const clip = CLIPS.find((c) => c.trackId === track.id && c.sceneRow === row);
        const slot = document.createElement("div");
        slot.className = "clip-slot";

        if (!clip) {
          slot.classList.add("empty");
          slot.setAttribute("data-info", "Empty Clip Slot");
        } else {
          // Check filters
          const matchesCategory = this.activeCategory === "all" || this.activeCategory === track.id;
          const matchesTag = !this.activeTag || clip.tags?.includes(this.activeTag);
          const matchesSearch =
            !this.searchQuery ||
            clip.title.toLowerCase().includes(this.searchQuery) ||
            clip.subtitle.toLowerCase().includes(this.searchQuery) ||
            clip.tags?.some((t) => t.toLowerCase().includes(this.searchQuery));

          if (!matchesCategory || !matchesTag || !matchesSearch) {
            slot.classList.add("dimmed");
          }

          if (clip.isTemplate) {
            slot.classList.add("template");
          }

          if (this.selectedClipId === clip.id) {
            slot.classList.add("selected");
          }
          if (this.launchedClipId === clip.id) {
            slot.classList.add("launched");
          }

          slot.setAttribute(
            "data-info",
            `Clip: ${clip.title} (${clip.lang || "General"}). ${clip.subtitle}. Click to launch into Device Rack.`
          );

          const card = document.createElement("button");
          card.className = "clip-card";
          card.style.setProperty("--clip-bg", clip.color);
          card.innerHTML = `
            <div class="clip-launch-btn" title="Launch Clip">▶</div>
            <div class="clip-meta">
              <div class="clip-top-row">
                <span class="clip-name">${clip.title}</span>
                <span class="clip-lang">${clip.lang}</span>
              </div>
              <div class="clip-sub">${clip.subtitle}</div>
            </div>
          `;

          card.addEventListener("click", () => {
            this.selectClip(clip.id);
          });

          slot.appendChild(card);
        }
        slotsContainer.appendChild(slot);
      }
      col.appendChild(slotsContainer);

      // Track Mixer Strip
      const mixer = document.createElement("div");
      mixer.className = "mixer-strip";

      const btnRow = document.createElement("div");
      btnRow.className = "mixer-buttons";

      // Activator button (Yellow track number)
      const actBtn = document.createElement("button");
      actBtn.className = `mix-btn activator ${trackState.active ? "on" : ""}`;
      actBtn.textContent = track.index.replace(/^0/, "");
      actBtn.setAttribute("data-info", `Track Activator (${track.index}): Enable/mute this domain track.`);
      actBtn.addEventListener("click", () => {
        trackState.active = !trackState.active;
        actBtn.classList.toggle("on", trackState.active);
        col.classList.toggle("muted", !trackState.active);
      });

      // Solo button (Blue 'S')
      const soloBtn = document.createElement("button");
      soloBtn.className = `mix-btn solo ${trackState.solo ? "on" : ""}`;
      soloBtn.textContent = "S";
      soloBtn.setAttribute("data-info", `Solo Track (${track.index}): Isolate this domain.`);
      soloBtn.addEventListener("click", () => {
        trackState.solo = !trackState.solo;
        soloBtn.classList.toggle("on", trackState.solo);
      });

      // Arm button (Red circle)
      const armBtn = document.createElement("button");
      armBtn.className = "mix-btn arm";
      armBtn.innerHTML = "●";
      armBtn.setAttribute("data-info", `Arm Recording (${track.index}): Live audition mode.`);
      armBtn.addEventListener("click", () => {
        armBtn.classList.toggle("on");
      });

      btnRow.appendChild(actBtn);
      btnRow.appendChild(soloBtn);
      btnRow.appendChild(armBtn);
      mixer.appendChild(btnRow);

      // Fader & VU Meter
      const faderArea = document.createElement("div");
      faderArea.className = "mixer-fader-area";

      const faderCtrl = document.createElement("div");
      faderCtrl.className = "fader-control";
      const fader = document.createElement("input");
      fader.type = "range";
      fader.className = "fader-slider";
      fader.min = "0";
      fader.max = "1";
      fader.step = "0.01";
      fader.value = String(trackState.volume);
      fader.setAttribute("data-info", `Volume Fader (${track.index}): Adjust track gain.`);

      const dbLabel = document.createElement("span");
      dbLabel.className = "fader-db";
      dbLabel.textContent = this.formatDb(trackState.volume);

      fader.addEventListener("input", (e) => {
        trackState.volume = parseFloat(e.target.value);
        dbLabel.textContent = this.formatDb(trackState.volume);
      });

      faderCtrl.appendChild(fader);
      faderCtrl.appendChild(dbLabel);

      const vu = this.createVUMeter(`vu-${track.id}`);

      faderArea.appendChild(faderCtrl);
      faderArea.appendChild(vu);
      mixer.appendChild(faderArea);

      col.appendChild(mixer);
      this.dom.sessionGrid.appendChild(col);
    });

    // Render Master Column
    const masterCol = document.createElement("div");
    masterCol.className = "track-column master-column";
    masterCol.style.setProperty("--track-color", "#e0e0e0");

    const masterHeader = document.createElement("div");
    masterHeader.className = "track-header";
    masterHeader.setAttribute("data-info", "Master Track: Global scene launch & main mix bus.");
    masterHeader.innerHTML = `
      <span class="track-index">MST</span>
      <span class="track-title">MASTER</span>
    `;
    masterCol.appendChild(masterHeader);

    // 4 Scene Launch buttons
    const sceneSlots = document.createElement("div");
    sceneSlots.className = "clip-slots";

    SCENES.forEach((scene) => {
      const sceneBtn = document.createElement("button");
      sceneBtn.className = "scene-slot";
      sceneBtn.setAttribute("data-info", `Launch Scene: ${scene.name}. Fires all clips in this row simultaneously.`);
      sceneBtn.innerHTML = `
        <span>${scene.name}</span>
        <span class="scene-play-icon">▶</span>
      `;
      sceneBtn.addEventListener("click", () => {
        document.querySelectorAll(".scene-slot").forEach((s) => s.classList.remove("active"));
        sceneBtn.classList.add("active");
        // Launch first available clip in this row
        const rowClips = CLIPS.filter((c) => c.sceneRow === scene.id);
        if (rowClips.length > 0) {
          this.selectClip(rowClips[0].id);
        }
      });
      sceneSlots.appendChild(sceneBtn);
    });
    masterCol.appendChild(sceneSlots);

    // Master Mixer
    const masterMixer = document.createElement("div");
    masterMixer.className = "mixer-strip";

    const masterBtnRow = document.createElement("div");
    masterBtnRow.className = "mixer-buttons";
    masterBtnRow.innerHTML = `
      <button class="mix-btn activator on" data-info="Master bus active">M</button>
      <button class="mix-btn" data-info="Cue bus">C</button>
      <button class="mix-btn" data-info="Crossfader assign">A/B</button>
    `;
    masterMixer.appendChild(masterBtnRow);

    const masterFaderArea = document.createElement("div");
    masterFaderArea.className = "mixer-fader-area";

    const mFaderCtrl = document.createElement("div");
    mFaderCtrl.className = "fader-control";
    const mFader = document.createElement("input");
    mFader.type = "range";
    mFader.className = "fader-slider";
    mFader.min = "0";
    mFader.max = "1";
    mFader.step = "0.01";
    mFader.value = "0.85";
    mFader.setAttribute("data-info", "Master Output Level.");

    const mDbLabel = document.createElement("span");
    mDbLabel.className = "fader-db";
    mDbLabel.textContent = "0.0 dB";

    mFader.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      this.audio.setMasterVolume(val);
      mDbLabel.textContent = this.formatDb(val);
    });

    mFaderCtrl.appendChild(mFader);
    mFaderCtrl.appendChild(mDbLabel);

    const masterVu = this.createVUMeter("vu-master");
    masterFaderArea.appendChild(mFaderCtrl);
    masterFaderArea.appendChild(masterVu);
    masterMixer.appendChild(masterFaderArea);

    masterCol.appendChild(masterMixer);
    this.dom.sessionGrid.appendChild(masterCol);
  }

  createVUMeter(id) {
    const vu = document.createElement("div");
    vu.className = "vu-meter";
    vu.id = id;
    for (let i = 0; i < 10; i++) {
      const seg = document.createElement("span");
      seg.className = `vu-seg ${i > 7 ? "peak" : i > 5 ? "mid" : "low"}`;
      vu.appendChild(seg);
    }
    return vu;
  }

  formatDb(linear) {
    if (linear <= 0.001) return "-inf dB";
    const db = 20 * Math.log10(linear / 0.85);
    return `${db >= 0 ? "+" : ""}${db.toFixed(1)} dB`;
  }

  renderArrangementTimeline() {
    if (!this.dom.arrangementTimeline) return;
    this.dom.arrangementTimeline.innerHTML = "";

    // Arrangement Ruler (Years: 2020..2026)
    const ruler = document.createElement("div");
    ruler.className = "arr-ruler";
    ruler.innerHTML = `
      <div>TRACK / LANE</div>
      <div>2020</div>
      <div>2021</div>
      <div>2022</div>
      <div>2023</div>
      <div>2024</div>
      <div>2025</div>
      <div>2026</div>
    `;
    this.dom.arrangementTimeline.appendChild(ruler);

    // Horizontal track lanes
    TRACKS.forEach((track) => {
      const lane = document.createElement("div");
      lane.className = "arr-lane";
      lane.style.setProperty("--track-color", track.color);

      const laneHead = document.createElement("div");
      laneHead.className = "arr-lane-head";
      laneHead.innerHTML = `
        <span class="track-index">${track.index}</span>
        <span class="track-title">${track.name}</span>
      `;
      lane.appendChild(laneHead);

      const laneTrack = document.createElement("div");
      laneTrack.className = "arr-lane-track";

      const trackClips = CLIPS.filter((c) => c.trackId === track.id);
      trackClips.forEach((clip) => {
        const arrClip = document.createElement("button");
        arrClip.className = `arr-clip ${this.selectedClipId === clip.id ? "selected" : ""}`;
        arrClip.style.setProperty("--clip-bg", clip.color);
        arrClip.setAttribute("data-info", `Arrangement Clip: ${clip.title} (${clip.year}). Click to inspect.`);
        arrClip.innerHTML = `
          <span class="arr-clip-title">${clip.title}</span>
          <span class="arr-clip-year">${clip.year} • ${clip.lang}</span>
        `;
        arrClip.addEventListener("click", () => {
          this.selectClip(clip.id);
        });
        laneTrack.appendChild(arrClip);
      });

      lane.appendChild(laneTrack);
      this.dom.arrangementTimeline.appendChild(lane);
    });
  }

  renderInspector() {
    const clip = CLIPS.find((c) => c.id === this.selectedClipId) || CLIPS[0];
    const track = TRACKS.find((t) => t.id === clip.trackId);

    if (this.dom.rackTrackPill && track) {
      this.dom.rackTrackPill.textContent = `${track.index} ${track.name}`;
      this.dom.rackTrackPill.style.background = track.color;
    }
    if (this.dom.rackClipName) {
      this.dom.rackClipName.textContent = clip.title;
    }
    if (this.dom.inspectorTitle) {
      this.dom.inspectorTitle.textContent = clip.title;
    }
    if (this.dom.inspectorBadge) {
      this.dom.inspectorBadge.textContent = clip.lang || "MODULE";
    }

    if (!this.dom.inspectorBody) return;

    let actionsHtml = "";
    if (clip.url) {
      actionsHtml += `
        <a class="repo-btn" href="${clip.url}" target="_blank" rel="noopener noreferrer" data-info="Open GitHub repository in new tab">
          <svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
          <span>Repository</span>
        </a>
      `;
    }
    if (clip.liveUrl) {
      actionsHtml += `
        <a class="repo-btn secondary" href="${clip.liveUrl}" target="_blank" rel="noopener noreferrer" data-info="Open deployed live preview in new tab">
          <span>Live Demo ↗</span>
        </a>
      `;
    }

    const templateNotice = clip.isTemplate
      ? `
        <div class="template-callout" data-info="Editable template slot. Edit js/data.js to customize.">
          <strong>★ Editable Personal Info Slot:</strong> Edit <code>js/data.js</code> (clip ID <code>${clip.id}</code>) to add your exact education, degrees, research details, or personal hobbies!
        </div>
      `
      : "";

    const highlightsList = (clip.highlights || [])
      .map((h) => `<li>${h}</li>`)
      .join("");

    const specsChips = (clip.specs || [])
      .map((s) => `<span class="spec-chip">${s}</span>`)
      .join("");

    this.dom.inspectorBody.innerHTML = `
      <div class="inspector-top">
        <div>
          <h2 class="inspector-title">${clip.title}</h2>
          <p class="inspector-subtitle">${clip.subtitle}</p>
        </div>
        <div class="inspector-actions">
          ${actionsHtml}
        </div>
      </div>

      ${templateNotice}

      <p class="inspector-desc">${clip.summary}</p>

      <div class="inspector-cols">
        <div class="spec-box">
          <div class="spec-box-title">KEY HIGHLIGHTS / ARCHITECTURE</div>
          <ul class="highlight-list">
            ${highlightsList}
          </ul>
        </div>
        <div class="spec-box">
          <div class="spec-box-title">SPECIFICATIONS & TAGS</div>
          <div class="chip-row">
            ${specsChips}
          </div>
        </div>
      </div>
    `;
  }

  renderEqControls() {
    if (!this.dom.eqBandsEl) return;
    this.dom.eqBandsEl.innerHTML = "";

    this.eqBands.forEach((band) => {
      const btn = document.createElement("button");
      btn.className = `eq-band-btn ${this.activeEqBandId === band.id ? "active" : ""}`;
      btn.textContent = band.label;
      btn.style.borderColor = band.color;
      btn.setAttribute("data-info", `EQ Band: ${band.label} (${band.freqHz}Hz, +${band.gainDb}dB). Click to isolate.`);
      btn.addEventListener("click", () => {
        this.activeEqBandId = this.activeEqBandId === band.id ? null : band.id;
        if (this.dom.eqActiveBand) {
          this.dom.eqActiveBand.textContent = this.activeEqBandId ? band.label : "ALL BANDS";
        }
        this.renderEqControls();
        this.drawEqCurve();
      });
      this.dom.eqBandsEl.appendChild(btn);
    });

    this.drawEqCurve();
  }

  drawEqCurve() {
    const canvas = this.dom.eqCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = "#121212";
    ctx.fillRect(0, 0, w, h);

    // Grid lines: 100Hz, 1kHz, 10kHz
    ctx.strokeStyle = "#252525";
    ctx.lineWidth = 1;
    [0.2, 0.5, 0.8].forEach((xf) => {
      ctx.beginPath();
      ctx.moveTo(w * xf, 0);
      ctx.lineTo(w * xf, h);
      ctx.stroke();
    });
    // 0dB center line
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Draw Smooth Frequency Response Curve
    ctx.strokeStyle = "#4dc3ff";
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let x = 0; x <= w; x += 2) {
      const normFreq = x / w;
      let totalGain = 0;
      this.eqBands.forEach((b, idx) => {
        const bandCenter = (idx + 0.8) / (this.eqBands.length + 0.6);
        const dist = Math.abs(normFreq - bandCenter);
        const influence = Math.exp(-Math.pow(dist / 0.14, 2));
        const gain = this.activeEqBandId && this.activeEqBandId !== b.id ? b.gainDb * 0.2 : b.gainDb;
        totalGain += gain * influence;
      });

      const y = h / 2 - totalGain * 5.2;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Fill under curve
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = "rgba(77, 195, 255, 0.12)";
    ctx.fill();

    // Draw Band Nodes
    this.eqBands.forEach((b, idx) => {
      const x = ((idx + 0.8) / (this.eqBands.length + 0.6)) * w;
      const y = h / 2 - b.gainDb * 5.2;
      const isSelected = this.activeEqBandId === b.id;

      ctx.fillStyle = isSelected ? "#ffffff" : b.color;
      ctx.beginPath();
      ctx.arc(x, y, isSelected ? 5.5 : 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }

  renderMacroKnobs() {
    if (!this.dom.macroGrid) return;
    this.dom.macroGrid.innerHTML = "";

    this.macros.forEach((m) => {
      const wrap = document.createElement("div");
      wrap.className = "macro-knob-wrap";
      wrap.setAttribute("data-info", `Macro Knob: ${m.label}. Drag up/down to adjust parameter.`);

      const dial = document.createElement("div");
      dial.className = "knob-dial";

      const needle = document.createElement("span");
      needle.className = "knob-needle";
      // Map 0..100 to -135deg .. +135deg
      const deg = -135 + (m.val / 100) * 270;
      needle.style.transform = `rotate(${deg}deg)`;

      dial.appendChild(needle);

      const label = document.createElement("span");
      label.className = "macro-label";
      label.textContent = m.label;

      const valDisplay = document.createElement("span");
      valDisplay.className = "macro-val";
      valDisplay.textContent = `${m.val}${m.unit}`;

      // Mouse drag adjustment
      let startY = 0;
      let startVal = m.val;

      const onMouseMove = (moveEvent) => {
        const delta = (startY - moveEvent.clientY) * 0.8;
        let nextVal = Math.round(startVal + delta);
        nextVal = Math.max(m.min, Math.min(m.max, nextVal));
        m.val = nextVal;
        valDisplay.textContent = `${nextVal}${m.unit}`;
        const newDeg = -135 + (nextVal / 100) * 270;
        needle.style.transform = `rotate(${newDeg}deg)`;
        this.audio.setMacro(m.key, nextVal);
      };

      const onMouseUp = () => {
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
      };

      dial.addEventListener("mousedown", (downEvent) => {
        startY = downEvent.clientY;
        startVal = m.val;
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
      });

      wrap.appendChild(dial);
      wrap.appendChild(label);
      wrap.appendChild(valDisplay);
      this.dom.macroGrid.appendChild(wrap);
    });
  }

  initVisualizers() {
    const scopeCanvas = this.dom.scopeCanvas;
    if (!scopeCanvas) return;
    const ctx = scopeCanvas.getContext("2d");
    const buffer = new Uint8Array(256);
    let phase = 0;

    const renderScope = () => {
      requestAnimationFrame(renderScope);
      const w = scopeCanvas.width;
      const h = scopeCanvas.height;

      ctx.fillStyle = "#121212";
      ctx.fillRect(0, 0, w, h);

      // Subtle center line
      ctx.strokeStyle = "#252525";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      const hasAudio = this.audio.getWaveformSamples(buffer);

      ctx.strokeStyle = hasAudio ? "#4cd964" : "#ff764d";
      ctx.lineWidth = 1.8;
      ctx.beginPath();

      if (hasAudio) {
        for (let i = 0; i < buffer.length; i++) {
          const v = buffer[i] / 128.0;
          const y = (v * h) / 2;
          const x = (i / buffer.length) * w;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      } else {
        // Idle ambient oscilloscope wave
        phase += 0.04;
        for (let x = 0; x <= w; x += 2) {
          const normX = x / w;
          const y = h / 2 + Math.sin(normX * 8 + phase) * 8 * Math.cos(normX * 3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    };

    renderScope();
  }

  animateStepMeters(step) {
    // Pulse random track VU meters lightly to mirror active DAW feel
    TRACKS.forEach((track) => {
      const vu = document.getElementById(`vu-${track.id}`);
      if (!vu) return;
      const segs = vu.querySelectorAll(".vu-seg");
      const litCount = Math.floor(Math.random() * (step % 4 === 0 ? 7 : 4)) + 1;
      segs.forEach((seg, idx) => {
        seg.classList.toggle("lit", idx < litCount);
      });
    });

    const masterVu = document.getElementById("vu-master");
    if (masterVu) {
      const segs = masterVu.querySelectorAll(".vu-seg");
      const litCount = Math.floor(Math.random() * 5) + 3;
      segs.forEach((seg, idx) => {
        seg.classList.toggle("lit", idx < litCount);
      });
    }
  }

  clearAllVUMeters() {
    document.querySelectorAll(".vu-seg").forEach((seg) => {
      seg.classList.remove("lit");
    });
  }

  startTelemetryLoop() {
    // Light jitter on CPU meter (nod to real-time PREEMPT_RT / JNAM)
    setInterval(() => {
      const base = this.audio.isPlaying ? 14 : 7;
      const jitter = Math.floor(Math.random() * 5);
      const val = base + jitter;
      if (this.dom.cpuVal) this.dom.cpuVal.textContent = `${val}%`;
      if (this.dom.cpuFill) this.dom.cpuFill.style.width = `${val * 2.2}%`;
    }, 1200);
  }
}

// Instantiate on DOM load
window.addEventListener("DOMContentLoaded", () => {
  window.__ABLETON_APP__ = new AbletonApp();
});
