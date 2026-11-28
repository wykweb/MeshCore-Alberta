# Changelog

Changes to the Alberta MeshCore website (https://albertamesh.ca).
Newest changes are listed first.

## 2026-11-28

### Homepage
- Added a neon green **Mesh Links Dashboards and Mesh Monitors** button directly
  under the page title, linking to the YYC Mesh Links page.
- Added the `.md-button--neon` style to `docs/stylesheets/extra.css`.
- Added a version tag to the stylesheet link in `mkdocs.yml`
  (`stylesheets/extra.css?v=2`) so browsers load updated styles right away.
  Increase the number whenever `extra.css` changes.

### YYC Mesh Links page (`docs/calgary/yyc-mesh-links.md`)
- New section **Mesh & Various Custom Dashboards** at the top of the page:
  MeshMonitoring.com, MeshDash, Canadian NEWS Dashboard and
  MeshMonitor - Monitoring the Mesh.
- **YYC MeshCore**: added YYC Meshtastic & YYC MeshCore MeshMonitor.
- **YYC Meshtastic**: added MeshSense Global Map and YYC MeshMonitor.
- **Canadaverse**: added Canadaverse Meshtastic & MeshCore MeshMonitor.

## 2026-11-27

### New page: YYC Mesh Links
- Created `docs/calgary/yyc-mesh-links.md` and added it to the menu under
  **Calgary** (after Overview and Configuration).
- Page sections:
  - **YYC MeshCore**: the 17 Calgary MeshCore links from the Calgary Overview page.
  - **YYC Meshtastic**: YYCmesh.com, MeshView (MeshMonitoring.com USA,
    Canadaverse Canada, Calgary observer Zapp Mobile, YYC observer WYK0 bot)
    and MeshView World.
  - **Canadaverse**: Canadaverse Meshtastic, Canadaverse MeshCore and
    MeshCore Canada with the YYC live map.
- Every link on the page opens in a new browser tab.

### Calgary page
- Added the `#flames` channel under RX Channels > Information.

### Publishing and deployment
- Added `publish.sh`: checks the site builds, commits, pushes to GitHub and
  runs `mkdocs gh-deploy` in one step.
  Usage: `./publish.sh "Describe what you changed"`
- Fixed the custom domain in `.github/workflows/deploy.yml`
  (was `meshcore.ca`, now `albertamesh.ca`).

## How to update the site

1. Run `./start.sh` to activate the Python environment, pull the latest
   changes and open the project in VS Code.
2. Edit pages in `docs/`. Menu changes go in `mkdocs.yml`.
3. Preview with `mkdocs serve` at http://127.0.0.1:8000 (Control + C to stop).
4. Publish with `./publish.sh "Describe what you changed"`.
