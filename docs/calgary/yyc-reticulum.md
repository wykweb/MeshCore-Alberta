# YYC Reticulum

Reticulum networking resources for the Calgary (YYC) area: what it is, how to get
started, the apps and hardware people are using locally, and the NomadNet pages
you can visit.

## What is Reticulum?

Reticulum is a networking stack, not a single radio product. Meshtastic and
MeshCore are complete solutions for communicating over LoRa. Reticulum is a
network protocol that does not care which hardware carries it: LoRa radios,
WiFi, Ethernet, the internet, serial links or packet radio can all be mixed in
one encrypted mesh.

- **RNode**: a LoRa radio running the open-source RNode firmware. It is how
  Reticulum talks over LoRa, so two RNodes can exchange messages with no internet.
- **LXMF**: the messaging layer used by Reticulum apps such as MeshChat, Sideband
  and NomadNet.
- **NomadNet**: a Reticulum app for messaging and for hosting and browsing simple
  "websites" (pages) over the mesh, even over very slow radio links.

!!! note "Reticulum, Meshtastic and MeshCore do not talk to each other"

    Reticulum uses the same kind of LoRa radios but a completely different
    protocol, so an RNode cannot message a Meshtastic or MeshCore radio directly.
    The one exception in Calgary is the
    [Reticulum over MeshCore bridge](#reticulum-over-meshcore-yyc-bridge), which
    tunnels Reticulum through a MeshCore channel.

## Getting Started

- [Reticulum Network: official site](https://reticulum.network/){ target="_blank" rel="noopener" }
- [Getting Started (start here)](https://reticulum.network/start.html){ target="_blank" rel="noopener" }
- [Getting Started Fast: Reticulum manual](https://reticulum.network/manual/gettingstartedfast.html){ target="_blank" rel="noopener" }
- [Programs Using Reticulum](https://reticulum.network/manual/software.html){ target="_blank" rel="noopener" }
- [RNode LoRa interface: Reticulum manual](https://markqvist.github.io/Reticulum/manual/interfaces.html#rnode-lora-interface){ target="_blank" rel="noopener" }
- [Support Reticulum and RNode development](https://unsigned.io/donate.html){ target="_blank" rel="noopener" }

## YYC Nomadnet Websites

These pages live on the Reticulum network, not the regular web. Open them in a
NomadNet client (such as NomadNet or Reticulum MeshChat) by entering the address.
In Reticulum MeshChat, go to **Nomad Network → Open a NomadNet URL**. The
POUTINE NODE also hosts step-by-step Reticulum setup tutorials.

| # | Name | NomadNet address |
|---|---|---|
| 1 | **POUTINE NODE** | `85cb90a94a65e85052e951be2a77ed09:/page/index.mu` |
| 2 | **RSS News North America** | `4710b86ba18c42d1d5f30f74fe509286:/page/index.mu` |
| 3 | **RSS Warnings Canada** | `8e14ec40c7a38087a042530bdae95240:/page/index.mu` |
| 4 | | `20a9b565df2065b9c95dcfb3afb09c77:/page/index.mu` |
| 5 | | `8fd772fdde481bb2b577b2485a63aba7:/page/index.mu` |
| 6 | **Cyberdelia Game Center** | `f1c788ea56c457a13620addca83459f5:/page/index.mu` |

!!! tip "Page won't load? (Could not establish link to destination)"

    - Reticulum has no IP addresses. A page can only be reached after your node
      has heard an **announce** from it, so give it time.
    - Set your own announce interval to **15 minutes** (many local pages do the
      same) and wait for a few announces.
    - To reach pages outside your own network, add at least one **interface
      connected to a server** (for example a TCP interface). Public servers come
      and go, so if one is down, try another.
    - In MeshChat, the **Announces** tab fills up over time. Favourite the pages
      you like.

## Apps & Tools

- [Reticulum MeshChat](https://github.com/liamcottle/reticulum-meshchat){ target="_blank" rel="noopener" }: messaging
  app that works with MeshChat, Sideband and NomadNet users.
- [Sideband](https://github.com/markqvist/Sideband){ target="_blank" rel="noopener" }: LXMF messaging app with a
  graphical interface (Linux, Android, macOS).
- [NomadNet](https://github.com/markqvist/NomadNet){ target="_blank" rel="noopener" }: private, resilient
  messaging and page hosting with no sign-ups, no internet required, and
  usable over links as slow as 300 bps.
- [rns-page-node](https://git.quad4.io/RNS-Things/rns-page-node){ target="_blank" rel="noopener" }: a simple way to
  serve pages and files over Reticulum; a drop-in replacement for NomadNet nodes
  that mainly serve pages (supports dynamic pages and form data).
- [RNS-Things](https://git.quad4.io/RNS-Things){ target="_blank" rel="noopener" }: a collection of Reticulum tools.
- [Retipedia](https://github.com/RFnexus/Retipedia){ target="_blank" rel="noopener" }: Wikipedia served over Reticulum.
- [Reticulum Telemetry Hub](https://github.com/FreeTAKTeam/Reticulum-Telemetry-Hub){ target="_blank" rel="noopener" }:
  a service that shares messages and telemetry between Reticulum and LXMF apps
  (including Sideband), with ATAK integration.
- [Ratspeak](https://ratspeak.org/index.html){ target="_blank" rel="noopener" } and
  [Ratdeck](https://github.com/ratspeak/ratdeck){ target="_blank" rel="noopener" }: standalone Reticulum on
  handhelds such as the LilyGO T-Deck and M5Stack Cardputer.
- [Columba](https://github.com/torlando-tech/columba){ target="_blank" rel="noopener" }: a native mobile LXMF
  messaging app (Android, with an iOS version) that supports Bluetooth LE, WiFi,
  LoRa (RNode) and TCP.
- [MeshChatX](https://git.quad4.io/RNS-Things/MeshChatX){ target="_blank" rel="noopener" }: a feature-rich
  desktop/web fork of Reticulum MeshChat ([meshchatx.com](https://meshchatx.com){ target="_blank" rel="noopener" }).

## RNode Hardware & Flashing

- [RNode Web Flasher](https://liamcottle.github.io/rnode-flasher/){ target="_blank" rel="noopener" }
  ([source](https://github.com/liamcottle/rnode-flasher){ target="_blank" rel="noopener" }): the easiest way to
  flash RNode firmware. Runs in a Chrome-based browser on Linux, Mac and Windows.
  On Firefox, install the
  [WebSerial for Firefox](https://addons.mozilla.org/en-US/firefox/addon/webserial-for-firefox){ target="_blank" rel="noopener" }
  extension.
- **Command line:** with the Reticulum Python package installed, run
  `rnodeconf --autoinstall` (or `rnodeconf -a`).
- [RNode Firmware](https://github.com/markqvist/RNode_Firmware){ target="_blank" rel="noopener" } and the
  [list of supported devices](https://reticulum.network/manual/hardware.html#rnode){ target="_blank" rel="noopener" }
  ([unsigned.io](https://unsigned.io/rnode_firmware/){ target="_blank" rel="noopener" }).
- [RNode Recipes: LilyGO LoRa32 v2.1](https://github.com/markqvist/Reticulum/wiki/RNode-Recipes#lilygo-lora32-v21-rnode---simple-case){ target="_blank" rel="noopener" }
- **Heltec V3 and V4** work as RNodes. `rnodeconf --autoinstall` offers the V4
  even though older device lists only mention earlier Heltec boards.
- [microReticulum Firmware](https://github.com/attermann/microReticulum_Firmware){ target="_blank" rel="noopener" }:
  runs the Reticulum stack on the ESP32 / nRF52 board itself, with no Raspberry
  Pi needed. This makes solar-powered Reticulum repeaters possible.

## Radio Settings in YYC

There is **no agreed YYC standard yet**. All RNodes must use the same settings to
hear each other, so check with the local group before you pick. Settings
currently in use around Calgary:

| Profile | Frequency | Bandwidth | SF | CR | Config `frequency` | Seen on |
|---|---|---|---|---|---|---|
| **A** | 915.6875 MHz | 125 kHz | 8 | 5 | `915687500` | Local group |
| **B** | 915.687 MHz | 125 kHz | 8 | 5 | `915687000` | Deep SE node (rmap) |
| **C** | 914.200 MHz | 500 kHz | 10 | 5 | `914200000` | Spot 0001 (rmap) |

Config values for bandwidth are `125000` (A and B) or `500000` (C). A coding rate
of 5 means 4/5.

!!! warning "Frequency not decided yet"

    The local group hasn't settled on one set of settings yet. RNodes must use
    **exactly** the same frequency, bandwidth, spreading factor and coding rate
    to hear each other, so a node on profile C cannot hear nodes on A or B.

    rmap.world rounds frequencies to the nearest kHz, so profiles A and B may
    actually be the same setting (915.6875 MHz shows as 915.687 MHz on the map).
    Confirm the exact value with the node's operator before you set yours.
    (915.000 MHz has also been seen in use.)

!!! example "Example: RNode over WiFi in `~/.reticulum/config`"

    An RNode with WiFi enabled can be reached over your network instead of USB.
    Replace the IP with the address your router gave the RNode.

    ```ini
    [[Local LAN]]
      type = AutoInterface
      interface_enabled = True

    [[Heltec V3]]
      type = RNodeInterface
      interface_enabled = True
      port = tcp://192.168.1.157
      frequency = 915687500   # or 915687000; see above
      bandwidth = 125000
      txpower = 7
      spreadingfactor = 8
      codingrate = 5
    ```

    Check it with `rnstatus`. Both interfaces should show **Status: Up**.

!!! note "Interface mode"

    This example uses the default interface mode. If your node runs as a
    transport gateway connected to public networks, add `mode = internal` to both
    interfaces above to protect your LoRa airtime. See
    [Gateway Setup & LoRa Airtime](#gateway-setup-lora-airtime).

### Calgary RNodes on rmap.world

These Calgary RNode LoRa nodes are currently visible on
[rmap.world](https://rmap.world){ target="_blank" rel="noopener" }. To reach one directly over LoRa, your
RNode must match its radio settings exactly.

| | Calgary Deep SE RNode Entrypoint | Spot 0001 |
|---|---|---|
| Type | RNode LoRa | RNode LoRa |
| Hash | `09eb18c7cf58c75569dc3d87b04ca5ce` | `b2c8c87c95c172f23f9e5c8b48b57682` |
| Transport ID | `1926cbaf4dd853f58303d09682912f9c` | `f748cb7b4fc8506cab5859fd7c7c9a5e` |
| Transport | Enabled | Enabled |
| **Location** | | |
| Coordinates | 50.90466, -113.94229 | 51.07067, -114.18280 |
| Altitude | 10 m | — |
| **Radio** | | |
| Frequency | 915.687 MHz | 914.200 MHz |
| Bandwidth | 125.0 kHz | 500.0 kHz |
| Spreading factor | SF8 | SF10 |
| Coding rate | 4/5 | 4/5 |
| Running | — | RNS 1.5.7 |
| **All parameters** | | |
| Interface type | RNodeInterface | RNodeInterface |
| Path via | `bceb10a72210ef9afcd10c9647c7665d` | `1185b1d3c0c343875d3124c0ee3cee85` |
| **Discovery** (as of Dec 1, 2026) | | |
| First seen | 106 days ago | 28 days ago |
| Last seen | 22 min ago | 40 min ago |
| Announces | 2153 | 112 |
| Announce rate | 0.879/h (every 1.1 h), healthy | 0.155/h (every 6.4 h), healthy |
| Hops from rmap | 8 hops | 18 hops |
| Source | Auto-Discovery ✓ | Auto-Discovery ✓ |

Discovery numbers change constantly. Check [rmap.world](https://rmap.world){t}
for live values.

??? example "rmap.world config for these nodes"

    As published on rmap.world. Instructions: 1. Open your Reticulum config
    file. 2. Paste this configuration under the `[interfaces]` section. 3. Save
    the file and restart Reticulum. Use only the block for the node you want to
    reach. One RNode can only be on one frequency at a time.

    **Calgary Deep SE RNode Entrypoint**

    ```ini
    [[RNode LoRa Interface]]
      type = RNodeInterface
      enabled = yes
      # your serial port (Windows: COMx, Linux: /dev/ttyUSBx)
      port =
      frequency = 915687000
      bandwidth = 125000
      spreadingfactor = 8
      codingrate = 5
      # TX power is not announced by the remote node, set your own
      txpower =
      # Radio parameters as published on RMAP, rounded to the nearest kHz.
      # They have to match the node you want to reach.
    ```

    **Spot 0001**

    ```ini
    [[RNode LoRa Interface]]
      type = RNodeInterface
      enabled = yes
      # your serial port (Windows: COMx, Linux: /dev/ttyUSBx)
      port =
      frequency = 914200000
      bandwidth = 500000
      spreadingfactor = 10
      codingrate = 5
      # TX power is not announced by the remote node, set your own
      txpower =
      # Radio parameters as published on RMAP, rounded to the nearest kHz.
      # They have to match the node you want to reach.
    ```

## Gateway Setup & LoRa Airtime

Key takeaways from codemonkeybr's home Reticulum series
([1](https://codemonkeybr.github.io/posts/reticulum-gateway-fundamentals/){ target="_blank" rel="noopener" }, [2](https://codemonkeybr.github.io/posts/reticulum-lora-gateway/){ target="_blank" rel="noopener" }, [3](https://codemonkeybr.github.io/posts/reticulum-interface-modes/){ target="_blank" rel="noopener" }). Read the posts for the full
walk-through.

### One gateway for the whole house

- A fresh Reticulum install is a **leaf node**: it only sees peers on your local
  network. Pick **one** always-on machine, give it your outside links (internet,
  LoRa), and turn on **transport**. Every other device on your LAN then reaches
  everything the gateway can, using just the default AutoInterface. No extra
  setup is needed on phones or laptops.
- Install with `pip install rns` (on a Raspberry Pi or recent Debian, add
  `--break-system-packages`). Check the gateway with `rnstatus`.
- One **Raspberry Pi 4/5** (or an old laptop, mini PC or VM) comfortably runs
  `rnsd`, NomadNet and `lxmd` together. A Pi 3 struggles with all of them at once.

```ini
[reticulum]
  enable_transport = True
  share_instance = Yes
```

### Connecting outward

- Use a `TCPClientInterface` to a public entrypoint as a starting point. Find
  currently active ones at
  [rmap.world](https://rmap.world){ target="_blank" rel="noopener" } and
  [directory.rns.recipes](https://directory.rns.recipes){ target="_blank" rel="noopener" }.
- Don't depend on a single entrypoint. Use more than one if you can, and let
  Reticulum discover more peers over time.
- To **be** an entrypoint others connect to, use a `BackboneInterface` with
  `mode = gateway` and turn on the `announce_rate_*` limits. Any interface open to
  strangers needs rate limiting to avoid announce flooding.

### Canadian gateway: ECCE Collective

The **ECCE Collective** runs a Reticulum gateway node in the Greater Toronto Area
(with a LoRa mesh on the way) and invites Canadian nodes to connect to it
directly. That lowers latency for Canadian Reticulum users and links Canadian
networks together without routing through American nodes.

- **NomadNet site:** `325b47effe43db0040d7216f76760f84:/page/index.mu`
- **TCP and I2P config** to paste under `[interfaces]` in `~/.reticulum/config`:

```ini
[[___ecce_collective_gateway__]]
  type = BackboneInterface
  enabled = yes
  remote = rns.eccecipher.ca
  target_port = 4242
  transport_identity = ce7b54f58e0dc6c93c060714e676093c
  mode = boundary

[[___ecce_collective_i2p_gateway__]]
  type = I2PInterface
  enabled = yes
  peer = yfkzqqe43e6uhe546fachvawpgf4woasmlgs2lj43id5se7gmorq
  mode = boundary
  # Note: I2P must be running on your system
```

!!! note

    `mode = boundary` is our addition, not part of the ECCE Collective's
    original config. It keeps announces from this wider network off your local
    LoRa radio (see the next section). Leave it out if your node has no LoRa
    interface.

!!! tip "Local experience"

    A Calgary Reticulum user has switched their Raspberry Pi node over to the
    Canadian servers using the **BackboneInterface** (TCP) connection above, not
    the I2P one. If you're just starting out, the BackboneInterface is the simpler
    choice, since I2P also needs the I2P router running on your system.

### Protect LoRa airtime with interface modes

A transport node relays every announce it hears to every interface. Connect to a
busy public network and its announces get rebroadcast over your LoRa radio,
wasting precious airtime. The structural fix is two interface modes:

- `internal` on the interfaces that are **your** network (your LAN and your LoRa
  radio).
- `boundary` on the link to **everyone else's** network (the public internet
  uplink).

Your own announces still go out, so you stay discoverable, but the public
network's announce chatter stops at the boundary instead of flooding your radio.

```ini
[[Local LAN]]
  type = AutoInterface
  mode = internal

[[Heltec V3]]
  type = RNodeInterface
  mode = internal
  # ...radio settings...

[[Public Uplink]]
  type = TCPClientInterface
  mode = boundary
  target_host = rmap.world
  target_port = 4242
```

!!! success "What still works with internal and boundary"

    Confirmed on a local Calgary gateway: with this setup, anything that reaches
    the gateway over LoRa can still open the gateway's internal NomadNet pages,
    and can still use the gateway's TCP interface to reach other servers on the
    wider network. Modes only stop the public network's announce chatter from
    flooding your radio. They don't cut LoRa users off from the internet side.

!!! warning "Easy mistakes with modes"

    - `boundary` goes on the **internet uplink**, not on the LoRa radio, even
      though the radio feels like "the edge".
    - `gateway` mode belongs on the interface **facing the clients**, not the one
      facing the wider network.
    - Setting `discoverable = yes` without a `mode` quietly switches the interface
      to `access_point` (radio interfaces) or `gateway` (everything else).

### Put your node on the map (rmap.world)

Once your Reticulum node is up, add it to
[rmap.world](https://rmap.world){ target="_blank" rel="noopener" }, a live map of Reticulum nodes (backbones,
RNode LoRa radios, NomadNet pages, propagation nodes and more). There is no
sign-up; nodes are found automatically from their announces.

1. In `~/.reticulum/config`, add `static_transport_identity = yes` under
   `[reticulum]`.
2. Add `discoverable = yes` to the interface you want listed.
3. On rmap.world, use **Copy Configuration** and paste that snippet under
   `[interfaces]`.
4. Save the file and restart Reticulum. Your node appears on the map
   automatically.

You can already see **two Calgary Reticulum LoRa gateways** on
[rmap.world](https://rmap.world){ target="_blank" rel="noopener" }. Zoom in on Calgary to find them.

!!! warning

    Keep your announce rate reasonable: flooding can get a node blacklisted.
    rmap.world only accepts the official Python version of Reticulum. Also note
    that `discoverable = yes` without an explicit `mode` changes the interface's
    mode (see **Easy mistakes with modes** above).

### More LoRa tips

- **Airtime caps as a safety net:** `RNodeInterface` supports
  `airtime_limit_short` (rolling ~15 s window) and `airtime_limit_long` (rolling
  60 min window), as a percentage of airtime. They're off by default; turning them
  on limits how much damage a noisy interface can do.
- **Use a legal frequency.** In Canada and the US the LoRa ISM band is commonly
  902 to 928 MHz. Check the rules before transmitting.
- **RNode over WiFi** lets you put the radio wherever the antenna works best
  (a window, attic or outdoors) instead of next to the computer.
- **Don't guess, test:** trigger a manual "announce now" from a client and watch
  the interface's traffic counter in `rnstatus`. If it ticks up, the link works.
- **Hardware notes from local testing:** the ClockworkPi uConsole's built-in LoRa
  module is a bare radio chip and can't run Reticulum yet (a Heltec V3 plugged in
  over USB works instead), and RNode firmware on a RAK4631 crash-looped in one
  local test.

## Reticulum over MeshCore (YYC Bridge)

!!! success "New in YYC: a working Reticulum over MeshCore bridge"

    Calgary now has a **Reticulum over MeshCore bridge**. You can use the
    existing YYC **MeshCore** infrastructure, with a regular MeshCore companion
    radio, to connect to the Reticulum network. The Reticulum data is tunnelled
    through an encrypted MeshCore channel. NomadNet pages have already been
    loaded across MeshCore this way. It's slower than Reticulum over its own LoRa
    link, but it works. Come try it and help test it on the YYC MeshCore network.

**Full setup guide:**
[Reticulum over MeshCore: YYC Bridge setup guide](https://gist.github.com/codemonkeybr/e133c1406e7d080a0fe4b2b7d4c40117){ target="_blank" rel="noopener" } by codemonkeybr.

**What you need**

- A MeshCore **companion**-capable LoRa board (for example a RAK4631, Heltec or
  T-Echo) plugged into a PC or Raspberry Pi over USB that stays running. The
  phone app on its own isn't enough.
- Python 3.8+ with the `rns`, `lxmf` and `meshcore` packages (`nomadnet` is
  optional), plus the RNS_Over_MeshCore interface from GitHub (see the guide).

**Setup in short** (see the guide for exact commands)

1. Install the Python packages (`--break-system-packages` only on Debian or
   Raspberry Pi OS).
2. Clone the interface into `~/.reticulum/interfaces` and create the
   `MeshCoreInterface.py` symlink.
3. Add the interface to `~/.reticulum/config`:

    ```ini
    [[MeshCore]]
      type = MeshCoreInterface
      interface_enabled = true
      transport = serial
      port = /dev/ttyACM0
      baudrate = 115200
      channel_name = yyc-reticulum-tunnel
      channel_secret = PASTE_SECRET_HERE
    ```

4. Run `rnsd`, then check `rnstatus` for `MeshCoreInterface[MeshCore]` with
   **Status: Up**. The interface sets up the channel on your companion radio by
   itself, so there's nothing to configure in the MeshCore app.

!!! info "Getting the channel secret"

    The tunnel uses a shared channel secret. Ask for it in the
    [Mesh Calgary Telegram group](https://t.me/meshtcalgary){ target="_blank" rel="noopener" }.

!!! tip "How to test the bridge"

    The bridge gateway deliberately passes contact and NomadNet announcements from
    its TCP side onto the MeshCore tunnel channel, so **the channel always has
    some traffic**. Once you're set up, the easiest test is simply to watch for
    incoming announces. If you hear them, your side is working.

    **What to expect for speed:** it's a narrow pipe. In a local test, a 3 KB
    image took about **3 minutes** to arrive over the MeshCore infrastructure.
    Text pages and messages are much quicker. If you watch the MeshCore channel
    while a page loads, you'll see your client's request go out, then the tunnel
    sending the page content back.

!!! warning "Gotchas"

    - The symlink name is **case-sensitive**. If it's wrong, the interface fails
      to load with no visible error.
    - Your serial port may differ (for example `/dev/ttyUSB0`). Check with
      `ls /dev/tty*`.
    - The bridge only helps while the YYC gateway is reachable over MeshCore.
    - Announces from other nodes can take a few minutes to appear.

## Tutorials

### Community Tutorials

**Building a Reticulum Mesh Network** (Parts 1 to 3) by Lisa Zhao, a Calgary
Reticulum user. A free, step-by-step series based on the official Reticulum
manual and her own local setup:

- **Part 1 and Part 3:** setting up Reticulum and an RNode, and running MeshChat
  on a Raspberry Pi.
- **Part 2:** [Building a Reticulum Mesh Network, Part 2](https://lisazhao.com/blog/building-a-reticulum-mesh-network-%E2%80%94-part-2){ target="_blank" rel="noopener" },
  including setting up a MeshCore-to-Reticulum bridge.

The full series is also hosted on the **POUTINE NODE** NomadNet page
(`85cb90a94a65e85052e951be2a77ed09:/page/index.mu`), so you can read it over
Reticulum itself.

!!! note

    The blog links may move. If one doesn't open, use the POUTINE NODE copy.

**Maker Faire 2026: Reticulum and MeshCore presentation recap** by Lisa Zhao:
[read the recap](https://lisazhao.com/projects/maker-faire-2026---reticulum-and-mesh-core-presentation-recap){ target="_blank" rel="noopener" }.
It covers why internet infrastructure is fragile, MeshCore across Alberta and BC,
running Reticulum over MeshCore for web pages and file transfers, and the
POUTINE NODE.

**Home Reticulum network series** by
[codemonkeybr](https://codemonkeybr.github.io/posts/){ target="_blank" rel="noopener" }, a Calgary Reticulum
user. Read in this order:

1. [Standing Up a Reticulum Gateway](https://codemonkeybr.github.io/posts/reticulum-gateway-fundamentals/){ target="_blank" rel="noopener" }:
   building a home Reticulum network with a gateway node, a LoRa radio and a
   NomadNet page server.
2. [Adding a Heltec V3 LoRa Gateway Over WiFi](https://codemonkeybr.github.io/posts/reticulum-lora-gateway/){ target="_blank" rel="noopener" }:
   flashing RNode firmware onto a Heltec V3 for infrastructure-free LoRa reach,
   and a problem to watch for after enabling it.
3. [Interface Modes: Keeping LoRa Airtime Sacred](https://codemonkeybr.github.io/posts/reticulum-interface-modes/){ target="_blank" rel="noopener" }:
   using interface modes to limit announce traffic automatically and protect LoRa
   airtime.

Also: [Welcome](https://codemonkeybr.github.io/posts/welcome/){ target="_blank" rel="noopener" }, the blog's
introduction, and [all posts](https://codemonkeybr.github.io/posts/){ target="_blank" rel="noopener" }.

### Video Tutorials

!!! tip "Recommended: one of the most comprehensive Reticulum videos"

    [I am DONE with Reticulum](https://www.youtube.com/watch?v=E8yarbRFtb4){ target="_blank" rel="noopener" }
    by The Tech Prepper covers a lot of ground, with some real gems in it.
    Everything from the video is also on his NomadNet page:
    `53819f99223ed8a5676b5900d285eb3f:/page/index.mu`

- [The Internet, Reinvented.](https://www.youtube.com/watch?v=XTnYVh7K6xQ){ target="_blank" rel="noopener" }: Data Slayer
- [Reticulum Network: How it Works and Why it's SO GOOD](https://youtu.be/q8ltLt5SK6A){ target="_blank" rel="noopener" }: Linux in a Bit
- [How to get started with Reticulum and RNode](https://youtu.be/aBt56UpaQ0E){ target="_blank" rel="noopener" }: Andy Kirby
- [Getting started with RNodes](https://youtu.be/Qcq2mqZvmE8){ target="_blank" rel="noopener" }: rfnx
- [Reticulum Network Stack (playlist)](https://youtube.com/playlist?list=PLLJCVvgWkWBB8NxT3NNTSSeaHisXRZXtr){ target="_blank" rel="noopener" }: Liam Cottle
- [How to Create and Host a Simple Homepage on Reticulum NomadNet](https://youtu.be/8kuKqhP85qk){ target="_blank" rel="noopener" }: Simon Phillips
- [Install Reticulum MeshChat on Raspberry Pi 4 Headless](https://youtu.be/Hzq_imh79DM){ target="_blank" rel="noopener" }: Simon Phillips
- [Build a Small Reticulum MeshChat Node with Raspberry Pi Zero 2W and RAK4631](https://youtu.be/T1itQcdf5cc){ target="_blank" rel="noopener" }: Simon Phillips
- [RNS Live Reticulum Node Map (short)](https://youtube.com/shorts/FcW732Hxz5c){ target="_blank" rel="noopener" }: Simon Phillips
- [Reticulum Standalone: T-Deck & Cardputer Adv (LoRa)](https://youtu.be/F6I6fkMPxgI){ target="_blank" rel="noopener" }: Ratspeak

## Tips & Troubleshooting

- **MeshChat on Raspberry Pi:** if messages or announces misbehave, check
  `sudo systemctl status reticulum-meshchat.service`. An error like
  `TypeError: Object of type datetime is not JSON serializable` is a known bug;
  see MeshChat issues
  [#141](https://github.com/liamcottle/reticulum-meshchat/issues/141){ target="_blank" rel="noopener" },
  [#144](https://github.com/liamcottle/reticulum-meshchat/issues/144){ target="_blank" rel="noopener" } and
  [#146](https://github.com/liamcottle/reticulum-meshchat/issues/146){ target="_blank" rel="noopener" }
  (the last one describes a fix).
- **Run everything as the same user.** If `rnsd` runs as root and MeshChat runs
  as your user, announces may arrive but messages fail to send. Run both under
  the same user.
- **Can't find a node?** Use `rnpath -r <destination hash>` to request a path.
  Remember that nodes find each other through announces, not IP addresses.
- **Mixed apps:** MeshChat, Sideband and NomadNet can all message each other
  because they all use LXMF.
- **Check your interface modes with a second radio.** A local test: a uConsole
  with a Heltec RNode on USB as its **only** interface kept picking up announces
  relayed over the air from another node's LoRa interface (on a Raspberry Pi
  that also had a TCP connection). Without `mode = internal` on your LoRa
  interface and `mode = boundary` on your TCP interface, announces for contacts
  and pages arriving over TCP get passed on to your LoRa radio. It doesn't flood
  like it does over WiFi, but it keeps repeating. A spare LoRa-only test node is
  an easy way to see what your gateway is really sending over the air. See
  [Protect LoRa airtime with interface modes](#protect-lora-airtime-with-interface-modes).
- **LXMF propagation node growing past its size limit?** A local operator found
  that on an older version (0.9.6) the storage limit was not enforced: a node set
  to 250 MB had grown to 650 MB. Keep your software up to date. Because of
  dependencies, updating means upgrading the whole stack together, for example:
  `pip install --upgrade rns lxmf nomadnet` (add `--break-system-packages` on a
  Raspberry Pi or recent Debian), then restart `rnsd` and your other services.
