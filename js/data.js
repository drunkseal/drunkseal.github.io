/**
 * ============================================================================
 * drunkseal.github.io — Portfolio & Personal Set Data
 * ============================================================================
 * Edit this file to add or update your projects, bio, education, and hobbies.
 * No build step is required; changes apply immediately on reload.
 */

export const PROFILE_INFO = {
  handle: "drunkseal",
  name: "Ilia",
  tagline: "HPC / Infra / Bare-Metal",
  githubUrl: "https://github.com/drunkseal",
  websiteUrl: "https://lebruit.ir",
  twitterUrl: "https://x.com/drunkseal",
  // Optional: fill in email or location when ready
  email: "",
  location: ""
};

/**
 * Tracks represent the vertical columns in Ableton's Session View
 * and horizontal lanes in Arrangement View.
 */
export const TRACKS = [
  {
    id: "hpc",
    index: "01",
    name: "HPC & CFD",
    color: "#4dc3ff",
    description: "GPU spectral solvers, CUDA NVRTC pipelines, and aerospace aerodynamics portals."
  },
  {
    id: "kernel",
    index: "02",
    name: "KERNEL & RT",
    color: "#ff764d",
    description: "Linux kernel modules, mainline SBC patchsets, bare-metal STM32 firmware, and Alpine images."
  },
  {
    id: "audio",
    index: "03",
    name: "AUDIO & DSP",
    color: "#4cd964",
    description: "Sub-3ms JACK2 neural amp modeling, real-time YIN pitch detection, and online radio."
  },
  {
    id: "systems",
    index: "04",
    name: "APPS & EMBEDDED",
    color: "#b27cff",
    description: "DRM/KMS handheld launchers, wireless uinput tablet streaming, LAN file transfer, and 3D printer firmware."
  },
  {
    id: "profile",
    index: "05",
    name: "PROFILE / BIO",
    color: "#f2cf43",
    description: "Personal overview, Education (editable slot), Hobbies (editable slot), and external links."
  }
];

export const SCENES = [
  { id: 0, name: "1  Flagship" },
  { id: 1, name: "2  Core Systems" },
  { id: 2, name: "3  Firmware & Net" },
  { id: 3, name: "4  Experiments & Info" }
];

/**
 * Clips populate the Session View grid (trackId + sceneRow 0..3)
 * and Arrangement View timeline.
 */
