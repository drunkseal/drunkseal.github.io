/**
 * ============================================================================
 * drunkseal.github.io — Personal Website Data
 * ============================================================================
 * Edit this file to update your projects, bio, education, and hobbies.
 * Everything renders dynamically into the page.
 */

export const PROFILE = {
  name: "Ilia",
  handle: "drunkseal",
  title: "HPC / Infra / Bare-Metal Engineer",
  tagline: "Building GPU-accelerated spectral CFD solvers, real-time Linux kernel modules, bare-metal ARM firmware, and low-latency audio systems.",
  location: "Iran",
  github: "https://github.com/drunkseal",
  website: "https://lebruit.ir",
  twitter: "https://x.com/drunkseal",
  email: "iliaalizadee@gmail.com", // update or clear as needed
  about: [
    "I am a systems and scientific computing engineer focused on high-performance computing, Linux kernel internals, and bare-metal embedded development.",
    "My work spans developing GPU spectral-element fluid dynamics solvers with CUDA runtime JIT, writing out-of-tree Linux kernel drivers for hardware telemetry, tuning SBCs for sub-3ms real-time audio with PREEMPT_RT and JACK2, and building minimal bare-metal ARM firmware skeletons without dynamic memory allocations.",
    "I enjoy bridging the gap between mathematical models, hardware silicon, and clean, unbloated systems software."
  ]
};

export const SKILL_CATEGORIES = [
  {
    category: "Languages",
    color: "#ff5500", // Ableton Orange
    skills: ["C", "C++", "Rust", "CUDA", "Verilog", "Python", "Java", "Assembly (ARM/Cortex-M)", "Shell / Bash"]
  },
  {
    category: "Kernel & Bare-Metal",
    color: "#0088cc", // Ableton Blue
    skills: ["Linux Kernel Modules", "PREEMPT_RT", "hwmon / sysfs ABI", "Embedded Controller (EC)", "ARM Cortex-M4", "CMSIS", "Meson Cross-Compiling", "Alpine Linux Rootfs"]
  },
  {
    category: "HPC & Scientific Computing",
    color: "#22aa55", // Ableton Green
    skills: ["Flux Reconstruction (FR P=3)", "CUDA NVRTC Runtime JIT", "Compressible Navier-Stokes", "Spectral Elements", "HDF5", "XDMF", "Turbulence Simulation"]
  },
  {
    category: "Real-Time Audio & DSP",
    color: "#8844cc", // Ableton Purple
    skills: ["JACK2 Audio", "LV2 Plugins", "Neural Amp Modeler (NAM)", "I2S / FPGA Audio DSP", "YIN Pitch Detection", "Zero-Latency IR Convolution", "Web Audio API", "Real-Time SSE"]
  },
  {
    category: "Embedded & Tooling",
    color: "#e68a00", // Ableton Amber
    skills: ["Slint GUI (DRM/KMS & Wayland)", "Qt6 / QML", "libevdev / uinput", "Allwinner sun50i / H616", "RK3326 Handhelds", "Git", "GitHub Actions"]
  }
];

