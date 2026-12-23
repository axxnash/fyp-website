# MycoLab

On Windows, run `npm.cmd run dev` to preview at http://localhost:4173. Run `npm.cmd run build` after editing `src/`. No package installation is required. On macOS/Linux, use `npm` in place of `npm.cmd`.

- `src/projects.mjs`: the three members and project descriptions in a shared format.
- `src/template.html`: page content and structure.
- `src/styles.css`: responsive design.
- `src/theme.css`: forest-green theme, stronger contrast and UPM logo styling.
- `src/artwork.mjs`: detailed SVG project illustrations that remain sharp at any display density.
- `src/app.js`: responsive navigation and matching project section sizes.
- `scripts/build.mjs`: shared project layout and static page generation.
- `dist/`: completed static site and supplied assets.

The transparent UPM crest is included in `dist/assets/upm-crest.png` and appears directly on the green header background. The supplied group portrait and original project briefs are included in `dist/assets/`.

Deploy `dist/` to any static website host. Supervisor and university details are taken from the team’s supplied project materials.