export const CLIPS = [
  // ================= TRACK 01: HPC & CFD =================
  {
    id: "opendynamo",
    trackId: "hpc",
    sceneRow: 0,
    title: "OpenDynamo",
    subtitle: "GPU-accelerated LES / Flux Reconstruction solver",
    lang: "Rust + CUDA",
    year: "2026",
    color: "#4dc3ff",
    url: "https://github.com/drunkseal/opendynamo",
    tags: ["Rust", "CUDA", "NVRTC", "CFD", "HPC"],
    eqBands: ["hpc", "systems"],
    summary:
      "GPU spectral-element (Flux Reconstruction, P=3) solver for 3D compressible Navier-Stokes written in Rust with CUDA kernels compiled at runtime via NVRTC — no nvcc build step or prebuilt fatbins.",
    highlights: [
      "P=3 Flux Reconstruction collocation on Cartesian hexahedral meshes (64 solution points/element)",
      "Bit-for-bit trajectory checkpoint & restart continuity verified across raw state bytes",
      "A/B benchmarked and validated on GTX 1650 Ti with interactive visual throughput"
    ],
    specs: ["Flux Reconstruction P=3", "NVRTC Runtime JIT", "HDF5 / XDMF", "Bit-exact Restart"]
  },
  {
    id: "dana",
    trackId: "hpc",
    sceneRow: 1,
    title: "DANA Lab Portal",
    subtitle: "Aerodynamics Lab & Subsonic Wind Tunnel",
    lang: "HTML / JS",
    year: "2026",
    color: "#3aa6dd",
    url: "https://github.com/drunkseal/dana",
    liveUrl: "https://drunkseal.github.io/dana/",
    tags: ["Aerodynamics", "CFD", "Web", "GitHub Pages"],
    eqBands: ["hpc", "web"],
    summary:
      "Web portal for DANA Aerodynamics Laboratory (Subsonic Wind Tunnel & CFD, Department of Aerospace Engineering, Amirkabir University of Technology), showcasing wind tunnel facilities and OpenDynamo.",
    highlights: [
      "Documents the 60 m/s, 2x1x1 m subsonic wind tunnel test section and instrumentation",
      "Dedicated OpenDynamo solver showcase and GitHub Actions static deployment"
    ],
    specs: ["60 m/s Wind Tunnel", "2x1x1 m Test Section", "Static Pages", "GH Actions"]
  },

  // ================= TRACK 02: KERNEL & RT =================
  {
    id: "dragon-ec",
    trackId: "kernel",
    sceneRow: 0,
    title: "DragonEC",
    subtitle: "Linux kernel module for MSI Embedded Controller",
    lang: "C / Kernel",
    year: "2026",
    color: "#ff764d",
    url: "https://github.com/drunkseal/dragon-ec",
    tags: ["C", "Linux Kernel", "hwmon", "sysfs", "Bare-Metal"],
    eqBands: ["kernel", "systems"],
    summary:
      "Out-of-tree Linux kernel module exposing userspace control and telemetry over the embedded controller (EC) on MSI Dragon series laptops via sysfs and the standard hwmon subsystem.",
    highlights: [
      "6-point programmable fan speed curves for CPU and GPU fans + Cooler Boost toggle",
      "CPU/GPU temperature & RPM readout via Linux hwmon",
      "Performance profiles (low/medium/high/turbo/auto) and battery charge limit (50–100%)"
    ],
    specs: ["Linux hwmon", "sysfs ABI", "EC Register Map", "MSI E17F4IMS.108"]
  },
  {
    id: "zero-rt",
    trackId: "kernel",
    sceneRow: 1,
    title: "ZeroRT",
    subtitle: "OrangePi Zero 2 mainline 6.12 + PREEMPT_RT patches",
    lang: "BitBake / C",
    year: "2026",
    color: "#e6643e",
    url: "https://github.com/drunkseal/zero-rt",
    tags: ["Linux Kernel", "PREEMPT_RT", "Allwinner", "Embedded"],
    eqBands: ["kernel", "embedded"],
    summary:
      "Kernel patchset bringing Orange Pi Zero 2 (Allwinner sun50i) hardware support up to mainline Linux 6.12.x with PREEMPT_RT real-time scheduling and modern musl/glibc compatibility.",
    highlights: [
      "Replaces legacy pre-5.x vendor BSPs with mainline CPU subsystem, HDMI, and crypto support",
      "Extracts and forward-ports combo WiFi+BT drivers for modern kernels & PREEMPT_RT"
    ],
    specs: ["Mainline 6.12.x", "PREEMPT_RT", "Allwinner H616/sun50i", "WiFi+BT Port"]
  },
  {
    id: "m4sched",
    trackId: "kernel",
    sceneRow: 2,
    title: "M4Sched",
    subtitle: "Zero-heap bare-metal firmware for STM32F407VG",
    lang: "C / Meson",
    year: "2026",
    color: "#cc5633",
    url: "https://github.com/drunkseal/m4sched",
    tags: ["C", "STM32", "Bare-Metal", "RTOS", "Meson"],
    eqBands: ["kernel", "embedded"],
    summary:
      "Bare-metal firmware and static scheduler skeleton for the STM32F407VG (ARM Cortex-M4F), built cleanly with Meson and arm-none-eabi-gcc with zero dynamic heap allocation.",
    highlights: [
      "1 MiB Flash / 128 KiB SRAM memory map with link-time stack reservation checking",
      "Self-contained CMSIS startup, vector table, and newlib stubs with zero external deps"
    ],
    specs: ["Cortex-M4F", "Zero Heap", "Meson Cross-Build", "arm-none-eabi-gcc"]
  },
  {
    id: "arkine",
    trackId: "kernel",
    sceneRow: 3,
    title: "Arkine",
    subtitle: "Alpine Linux distro for RK3326 handheld consoles",
    lang: "Linux / Alpine",
    year: "2026",
    color: "#b34b2c",
    url: "https://github.com/drunkseal/arkine",
    tags: ["Alpine", "RK3326", "Embedded", "Linux"],
    eqBands: ["kernel", "embedded"],
    summary:
      "Minimal Alpine Linux-based distribution tailored for RK3326 ARM64 handheld gaming devices, emphasizing fast boot, musl userspace, and lean bare-metal control.",
    highlights: [
      "Lightweight Alpine rootfs & OpenRC init pipeline built for handheld hardware",
      "Pairs naturally with bare DRM/KMS launchers such as Arkana"
    ],
    specs: ["Alpine Linux", "aarch64 / RK3326", "musl libc", "Minimal Rootfs"]
  },

  // ================= TRACK 03: AUDIO & DSP =================
  {
    id: "jnam",
    trackId: "audio",
    sceneRow: 0,
    title: "JNAM",
    subtitle: "Sub-3ms JACK Neural Amp Modeler & Web UI",
    lang: "Python + JACK",
    year: "2026",
    color: "#4cd964",
    url: "https://github.com/drunkseal/jnam",
    tags: ["Audio", "JACK2", "LV2", "DSP", "Python"],
    eqBands: ["audio", "embedded"],
    summary:
      "Turns any Linux SBC (Orange Pi, Raspberry Pi, Radxa) or PC into a dedicated real-time guitar amplifier and IR cabinet processor using JACK2, LV2, and zero-latency convolution.",
    highlights: [
      "Sub-3ms round-trip latency tuned for 128 samples @ 48 kHz on PREEMPT_RT kernels",
      "Built-in chromatic guitar tuner using YIN pitch detection streamed over SSE",
      "Silent tuning mode automatically mutes output and pauses NAM processing, controllable from phone/tablet"
    ],
    specs: ["<3ms @ 48kHz/128smp", "JACK2 + LV2", "YIN Pitch Detect", "SSE Web Controller"]
  },
  {
    id: "bruit",
    trackId: "audio",
    sceneRow: 1,
    title: "Bruit",
    subtitle: "Online radio station (lebruit.ir)",
    lang: "HTML / Audio",
    year: "2026",
    color: "#38b34d",
    url: "https://github.com/drunkseal/Bruit",
    liveUrl: "https://lebruit.ir",
    tags: ["Audio", "Radio", "Web"],
    eqBands: ["audio", "web"],
    summary:
      "Minimalist online radio station project linked to lebruit.ir, built for continuous independent audio streaming on the web.",
    highlights: [
      "Direct web listening interface for live radio broadcast",
      "Clean, distraction-free static deployment"
    ],
    specs: ["Live Stream", "lebruit.ir", "Web Audio"]
  },

  // ================= TRACK 04: APPS & EMBEDDED =================
  {
    id: "arkana",
    trackId: "systems",
    sceneRow: 0,
    title: "Arkana",
    subtitle: "Minimal DRM/KMS & Wayland handheld launcher",
    lang: "Rust + Slint",
    year: "2026",
    color: "#b27cff",
    url: "https://github.com/drunkseal/arkana",
    tags: ["Rust", "Slint", "DRM/KMS", "Wayland", "Handheld"],
    eqBands: ["systems", "embedded"],
    summary:
      "Keyboard- and gamepad-driven cover-art carousel launcher for handheld Linux consoles (R36S / 640x480), shipping dual Slint backends: bare DRM/KMS and Wayland.",
    highlights: [
      "Acts as the sole UI on bare DRM/KMS, handing display ownership cleanly to launched games",
      "Also runs natively under a Wayland compositor from the exact same binary",
      "3 GitHub stars — built in Rust with Cargo and Slint"
    ],
    specs: ["Rust + Slint", "Bare DRM/KMS", "Wayland Backend", "640x480 R36S"]
  },
  {
    id: "paintstream",
    trackId: "systems",
    sceneRow: 1,
    title: "PaintStream",
    subtitle: "Wireless tablet-to-Linux drawing pad over UDP",
    lang: "C++ / Qt6",
    year: "2026",
    color: "#9863e6",
    url: "https://github.com/drunkseal/paintstream",
    tags: ["C++", "Qt6", "UDP", "uinput", "Linux"],
    eqBands: ["systems", "kernel"],
    summary:
      "Turns any tablet into a wired or wireless drawing tablet for Linux desktops by streaming stylus pressure, tilt, buttons, and multi-touch over UDP into virtual uinput kernel devices.",
    highlights: [
      "Cross-platform Qt6/QML client capturing high-rate stylus & touch input",
      "Linux daemon injecting Virtual Network Pen & Touch devices via libevdev/uinput"
    ],
    specs: ["Qt6 / QML", "UDP Telemetry", "libevdev / uinput", "Krita / GIMP Ready"]
  },
  {
    id: "quaternion",
    trackId: "systems",
    sceneRow: 2,
    title: "Quaternion",
    subtitle: "Cross-platform LAN barcode FTP file transfer",
    lang: "Java",
    year: "2026",
    color: "#7f4dc7",
    url: "https://github.com/drunkseal/quaternion",
    tags: ["Java", "FTP", "LAN", "Desktop"],
    eqBands: ["systems"],
    summary:
      "Fast, cross-platform graphical file transfer utility for moving files between phone and PC over LAN via an FTP backbone and quick barcode pairing.",
    highlights: [
      "Scan-and-send workflow across Linux, Windows, macOS, BSD, and Android",
      "Zero cloud dependency — transfers stay directly on the local network"
    ],
    specs: ["Java GUI", "FTP Backbone", "Barcode Pairing", "Cross-Platform"]
  },
  {
    id: "3dpe-ector-marlin",
    trackId: "systems",
    sceneRow: 3,
    title: "3DPE Ector Marlin",
    subtitle: "Up-to-date Marlin firmware configuration",
    lang: "C / Firmware",
    year: "2026",
    color: "#673aa8",
    url: "https://github.com/drunkseal/3dpe-ector-marlin",
    tags: ["C", "Marlin", "3D Printing", "Embedded"],
    eqBands: ["embedded"],
    summary:
      "Maintained Marlin firmware configuration tuned for the 3DPE Ector 3D printer hardware.",
    highlights: [
      "Updated motion, thermal, and board configuration profiles",
      "Reproducible firmware build setup"
    ],
    specs: ["Marlin Firmware", "3DPE Ector", "Embedded C"]
  },

  // ================= TRACK 05: PROFILE / BIO / TEMPLATE SLOTS =================
  {
    id: "about-bio",
    trackId: "profile",
    sceneRow: 0,
    title: "About / @drunkseal",
    subtitle: "Ilia — HPC / Infra / Bare-Metal",
    lang: "PROFILE",
    year: "2020–2026",
    color: "#f2cf43",
    url: "https://github.com/drunkseal",
    liveUrl: "https://lebruit.ir",
    tags: ["HPC", "Bare-Metal", "Linux", "Audio"],
    eqBands: ["hpc", "kernel", "audio", "systems", "embedded", "web"],
    summary:
      "Systems and scientific computing engineer focused on bare-metal firmware, Linux kernel internals, GPU-accelerated fluid dynamics, and ultra-low-latency audio tooling.",
    highlights: [
      "GitHub: github.com/drunkseal (13 public repositories across Rust, CUDA, C/C++, Python, and Java)",
      "Active in computational fluid dynamics (OpenDynamo / DANA Lab) and embedded real-time Linux",
      "Creator of lebruit.ir (Bruit) and JNAM real-time guitar modeling pipeline"
    ],
    specs: ["HPC & CUDA", "Linux Kernel / RT", "Embedded ARM", "JACK2 Audio"]
  },
  {
    id: "education",
    trackId: "profile",
    sceneRow: 1,
    title: "Education [Editable]",
    subtitle: "Click to view slot — customize in js/data.js",
    lang: "TEMPLATE",
    year: "EDIT ME",
    color: "#f2cf43",
    isTemplate: true,
    tags: ["Education", "Personal"],
    eqBands: ["hpc"],
    summary:
      "Placeholder clip reserved for your academic background, degrees, coursework, and research labs. Update this clip in js/data.js whenever you are ready.",
    highlights: [
      "Degree / Field: [e.g., B.Sc. / M.Sc. Aerospace Engineering or Computer Engineering]",
      "Institution: [e.g., Amirkabir University of Technology — Tehran Polytechnic]",
      "Thesis / Research Focus: [e.g., High-order CFD solvers, GPU acceleration, control systems]"
    ],
    specs: ["Edit js/data.js", "Clip ID: education", "Timeline Ready"]
  },
  {
    id: "hobbies",
    trackId: "profile",
    sceneRow: 2,
    title: "Hobbies [Editable]",
    subtitle: "Click to view slot — customize in js/data.js",
    lang: "TEMPLATE",
    year: "EDIT ME",
    color: "#f2cf43",
    isTemplate: true,
    tags: ["Hobbies", "Music", "Hardware"],
    eqBands: ["audio", "embedded"],
    summary:
      "Placeholder clip reserved for your personal hobbies and side interests. Edit the list in js/data.js to personalize this track.",
    highlights: [
      "Guitar / Music Production & Audio DSP tinkering [edit or expand]",
      "Handheld consoles, custom Linux distros & 3D printing [edit or expand]",
      "Add photography, books, cycling, or anything else you want visitors to know"
    ],
    specs: ["Edit js/data.js", "Clip ID: hobbies", "Session Clip"]
  },
  {
    id: "contact-links",
    trackId: "profile",
    sceneRow: 3,
    title: "Links & Channels",
    subtitle: "GitHub • X/Twitter • lebruit.ir",
    lang: "LINKS",
    year: "ONLINE",
    color: "#d9b532",
    url: "https://github.com/drunkseal",
    liveUrl: "https://x.com/drunkseal",
    tags: ["GitHub", "Contact", "Radio"],
    eqBands: ["web", "audio"],
    summary:
      "Direct external endpoints for code repositories, online radio, and social updates. Add email or LinkedIn in PROFILE_INFO inside js/data.js.",
    highlights: [
      "GitHub: https://github.com/drunkseal",
      "Radio / Web: https://lebruit.ir",
      "X (Twitter): https://x.com/drunkseal"
    ],
    specs: ["github.com/drunkseal", "lebruit.ir", "@drunkseal"]
  }
];

/**
 * Interactive EQ Eight skill bands displayed in the bottom-middle Device Rack.
 */
export const EQ_BANDS = [
  { id: "hpc", label: "HPC/CUDA", freqHz: 80, gainDb: 5.5, color: "#4dc3ff" },
  { id: "kernel", label: "KERNEL", freqHz: 220, gainDb: 6.0, color: "#ff764d" },
  { id: "embedded", label: "EMBEDDED", freqHz: 620, gainDb: 4.5, color: "#f2cf43" },
  { id: "systems", label: "RUST/C++", freqHz: 1600, gainDb: 5.8, color: "#b27cff" },
  { id: "audio", label: "DSP/JACK", freqHz: 4200, gainDb: 5.0, color: "#4cd964" },
  { id: "web", label: "WEB", freqHz: 10500, gainDb: 2.8, color: "#ffaa2b" }
];