export const PROJECTS = [
  {
    id: "opendynamo",
    title: "OpenDynamo",
    subtitle: "GPU spectral-element LES solver based on CUDA",
    category: "hpc",
    categoryLabel: "HPC & CFD",
    color: "#0088cc",
    language: "Rust + CUDA",
    githubUrl: "https://github.com/drunkseal/opendynamo",
    liveUrl: null,
    summary:
      "A GPU spectral-element (Flux Reconstruction, P=3) solver for 3D compressible Navier-Stokes in a box. Written in Rust with CUDA kernels compiled at runtime via NVRTC — requiring no nvcc build step and no prebuilt fatbins.",
    highlights: [
      "Flux Reconstruction collocation on hexes, P=3 (64 solution points/element) on Cartesian meshes.",
      "Exact bit-for-bit trajectory continuity: restart mid-trajectory and continue identically.",
      "Zero-overhead runtime JIT compilation directly targeting host GPU architecture.",
      "A/B benchmarked and validated on GTX 1650 Ti with interactive visual throughput."
    ],
    tags: ["Rust", "CUDA", "NVRTC", "CFD", "HPC", "Navier-Stokes"]
  },
  {
    id: "dragon-ec",
    title: "DragonEC",
    subtitle: "Linux kernel module for MSI Embedded Controller management",
    category: "kernel",
    categoryLabel: "Kernel & Systems",
    color: "#ff5500",
    language: "C (Linux Kernel)",
    githubUrl: "https://github.com/drunkseal/dragon-ec",
    liveUrl: null,
    summary:
      "An out-of-tree Linux kernel driver providing userspace hardware telemetry and fan control for the embedded controller (EC) on MSI Dragon laptops through sysfs and standard Linux hwmon interfaces.",
    highlights: [
      "Configurable 6-point fan speed curves for both CPU and GPU cooling fans.",
      "Real-time fan speed (RPM/percentage) and temperature monitoring via Linux hwmon.",
      "Switchable performance modes (low, medium, high, turbo, auto) and Cooler Boost trigger.",
      "Hardware battery charge threshold limits (50% to 100% in 10% steps) and keyboard backlight control."
    ],
    tags: ["C", "Linux Kernel", "hwmon", "sysfs", "Bare-Metal", "MSI"]
  },
  {
    id: "jnam",
    title: "JNAM",
    subtitle: "JACK Neural Amp Modeler & real-time embedded DSP",
    category: "audio",
    categoryLabel: "Audio & DSP",
    color: "#22aa55",
    language: "Python + C",
    githubUrl: "https://github.com/drunkseal/jnam",
    liveUrl: null,
    summary:
      "Turns any Linux single-board computer (Orange Pi, Raspberry Pi, Radxa) or PC into a dedicated real-time guitar amplifier and impulse-response cabinet processor using JACK2, LV2, and zero-latency convolution.",
    highlights: [
      "Sub-3ms real-time round-trip latency tuned for 128 samples at 48kHz on PREEMPT_RT kernels.",
      "Embedded high-precision chromatic tuner using the YIN pitch-detection algorithm.",
      "Server-Sent Events (SSE) web interface for real-time tuner meter streaming and mobile control.",
      "Silent tuning feature: mutes master audio and pauses NAM processing during instrument tuning."
    ],
    tags: ["Audio", "JACK2", "LV2", "PREEMPT_RT", "YIN Algorithm", "DSP"]
  },
  {
    id: "skream",
    title: "Skream",
    subtitle: "Synthesizable Verilog Neural Amp Modeler (NAM A2) for FPGAs",
    category: "audio",
    categoryLabel: "Audio & DSP",
    color: "#22aa55",
    language: "Verilog + Python",
    githubUrl: "https://github.com/drunkseal/skream",
    liveUrl: null,
    summary:
      "An open-source, synthesizable Verilog implementation of Neural Amp Modeler Architecture 2 (A2) for ultra-low latency real-time digital guitar amplifier and distortion emulation on FPGAs and ASICs over I2S.",
    highlights: [
      "Full Q1.15 signed fixed-point pipeline with 32-bit internal MAC accumulators and saturation protection.",
      "6 cascaded dilated causal convolution layers (dilations 1 to 32) with dual-port BRAM delay buffers and PReLU activations.",
      "Standard Philips I2S receiver and transmitter interfaces for direct ADC/DAC codec integration.",
      "Includes a self-checking Icarus Verilog testbench and Python script to quantize .nam models to Q1.15 hex."
    ],
    tags: ["Verilog", "FPGA", "NAM", "I2S", "Q1.15 Fixed-Point", "DSP"]
  },
  {
    id: "arkana",
    title: "Arkana",
    subtitle: "Minimal DRM/KMS and Wayland launcher for handheld consoles",
    category: "systems",
    categoryLabel: "Embedded & Tools",
    color: "#8844cc",
    language: "Rust",
    githubUrl: "https://github.com/drunkseal/arkana",
    liveUrl: null,
    summary:
      "A keyboard- and gamepad-driven launcher for handheld Linux gaming devices (such as R36S). Features dual Slint backends: runs directly on bare DRM/KMS without an X server or compositor, and also runs natively under Wayland.",
    highlights: [
      "Direct DRM/KMS display ownership: hands the screen directly to launched games and restores it on exit.",
      "Lightweight cover-art carousel interface built with Slint in pure Rust.",
      "Targeted at low-power 640x480 handheld architectures with minimal memory footprint."
    ],
    tags: ["Rust", "Slint", "DRM/KMS", "Wayland", "Embedded Linux", "R36S"]
  },
  {
    id: "zero-rt",
    title: "ZeroRT",
    subtitle: "OrangePi Zero 2 mainline 6.12 kernel & PREEMPT_RT patchset",
    category: "kernel",
    categoryLabel: "Kernel & Systems",
    color: "#ff5500",
    language: "C / BitBake",
    githubUrl: "https://github.com/drunkseal/zero-rt",
    liveUrl: null,
    summary:
      "Mainline kernel patchset bringing Orange Pi Zero 2 (Allwinner sun50i / H616) up to modern Linux 6.12.x kernels with PREEMPT_RT real-time scheduling, replacing deprecated proprietary vendor BSP blobs.",
    highlights: [
      "Forward-ports GPU, WiFi, Bluetooth, HDMI, and CPU subsystem patches for modern musl and glibc.",
      "Re-engineered on-board WiFi+BT driver extracts to work reliably with preemptive real-time kernels."
    ],
    tags: ["Kernel", "PREEMPT_RT", "Allwinner", "H616", "SBC", "Embedded"]
  },
  {
    id: "m4sched",
    title: "M4Sched",
    subtitle: "Zero-heap bare-metal firmware skeleton for STM32F407VG",
    category: "kernel",
    categoryLabel: "Kernel & Systems",
    color: "#ff5500",
    language: "C / Meson",
    githubUrl: "https://github.com/drunkseal/m4sched",
    liveUrl: null,
    summary:
      "A lightweight, zero-heap bare-metal firmware skeleton and static scheduler for the STM32F407VG (ARM Cortex-M4F), cleanly configured with Meson and the arm-none-eabi-gcc cross toolchain.",
    highlights: [
      "Self-contained CMSIS device headers, startup code, linker scripts, and newlib stubs without external dependencies.",
      "1 MiB Flash and 128 KiB SRAM layout with link-time stack reservation checks and zero dynamic heap."
    ],
    tags: ["C", "STM32", "Cortex-M4", "Bare-Metal", "Meson", "CMSIS"]
  },
  {
    id: "dana",
    title: "DANA Aerodynamics Lab",
    subtitle: "Subsonic Wind Tunnel & CFD laboratory portal",
    category: "hpc",
    categoryLabel: "HPC & CFD",
    color: "#0088cc",
    language: "HTML / JS",
    githubUrl: "https://github.com/drunkseal/dana",
    liveUrl: "https://drunkseal.github.io/dana/",
    summary:
      "Web portal for the DANA Aerodynamics Laboratory at Amirkabir University of Technology (Tehran Polytechnic), documenting the 60 m/s subsonic wind tunnel facilities and showcasing OpenDynamo simulations.",
    highlights: [
      "Details the 2x1x1 m test section, instrumentation systems, and high-order CFD solver integration.",
      "Automated deployment pipeline using GitHub Pages and GitHub Actions."
    ],
    tags: ["Aerodynamics", "Wind Tunnel", "CFD", "Amirkabir University", "Web"]
  },
  {
    id: "paintstream",
    title: "PaintStream",
    subtitle: "Wireless tablet drawing input driver for Linux",
    category: "systems",
    categoryLabel: "Embedded & Tools",
    color: "#8844cc",
    language: "C++ / Qt6",
    githubUrl: "https://github.com/drunkseal/paintstream",
    liveUrl: null,
    summary:
      "Turns any tablet into a wireless or wired pressure-sensitive drawing tablet for Linux desktops. Captures stylus tilt, pressure, eraser, buttons, and touch, then injects them into the Linux kernel via uinput.",
    highlights: [
      "Cross-platform Qt6/QML client sending low-latency UDP event packets.",
      "Lightweight Linux server daemon exposing Virtual Network Pen and Touch devices via libevdev."
    ],
    tags: ["C++", "Qt6", "uinput", "libevdev", "UDP", "Linux Desktop"]
  },
  {
    id: "quaternion",
    title: "Quaternion",
    subtitle: "Fast LAN barcode FTP file transfer utility",
    category: "systems",
    categoryLabel: "Embedded & Tools",
    color: "#8844cc",
    language: "Java",
    githubUrl: "https://github.com/drunkseal/quaternion",
    liveUrl: null,
    summary:
      "A cross-platform graphical utility for rapid local-network file sharing between phones and PCs using an FTP backbone and instant barcode QR pairing with zero cloud dependency.",
    highlights: [
      "Direct device-to-device transfer on local WiFi networks.",
      "Multi-platform support across Linux, BSD, macOS, Windows, and Android."
    ],
    tags: ["Java", "FTP", "Networking", "LAN", "Cross-Platform"]
  },
  {
    id: "bruit",
    title: "Bruit",
    subtitle: "Online radio station streaming platform (lebruit.ir)",
    category: "audio",
    categoryLabel: "Audio & DSP",
    color: "#22aa55",
    language: "Web Audio",
    githubUrl: "https://github.com/drunkseal/Bruit",
    liveUrl: "https://lebruit.ir",
    summary:
      "An independent online radio broadcast player and platform powering lebruit.ir, designed with a distraction-free audio streaming experience.",
    highlights: [
      "Continuous live audio stream streaming.",
      "Minimal, lightweight web interface hosted at lebruit.ir."
    ],
    tags: ["Audio Streaming", "lebruit.ir", "Radio", "Web"]
  }
];

