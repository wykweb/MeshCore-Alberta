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
- **[Mesh Channels](https://albertamesh.ca/calgary/mesh-channels/)**: the
  Meshtastic channels used in Calgary (YYC) with the key for each, including the
  main Custom channel, and the recommended MeshCore channels by topic (community,
  weather, emergency, radio, testing and more).
- **[YYC Mesh Bots](https://albertamesh.ca/calgary/yyc-mesh-bots/)**: the
  Meshtastic and MeshCore bots serving the Calgary mesh, the channels they run
  on, and the commands they respond to, including the AI bots.
- **[Aspen Bot & Room](https://albertamesh.ca/calgary/aspen-bot/)**: every Aspen Bot
  command with examples, plus notes, reminders, the notice board and Aspen Room.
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
- [📡 Monitor LIVE the YYC Meshtastic Network on Telegram](https://t.me/+2YpADURQ7Pc3MWNh)
- [💬 Monitor the YYC MeshCore Network LIVE on Discord](https://discord.gg/CznDhsRWnJ)
- [✈️ Mesh Calgary on Telegram](https://t.me/meshtcalgary)
- [🌐 YYC Meshtastic Custom Network - YYCMesh](https://yycmesh.com/about)

## How the site is built

The site is built with [MkDocs](https://www.mkdocs.org/) and
[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/), and is
hosted on GitHub Pages at the custom domain albertamesh.ca.

| Path | What it holds |
|---|---|
| `docs/` | The website pages, written in Markdown |
| `docs/stylesheets/extra.css` | Custom styles (for example the neon green homepage button) |
| `mkdocs.yml` | Site settings and the navigation menu |
| `start.sh` | Opens the project, pulls the latest changes and launches VS Code |
| `publish.sh` | Builds, commits, pushes and deploys the site in one step |
| `CHANGELOG.md` | A record of changes, including the full YYC Mesh Links list |

## Credits

This site is adapted from the [MeshCore Canada](https://meshcore.ca/)
documentation project and is shared under the MIT License (see `LICENSE`).
