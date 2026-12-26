# Edmonton MeshCore

Edmonton is the second regional MeshCore community within the Alberta MeshCore network.

Serving Alberta's capital region, Edmonton continues to grow a strong community of operators, hobbyists, emergency communicators, makers, and technology enthusiasts working together to expand resilient off-grid communications throughout Central Alberta.

The regional identifier used throughout Alberta MeshCore documentation and monitoring is:

`YEG`

---

## Edmonton Community

The Edmonton Mesh community (YEG Mesh) is a free, volunteer-run MeshCore radio network across Edmonton. You pair a small radio with your phone and text others on the mesh, with no cell service, internet or licence needed. The community has a brand-new website with local guides, maps, live channels and events.

👉 **Official Edmonton Mesh Website: [yegmesh.ca](https://yegmesh.ca/){ target="_blank" rel="noopener" }**

| Start here | Find out more |
|---|---|
| [Getting started](https://yegmesh.ca/getting-started/){ target="_blank" rel="noopener" } | [FAQ](https://yegmesh.ca/faq/){ target="_blank" rel="noopener" } |
| [MeshCore defaults](https://yegmesh.ca/meshcore-defaults/){ target="_blank" rel="noopener" } | [Hardware](https://yegmesh.ca/hardware/){ target="_blank" rel="noopener" } |
| [Live channels](https://yegmesh.ca/live/){ target="_blank" rel="noopener" } | [Run a repeater](https://yegmesh.ca/repeaters/){ target="_blank" rel="noopener" } |
| [Channel list](https://yegmesh.ca/channels/){ target="_blank" rel="noopener" } | [Beacon etiquette](https://yegmesh.ca/beacon-etiquette/){ target="_blank" rel="noopener" } |
| [Bot commands](https://yegmesh.ca/commands/){ target="_blank" rel="noopener" } | [Regulatory](https://yegmesh.ca/regulatory/){ target="_blank" rel="noopener" } |
| [Coverage map](https://yegmesh.ca/map/){ target="_blank" rel="noopener" } | [Events](https://yegmesh.ca/events/){ target="_blank" rel="noopener" } and [News](https://yegmesh.ca/news/){ target="_blank" rel="noopener" } |
| [Resources](https://yegmesh.ca/resources/){ target="_blank" rel="noopener" } | [Code of conduct](https://yegmesh.ca/code-of-conduct/){ target="_blank" rel="noopener" } |

The Edmonton mesh community chats on Discord, and newcomers are welcome. Contact details are on [yegmesh.ca/about](https://yegmesh.ca/about/#contact){ target="_blank" rel="noopener" }.

!!! info "New Edmonton standard: 3-byte path hashes"
    Edmonton MeshCore now uses **3-byte path hashes**. Set the path hash size to 3-byte in the MeshCore app, and run repeaters on firmware **1.14 or newer** (older repeaters drop these packets). Full steps: [Edmonton Configuration](configuration.md#3-byte-path-hashes-new-edmonton-standard).

The Alberta MeshCore project complements the Edmonton community by providing province-wide documentation, interoperability, monitoring resources, dashboards and regional coordination.

---

## Edmonton MeshCore Map

[View Edmonton MeshCore Map](https://yeg.meshmapper.net/index.php?lat=53.51829&lon=-113.47144&zoom=10.87){ .md-button .md-button--primary }

## Edmonton Repeater ID Usage

Check repeater ID usage for the Edmonton regional network before configuring or deploying a repeater.

[View Edmonton Repeater ID Usage](https://yeg.meshmapper.net/?repeater_ids){ .md-button .md-button--primary }

## Edmonton Repeater List

Check the repeater list for the Edmonton regional network.

[View Edmonton Repeater List](https://yeg.meshmapper.net/?repeater_list){ .md-button .md-button--primary }

## Edmonton Observers List

Check the observers list for the Edmonton regional network.

[View Edmonton Observers List](https://yeg.meshmapper.net/?observers){ .md-button .md-button--primary }

## Edmonton Leaderboard List - YEG Stats

Check the leaderboard list for the Edmonton regional network.

[View Edmonton Leaderboard List](https://yeg.meshmapper.net/leaderboard.php){ .md-button .md-button--primary }

## Edmonton MeshCore Resources

- [Live channels (read-only)](https://yegmesh.ca/live/){ target="_blank" rel="noopener" }: public and hashtag channels as they're heard on the air
- [Coverage map](https://yegmesh.ca/map/){ target="_blank" rel="noopener" }: measured coverage, every known repeater and nodes on the air
- [YEG MeshBot commands](https://yegmesh.ca/commands/){ target="_blank" rel="noopener" }: the bot answers `!ping`, `!weather` and `!help` on `#test` or by direct message
- [Resources](https://yegmesh.ca/resources/){ target="_blank" rel="noopener" }: more tools and links from the Edmonton community

---

## Edmonton MeshCore Channels

Channels currently used in Edmonton, from [yegmesh.ca – Channel list](https://yegmesh.ca/channels/){ target="_blank" rel="noopener" }, which also shows how busy each one is.

| Channel | Type |
|---|---|
| `Public` | Built-in: most Edmonton chat happens here |
| `#test` | Hashtag: the YEG MeshBot answers commands here |
| `#yegwx` | Hashtag (weather) |
| `#yegastro` | Hashtag (astronomy) |
| `#wardriving` | Hashtag |
| `#meshcore` | Hashtag |
| `#Meshtail` | Hashtag |
| `#tnarc` | Hashtag |
| `#hohoho` | Hashtag |
| `#amrron` | Hashtag |
| `#oilers` | Hashtag |
| `#BST` | Hashtag |

**How to join:** Public is built into every MeshCore app. For a hashtag channel, add a channel in the app, choose the hashtag option and type the name exactly (names are case-sensitive), or scan its QR code on the [channel list](https://yegmesh.ca/channels/){ target="_blank" rel="noopener" }. To get a channel's description, send `!channels #name` to the bot.

### Alberta-wide channels

The Edmonton community can also use the public channels shared across Alberta, such as `#yeg`, `#edmonton`, `#albertamesh`, `#meshcorealberta`, `#weather`, `#emergency` and `#hamradio`.

---

## Building the Edmonton Network

The long-term vision is to expand observer stations, beacon nodes, dashboards and regional monitoring throughout the Edmonton metropolitan area while maintaining seamless interoperability with Calgary and the rest of Alberta.

Future documentation will include:

- Node recommendations
- Observer locations
- MQTT infrastructure
- Coverage maps
- Regional dashboards
- Local repeaters
- Installation guides
- Community projects

---

## Alberta MeshCore

Edmonton forms a key part of the Alberta MeshCore initiative, connecting communities across the province through shared infrastructure, open standards and collaborative development.

Together with Calgary and future regional deployments, Alberta MeshCore aims to build one of Canada's most comprehensive community-driven mesh communication networks.