export const EDUCATION = [
  {
    degree: "Aerospace & Systems Engineering",
    institution: "Amirkabir University of Technology (Tehran Polytechnic)",
    period: "Undergraduate / Graduate Studies",
    location: "Tehran, Iran",
    focus: "Computational Fluid Dynamics, High-Order Numerical Methods, Aerodynamics & Embedded Control",
    details: [
      "Affiliated with the DANA Aerodynamics Laboratory (Subsonic Wind Tunnel & CFD) under Prof. Masoud Mani.",
      "Research and development in high-order numerical discretization (Flux Reconstruction / Spectral Element methods).",
      "Coursework in Fluid Mechanics, Compressible Aerodynamics, Modern Control Theory, Thermodynamics, and Numerical Analysis."
    ]
  }
];

export const HOBBIES = [
  {
    title: "Electric Guitar & Audio Production",
    icon: "🎸",
    category: "Music & DSP",
    description: "Playing electric guitar (metal, rock, ambient) and researching neural amp modeling, IR cabinet convolution, and analog modeling algorithms."
  },
  {
    title: "Independent Web Radio (Bruit)",
    icon: "📻",
    category: "Audio & Web",
    description: "Running and curating lebruit.ir, an online radio station dedicated to independent audio streams and experimental soundscapes."
  },
  {
    title: "Handheld Gaming & Linux Tinkering",
    icon: "🎮",
    category: "Embedded Hardware",
    description: "Porting custom minimal Linux systems (Arkine/Alpine) and Slint launchers (Arkana) to retro ARM handhelds like the R36S."
  },
  {
    title: "3D Printing & Embedded Hardware",
    icon: "🖨️",
    category: "Hardware",
    description: "Configuring Marlin firmware, tuning 3D printer kinematics, and building custom single-board computer enclosures and sensor rigs."
  }
];
