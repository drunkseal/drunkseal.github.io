# drunkseal.github.io

Personal website and engineering portfolio for **Ilia (`@drunkseal`)**, styled with the clean, functional aesthetic of **Ableton Live (Light Theme)**.

## Overview

A clean, modern personal portfolio showcasing open-source projects across:
- **HPC & CFD:** GPU spectral-element (Flux Reconstruction P=3) compressible Navier-Stokes solvers (Rust + CUDA NVRTC runtime JIT).
- **Linux Kernel & RT:** MSI Embedded Controller management kernel module (hwmon/sysfs), Orange Pi Zero 2 mainline 6.12 + PREEMPT_RT patchset.
- **Bare-Metal & RTOS:** Zero-heap Cortex-M4F firmware (STM32F407VG) in C and Meson.
- **Audio & DSP:** Sub-3ms real-time neural amp modeling with SSE YIN chromatic tuner (JNAM), synthesizable Verilog NAM A2 for FPGAs (Skream), and independent web radio (`lebruit.ir`).
- **Embedded & Tools:** DRM/KMS & Wayland handheld launcher in Rust + Slint (Arkana), UDP wireless drawing tablet daemon (PaintStream).
- **Personal Sections:** Dedicated Education, Hobbies, Technical Stack, and Contact sections.

## Ableton Live Light Styling

- Warm light gray workspace surfaces (`#ebebeb`) with crisp 1px borders (`#d8d8d8`).
- Signature Ableton accent palette:
  - Orange: `#ff5500`
  - Blue: `#0088cc`
  - Green: `#1e9e4b`
  - Purple: `#8241c8`
  - Amber: `#d98200`
- Ableton 4-bar / 4-slice glyph and geometric typography (Inter + JetBrains Mono).

## Adding or Editing Personal Info (Education & Hobbies)

All data is centralized in a single file:

📁 **[`js/data.js`](./js/data.js)**

1. **Education:** Edit the `EDUCATION` array (degree, institution, dates, research focus, bullet points).
2. **Hobbies:** Edit the `HOBBIES` array (electric guitar, audio production, web radio, 3D printing, etc.).
3. **Bio & Links:** Edit the `PROFILE` object (name, tagline, location, bio paragraphs).
4. **Projects:** Edit or add objects in the `PROJECTS` array.

No build step, compilers, or bundlers needed — plain static ES modules ready for GitHub Pages.

## Local Preview

```sh
python3 -m http.server 8080
```
Open [http://localhost:8080](http://localhost:8080) in your browser.

## Deployment

Pushed to the `main` branch of `drunkseal/drunkseal.github.io`. Automatically deployed to [https://drunkseal.github.io/](https://drunkseal.github.io/) via GitHub Actions.
