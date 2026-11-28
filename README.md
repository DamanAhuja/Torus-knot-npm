# Torus Knot (npm)

A rainbow torus knot from three.js installed with npm. `package.json` lists `three` but has **no build script**.

- **On desktop:** `npm install`, then serve the folder with any bundler-aware dev server.

**Tests in Olive:** an **npm project with no build step**. The runner installs `three`, then bundles
`src/main.js` with esbuild: a relative import (`./scene.js`), a CSS import (`./style.css`, which becomes a
`<link>`), `three/addons` and top-level `await`. The green label shows the three.js version and `dpr 2`.
