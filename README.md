# drunkseal.github.io

Personal website and project showcase for **Ilia (`@drunkseal`)**, styled after **Ableton Live** (Dark Theme).

## Structure

- `index.html` — Ableton Live DAW workspace shell (Transport bar, Browser, Session/Arrangement view, Mixer, Device Rack).
- `css/ableton.css` — Ableton Live design system, clip colors, faders, rotary knobs, and responsive layout.
- `js/data.js` — **Single source of truth** for projects, bio, education, hobbies, and links.
- `js/audio.js` — Optional Web Audio API groove/synth engine triggered only when you click **Play** in the transport bar.
- `js/app.js` — UI rendering, Session/Arrangement switching, EQ Eight interactive spectrum, oscilloscope, and Info View.

## Adding Personal Info (Education, Hobbies, Bio)

Open `js/data.js` and edit the `PROFILE_INFO` and `PERSONAL_CLIPS` objects:

1. **`PROFILE_INFO`**: Update `name`, `tagline`, `location`, `email`, and social links.
2. **`PERSONAL_CLIPS` -> `education`**: Replace the placeholder items in `highlights` and `specs` with your university, degree, timeline, and research focus.
3. **`PERSONAL_CLIPS` -> `hobbies`**: Add your hobbies (e.g., guitar, audio synthesis, embedded tinkering, etc.).
4. **`PROJECTS`**: Add, reorder, or edit project clips anytime.

No build step is needed — plain static ES modules deploy directly to GitHub Pages.

## Local Preview

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying to GitHub Pages

1. Create an empty repository named `drunkseal.github.io` under `github.com/drunkseal`.
2. Push this repository:
   ```sh
   git push -u origin main
   ```
3. In GitHub **Settings -> Pages**, choose **GitHub Actions** (using `.github/workflows/deploy.yml`) or **Deploy from branch `main`**.
