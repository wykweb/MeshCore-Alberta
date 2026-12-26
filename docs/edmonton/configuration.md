# Edmonton MeshCore Configuration

This page documents the current recommended MeshCore configuration for nodes joining the Edmonton (YEG) regional network.

The Edmonton community publishes its standards on its own website, **[yegmesh.ca](https://yegmesh.ca/){ target="_blank" rel="noopener" }**. If anything here differs from yegmesh.ca, follow yegmesh.ca: see [MeshCore Defaults](https://yegmesh.ca/meshcore-defaults/){ target="_blank" rel="noopener" } and [Run a repeater](https://yegmesh.ca/repeaters/){ target="_blank" rel="noopener" }.

---

## Region

| Item | Value |
|------|------|
| Community | Edmonton |
| Province | Alberta |
| Country | Canada |
| Regional Identifier | YEG |
| Community website | [yegmesh.ca](https://yegmesh.ca/){ target="_blank" rel="noopener" } |

---

## MeshCore Radio Defaults

Match these settings to join the Edmonton MeshCore network. In the MeshCore app, pick the **Canada** preset, then check that every value matches. If any value is different, you won't hear anyone.

| Setting | Value |
|---------|------|
| Frequency | **910.525 MHz** |
| Bandwidth | **62.5 kHz** |
| Spreading Factor | **SF7** |
| Coding Rate | **4/5** |
| Path Hash Size | **3-byte** (new Edmonton standard) |
| TX Power | **22 dBm** (typical stock radio) |

> **Note:** Edmonton doesn't set a TX power default. The band is licence-exempt in Canada up to 1 W (30 dBm) at the radio and 4 W (36 dBm) EIRP, and a stock 22 dBm radio with a small antenna is well inside that.

---

## 3-Byte Path Hashes (New Edmonton Standard)

Edmonton has adopted **3-byte path hashes** for MeshCore. Set this on every companion and repeater.

!!! warning "Repeaters need firmware 1.14 or newer"
    Multi-byte path hashes only pass through repeaters running MeshCore **firmware 1.14 or newer**. Older repeaters silently drop them, so keep repeaters up to date.

### Companions (MeshCore app)

- **App 1.49 or newer:** the path hash size is on the main **Settings** screen. Set it to **3-byte**.
- **App 1.41 to 1.48:** it's under **Settings → Experimental**.
- Newer presets may set a default hash size, so after picking the **Canada** preset, confirm it reads **3-byte**.

### Repeaters (CLI)

Flash Repeater firmware **1.14 or newer**, then run these commands in order:

```
set radio 910.525,62.5,7,5
set path.hash.mode 2
reboot
```

`set path.hash.mode 2` makes the repeater's own adverts use 3-byte path hashes.

Source: [yegmesh.ca – MeshCore Defaults](https://yegmesh.ca/meshcore-defaults/){ target="_blank" rel="noopener" } and [Run a repeater](https://yegmesh.ca/repeaters/){ target="_blank" rel="noopener" }.

---

## Running a Repeater in Edmonton

Full guidelines are on [yegmesh.ca – Run a repeater](https://yegmesh.ca/repeaters/){ target="_blank" rel="noopener" } and [Beacon etiquette](https://yegmesh.ca/beacon-etiquette/){ target="_blank" rel="noopener" }. The key points:

- **Name:** short and recognizable, usually a `yeg-` prefix plus a neighbourhood or operator hint (for example `yeg-strath-anon`). Ask the community which convention is current.
- **Repeater ID:** check the Edmonton repeater ID list (button below) so your ID doesn't clash with a neighbour's.
- **Passwords:** change the admin password (default `password`) and any room server guest password (may default to `hello`) before the node goes live.
- **Adverts:** leave the advert interval at the default unless operators agree on a change, because every flood advert repeats across the whole mesh.
- **Placement:** height matters more than power. Keep the antenna clear of metal, ground the mast, add surge protection, and get permission from the owner, landlord or condo board.
- **Uptime:** a node that's up 95% of the time beats a slightly better spot that's up 30%.
- **Going public:** share the node's name, rough location (an intersection is fine), antenna height and expected uptime, and keep the firmware current.

---

## Edmonton MeshCore Map

[View Edmonton MeshCore Map](https://yeg.meshmapper.net/index.php?lat=53.51829&lon=-113.47144&zoom=10.87){ .md-button .md-button--primary }

The community map on yegmesh.ca shows measured coverage, every known repeater and nodes on the air: [yegmesh.ca/map](https://yegmesh.ca/map/){ target="_blank" rel="noopener" }.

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

---

## Region & Regulatory

| Setting | Value |
|---------|------|
| Region | North America (902–928 MHz ISM) |
| Maximum at the radio | 30 dBm (1 Watt) |
| Maximum EIRP | 36 dBm (4 Watts) |

EIRP equals transmitter power plus antenna gain minus feedline loss.

Example:

- Radio: 22 dBm
- Antenna: 5 dBi
- Feedline Loss: 0 dB

Result: **27 dBm EIRP**, well below the Canadian limit.

The mesh shares 902–928 MHz with other licence-exempt devices, so keep airtime reasonable. More on [yegmesh.ca – Regulatory](https://yegmesh.ca/regulatory/){ target="_blank" rel="noopener" }.

---

## Recommended Node Roles

| Mode | Recommended Use |
|------|-----------------|
| Companion | Everyday handheld node paired with the mobile application |
| Repeater | Fixed infrastructure node extending network coverage |
| Room Server | Dedicated server hosting persistent MeshCore rooms |
| Sensor | Telemetry-only deployments |
| Terminal Chat | Stand-alone messaging devices |

For most users, **Companion** mode is recommended.

---

## Public Channel

All new nodes start on the built-in **Public** channel, where most Edmonton chat happens. To check your connection, send `!test` on `#test` and the YEG MeshBot replies with how well it heard you. See the [Edmonton overview](index.md#edmonton-meshcore-channels) for the full channel list.

---

## Supported Hardware

Recommended hardware includes:

- Heltec V3
- LILYGO T-Beam
- RAK WisBlock
- Seeed SenseCAP
- M5Stack Cardputer
- ThinkNode M7 Gateway
- Additional MeshCore-supported LoRa devices

Edmonton's own picks are on [yegmesh.ca – Hardware](https://yegmesh.ca/hardware/){ target="_blank" rel="noopener" }.

---

## MeshCore vs Mesh

| MeshCore | Mesh |
|----------|------------|
| Source Routing | Flood Routing |
| Rooms | Channels |
| Lower Airtime Usage | Higher Airtime Usage |
| Optimized for Large Networks | Mature Ecosystem |
| Alberta Primary Network | Compatible but Separate |

MeshCore and Mesh operate on the same ISM band but use different protocols. Nodes running one platform cannot communicate directly with nodes running the other.
