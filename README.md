# BODVIYA — Bodyverse

**Your Body. Your Universe.**

A health awareness web app for India, redesigned with a dark futuristic visual identity and an interactive Three.js 3D home environment.

## Features
- Real 3D human anatomy (BodyParts3D meshes, adult male model): holographic skin, muscles, skeleton and organs as separate layers.
- Rotate, zoom, front/back/side views, reset; tap or pick brain, heart, lungs, liver, stomach, kidneys or intestines; isolate an organ; info panel.
- Food explorer, yoga, exercise, gym, medicine guide, research library, account, activity timer, BMI check and report locker.
- Regular navigation keeps working if 3D is unavailable.

## Run
Serve the folder over HTTP (for example `python -m http.server`) or use GitHub Pages; opening `index.html` directly from disk cannot load the 3D models. The 3D scene imports Three.js and GSAP from jsDelivr and the fonts from Google Fonts. The rest of the app remains a static site and can be hosted on GitHub Pages.

## Notes
- Health content is educational and not medical advice. It has not yet been reviewed by a medical professional.
- Login/activity history uses the existing Supabase project configuration in `js/app.js`.
- Without login, activity data remains in the browser.

## 3D model credit and licence
BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution-Share Alike 2.1 Japan. The GLB files in `models/` are simplified adaptations and stay under that licence; see `models/LICENSE.txt`. The MIT licence covers the code only.
