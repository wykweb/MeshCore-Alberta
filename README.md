# Alberta MeshCore

**Website: [AlbertaMesh.ca](https://albertamesh.ca/) & [MeshcoreAlberta.ca](https://meshcorealberta.ca/)**

Alberta MeshCore is a community-supported project helping people across Calgary
and Alberta build resilient, long-range, off-grid text communication networks
using affordable LoRa radio hardware and MeshCore firmware.

This repository holds the source of the albertamesh.ca website.

## What's on the site

- **[Mesh Links, Dashboards and Mesh Monitors](https://albertamesh.ca/calgary/yyc-mesh-links/)**:
  maps, live activity, chat viewers and monitoring tools for the Calgary (YYC)
  MeshCore and Meshtastic networks, plus Canadaverse resources.
- **Regional networks**: overview and configuration pages for
  [Calgary](https://albertamesh.ca/calgary/), [Airdrie](https://albertamesh.ca/airdrie/),
  [Edmonton](https://albertamesh.ca/edmonton/), [Red Deer](https://albertamesh.ca/red-deer/)
  and [Lethbridge](https://albertamesh.ca/lethbridge/), including recommended
  RX channels.
- **Getting started**: what MeshCore is, the hardware you need, and how to set
  up your first companion node.
- **Hardware and firmware guides**: antennas, companion and repeater nodes,
  solar repeater builds, and flashing and updating firmware.
- **Analyzer and MQTT**: setting up observers and checking that they report.
- **Mesh Directory**: MeshCore communities across Canadian provinces and territories.

## Join the community

- [Calgary MeshCore Discord](https://discord.com/invite/CznDhsRWnJ)
- [MeshCore Canada](https://meshcore.ca/)
- [Canadaverse](https://canadaverse.org/)

## How the site is built

The site is built with [MkDocs](https://www.mkdocs.org/) and
[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/), and is
hosted on GitHub Pages at the custom domain albertamesh.ca.

| Path | What it holds |
|---|---|
| `docs/` | The website pages, written in Markdown |
| `docs/stylesheets/extra.css` | Custom styles (for example the neon green homepage button) |
| `docs/CNAME` | The custom domain, `albertamesh.ca`. Do not remove it. |
| `mkdocs.yml` | Site settings and the navigation menu |
| `start.sh` | Opens the project, pulls the latest changes and launches VS Code |
| `publish.sh` | Builds, commits, pushes and deploys the site in one step |
| `CHANGELOG.md` | A record of changes, including the full YYC Mesh Links list |

## Updating the site

On the maintainer's Mac:

```zsh
cd ~/GitHub/MeshCore-Alberta
./start.sh                                   # activate environment, pull, open VS Code
mkdocs serve                                 # preview at http://127.0.0.1:8000 (Control + C to stop)
./publish.sh "Describe what you changed"     # build check, commit, push, deploy
```

`publish.sh` stops without publishing anything if the site fails to build.
After a change to `docs/stylesheets/extra.css`, raise the version number in
`mkdocs.yml` (`stylesheets/extra.css?v=2` to `?v=3`) so browsers load the new styles.

## Credits

This site is adapted from the [MeshCore Canada](https://meshcore.ca/)
documentation project and is shared under the MIT License (see `LICENSE`).
