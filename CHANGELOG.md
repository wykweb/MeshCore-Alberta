# Changelog

Changes to the Alberta MeshCore website (https://albertamesh.ca).
Newest changes are listed first.








## 2026-12-31

### YYC Mesh Bots: Tuttle-WIObot
- Added **Tuttle-WIObot** (Varsity, Calgary NW) to the MeshCore bots table. Activity, channels
  and commands to be added.

## 2026-12-30

### Calgary MeshCore channels: live Discord feeds
- `Public`, `#chat`, `#yyc`, `#calgary`, `#airdrie` and `#bot` now link to their live channel feed
  on Discord (new tab, marked 💬), on the Mesh Channels page and the Calgary overview, with a tip
  that Discord links only open for members of the server.
- Linked the rest of the channels that have a Discord feed (23 more hashtag channels plus the
  private `TUSW` and `INFO`). `#tusw1` has a Discord feed but is not in the MeshCore list.

### Calgary MeshCore channels
- New "Calgary Quadrants & Neighbourhoods" group in the Calgary MeshCore channel lists (Mesh
  Channels page and Calgary overview): `#nw`, `#ne`, `#sw`, `#se`, `#downtown`, `#tuscany`.
- New "Surrounding Communities" group, sorted by direction from Calgary:
  North `#crossfield` `#carstairs` `#didsbury` `#olds`; West `#cochrane` `#bearspaw` `#springbank`
  `#braggcreek` `#exshaw` `#morleyville`; South `#okotoks` `#highriver` `#diamondvalley`
  `#blackdiamond` `#turnervalley` `#priddis` `#dewinton` `#nanton`; East `#chestermere`
  `#strathmore` `#langdon` `#irricana` `#beiseker` `#drumheller`; Mountains `#canmore` `#banff`
  `#kananaskis` `#lakelouise`.
- Added `#sport` to the Information group, below `#news`.

### YYC Mesh uBBS: corrections from the board's operator
- It's one board reachable from MeshCore and the YYC Custom Mesh (same accounts, same content),
  not a separate sister board. Its MeshCore contact name is **YYC Mesh Universal BBS**.
- "Say hello" / "Connecting" now say to send a flood advert until the first successful connection
  (it may take more than one try).
- New tip: if the session stops answering, send `cancel`, wait and retry; if it continues, send
  `Q`, wait and log back in. YYC Mesh Bots entry updated to match.

## 2026-12-29

### New page: YYC Mesh uBBS
- New page `docs/calgary/yyc-mesh-ubbs.md` (menu: Calgary → YYC Mesh uBBS): what the BBS is,
  `help`, registering (password at least 8 characters, the two error messages), logging in
  (password can be left out to be prompted), the welcome message, the command list (H, K, C, N,
  E, G, M, W, Q) and tips. Notes that the same account works on the sister board
  YYC Mesh Universal BBS (uBBS) on the YYC Custom Mesh.
- YYC Mesh Bots: new uBBS row in the MeshCore bots table and a short command section.
- Explains that many users can use the uBBS at once: rooms for group messages, mail for
  private messages between users.
- From the official guide (https://supplydrop.meshamerica.com/USER_GUIDE.html): credited
  Supply Drop BBS by Mesh America with links, username rules, a warning that a one-message
  register/login sends the password over the air (send the username alone to be prompted),
  three-wrong-passwords and `cancel`, a note that new accounts may need approval, clearer
  command details, `WHOAMI`/`CANCEL`, how posting and mail work (`E` text, then `.` to post or
  `C` to discard), the 10-second duplicate rule and password recovery through the Sysop.
- Page keeps the simple quick start (Getting started, Commands, Tips) at the top, followed by a
  **Full guide** section that follows the official guide's table of contents (What is it,
  Connecting, Creating an account, … Quick reference), each part linking to the matching part
  of the official guide.

## 2026-12-28

### Aspen ↔ RMC Bridge (experimental)
- New section on **YYC Mesh Bots** (after RMC Bot) and on **Aspen Bot & Room** explaining the
  bridge between Aspen (Aspen Woods) and RMC (Bearspaw): radio first, the internet link only
  passes channel messages the other side missed, so nothing is sent twice; direct messages,
  room messages, logins and telemetry cross only for Aspen's and RMC's own nodes; capped,
  encrypted, best-effort, not for emergencies. A note says the bridge is a custom add-on written
  separately (not part of MeshCore or the Aspen firmware) and still experimental. A "Why try
  this?" paragraph explains the goal: linking remote areas such as Waterton Lakes National Park,
  and mesh "islands", to the Calgary mesh. No technical details (network, addresses) published.
- Aspen Bot's location in the bots table is now "Aspen Woods, Calgary SW".

### YYC Mesh Bots: RMC Bot
- Added **RMC Bot** (Bearspaw) to the MeshCore bots list: a private bot on the private `TUSW`
  and `INFO` channels, and on demand by direct message. Same commands as Aspen Bot (starting
  with `!`); short names `!@r` and `!@rmc`.

## 2026-12-27

### "Fund Mesh up Alberta!" banner
- New card at the top of every page's content, above the page title (not part of the header):
  "Fund Mesh up Alberta! Help Mesh up Alberta put up repeaters so Albertans can message each
  other with no carrier and no account. Pick an amount and see what it buys." **Donate** opens
  https://opencollective.com/tuttle-supply and "See what it buys" opens
  https://tuttlesupply.ca/mesh-alberta (both new tab). A **Join the chat** button opens
  https://chat.tuttlesupply.ca/ (new tab).
- Markup in `overrides/main.html` (`block content`) plus a copy at the top of
  `docs/embed/index.html`; styles in `meshtail-banner.css` (`v=8`).

## 2026-12-26

### 3-byte path hash standard on every Alberta region
- Calgary, Airdrie, Red Deer and Lethbridge configuration pages: added **Path Hash Size: 3-byte**
  to the radio settings table and a "3-Byte Path Hashes (Alberta Standard)" section (repeater
  firmware 1.14 or newer, app settings by version, CLI `set radio 910.525,62.5,7,5` /
  `set path.hash.mode 2` / `reboot`).
- Join YYC MeshCore banner: new "Path Hash: 3-byte" chip. Script `v=34`.

### Edmonton pages updated from yegmesh.ca
- **Edmonton Configuration** rewritten for Edmonton (it was a copy of the Calgary page and
  still said "Calgary" in places): radio defaults now include the **3-byte path hash**, a new
  "3-Byte Path Hashes (New Edmonton Standard)" section (app settings by version, repeater
  firmware 1.14 or newer, CLI `set radio 910.525,62.5,7,5` / `set path.hash.mode 2` /
  `reboot`), Edmonton repeater guidelines (naming, passwords, adverts, placement, uptime) and
  the Canadian limits (1 W at the radio, 4 W EIRP).
- **Edmonton overview**: new "Edmonton Community" section with links to the new yegmesh.ca
  pages, a 3-byte path hash notice, real resources instead of "Coming Soon", and Edmonton's
  current channel list from yegmesh.ca (Alberta-wide channels kept as a short list).
- Source: https://yegmesh.ca/ (MeshCore Defaults, Run a repeater, Channel list).

## 2026-12-26

### "Recommended Mesh Protocols & Mesh Firmware" strip on every page
- Under the Meshtail banner: Blackout Comms (chatters.io), MeshCore (meshcore.io), MeshOS
  (meshcore.co.uk), WhisperOS, WADAMESH, CAIRN and Meshtail (neon green). Same markup in `overrides/main.html`,
  `docs/embed/index.html` and `docs/config/editor/index.html`: change all three together.
  Styles are in `docs/stylesheets/meshtail-banner.css` (`?v=4`).

### "Not an emergency service" notice
- Added "Not an emergency service: in an emergency, call 911." to the footer of every page
  (`copyright:` in `mkdocs.yml`), the banner embed codes page, the Aspen Bot page (channel
  list and `#emergency` section) and the Emergency channels on the Mesh Channels page.

### Aspen Bot: using it on #emergency
- New section on `docs/calgary/aspen-bot.md`: asking for help, a status notice, check-ins,
  which tool to use, and what Aspen cannot do. The reminder warning now says that reminders
  need internet and recent contact. The Christmas example no longer includes `#emergency`.


## 2026-12-25

### Meshtastic trademark guidelines
- Footer notice (every page and the embed codes page) now uses Meshtastic's attribution
  statement word for word, with the non-affiliation line and the ® symbol on the first
  mention: "Meshtastic® is a registered trademark of Meshtastic LLC. Meshtastic software
  components are released under various licenses, see GitHub for details. No warranty is
  provided - use at your own risk." Replaces the earlier "trademark of the Meshtastic
  Project" wording. "M Powered" is now spelled "M-Powered".
- Checked: no meshtastic.org/e/# channel links and no official Meshtastic logo on the site.
- The Join Mesh Canadaverse MQTT banner now uses `docs/assets/canadaverse-mqtt.webp`, a crop
  of the original artwork without the "MESHTASTIC CANADAVERSE" wording. The old
  `canadaverse-meshtastic.webp` is no longer used. Script `v=33`.

### Meshtastic trademark notice in the footer
- Added the notice "AlbertaMesh.ca & MeshMonitoring.com is not affiliated with Meshtastic.
  Meshtastic is a registered trademark of the Meshtastic Project. ..." to the footer of
  every page (`copyright:` in `mkdocs.yml`) and to the bottom of the banner embed codes page.

### "Meshtastic" replaced with "Mesh" in site text
- Replaced every visible "Meshtastic" with "Mesh" across the site's pages, banners,
  embed gallery and stylesheet comments (149 replacements in 16 files). Where it
  would have doubled up ("Meshtastic Mesh Bots", "Meshtastic mesh networks") it now
  reads "Mesh Bots" / "Mesh networks".
- Kept unchanged so nothing breaks: web addresses (meshtastic.org pages and store
  links), the image file `canadaverse-meshtastic.webp`, the real MeshCore channel
  name `#meshtastic`, and the embed id `yyc-meshtastic-map`.
- Script `feature-buttons.js?v=32`.

### Meshtail banner on every page
- Added a banner for the [Meshtail](https://meshtail.app/) MeshCore app at the very top of
  every page, with its logo and App Store and Google Play links. Markup: `overrides/main.html`.
  Styles: `docs/stylesheets/meshtail-banner.css`. Logo: `docs/assets/meshtail-logo.webp`.
- The region boundary editor and the banner embed codes page have their own copy of the banner,
  because the theme does not build them. Change all three places together.

### Aspen Bot on six more channels
- Aspen Bot joined `#yyc`, `#calgary`, `#chat`, `#weather`, `#news` and `#emergency`. It
  answers there only by name (`!@a`). Updated both bot pages and the notice board guide.
- Notice board guide: added an example of posting the same notice on every channel, and a
  note that `!@a` and `!@aspen` both work.
- Notice board guide: added a note on reading a board on any channel, with examples.
- Added **Private notes or notice board?**: a side-by-side comparison, whether they show up by
  themselves, who sees what, and which one to use.
- Aspen Bot's `list` and `!notes` answers now say how to read an item. Updated the examples.
- Added **How to read them, step by step**: how to open a notice or a note after seeing the list,
  and how to read several one by one.
- Added **Why direct messages are often better**: the benefits, and everything you can do that
  way, with examples. Made it clearer that notes are for direct messages and boards for channels.
- Added a note near the top of the Aspen page listing every channel with Aspen Bot and a
  notice board.

## 2026-12-24

### Aspen Bot: full notice board guide
- Expanded **Notice board** on the Aspen page: what it is for, a step-by-step example with
  Aspen's real answers, how to change a notice, the limits and what the errors mean.
- YYC Mesh Bots page: links to the new guide.

### New page: Aspen Bot & Room
- Created `docs/calgary/aspen-bot.md` and added it to the menu under **Calgary** (after
  YYC Mesh Bots): what Aspen is, how Aspen Bot answers, every command with examples,
  private notes, reminders, the `#bot` / `#test` notice board, how to join Aspen Room
  (public password `hello`),
  and what to check when something doesn't work, including the "target required" reply.
- Added **Reading a `!neighbors` reply**: a real example with each part explained.
- Added `find-best-path`, which needs `!@aspen` on channels, and corrected the "target
  required" help to cover both causes.
- Added **Testing the route to a repeater**: how to find the public key characters, what
  to expect, and what "required argument missing" means.
- Aspen Bot now has a short name, `!@a` (`!@aspen` still works). Updated the examples on
  both bot pages, and added a tip: using the name with any command keeps the Telekom bot
  quiet.
- `!help` on Aspen Bot now sends the whole command list in one message.
- Aspen Bot's answers are now in plain language. Updated the `!neighbors` example and the
  command descriptions to match.
- Added **Reading an `!mt` reply**: what `direct` and codes like `6d` mean.
- YYC Mesh Bots page: added **Aspen Bot** to the MeshCore Bots table, its own commands
  section, and a tip that it needs `!test` or `!ping`.
- New links (open in a new tab): https://ve6slp.ca/projects/meshcore/ and
  https://live.meshcore.ca/

## 2026-12-23

### Banners moved to the bottom of every page
- All banners (Mesh Monitoring Hub down to Mesh Channels) now sit in one block at the
  bottom of every page, below the page text, instead of under the page title. Order
  is unchanged. The homepage's own Mesh Links / Mesh Bots buttons stay in its text.
- The block has a thin divider line above it. Stylesheet `v=35`, script `v=31`.

## 2026-12-06

### Mesh Channels page
- Added two Meshtastic channels below TUSW1: **TUSW2** and **TMNT**, both with key
  PRIVATE and note Private.
- Added a **Private Encrypted** group to the MeshCore channels list with `TUSW`
  and `INFO`.

## 2026-12-05

### USA Mesh Lagoon banner restyled
- The USA Mesh Lagoon banner now uses the **Bearspaw Den** look (same background,
  aurora, stars and glow), since the lagoon was built from Bearspaw Den, with the new
  crab ranger artwork `docs/assets/usamesh-crab.webp`. The earlier drawn artwork
  (`usamesh-bg.svg`, `usamesh-island.svg`) is no longer used. Stylesheet `v=34`,
  script `v=30`.

### New banner: USA Mesh Lagoon
- Added a **USA Mesh Lagoon** artwork banner on every page (after Canada Mesh Lagoon)
  linking to https://usamesh.meshmonitoring.com/ (new tab), with a **Show USA Mesh
  Lagoon** button that opens the live site embedded (640px). Original artwork:
  `docs/assets/usamesh-bg.svg` and `docs/assets/usamesh-island.svg`.
- Embeddable as `https://albertamesh.ca/embed/banner.html?id=usa-mesh` and listed in
  the embed gallery.
- Added the USA Mesh Lagoon link next to Canada Mesh Lagoon in every section of the
  YYC Mesh Links page. Stylesheet `v=33`, script `v=29`.

### Embeddable banners
- Every homepage banner can now be embedded on other websites with an iframe:
  `https://albertamesh.ca/embed/banner.html?id=<id>` (or `?id=all` for every banner).
  Banners look and work the same as on the site (Show buttons, animations); links
  open in a new tab.
- `docs/embed/resize.js` (optional) lets host pages resize each banner frame to fit.
- Gallery with live previews and copy-ready codes: https://albertamesh.ca/embed/
- `feature-buttons.js` now exposes `window.AlbertaMeshBanners` (build by id) and keeps
  the Show-panel settings in one `EMBEDS` list. Script `v=28`, stylesheet `v=32`.
- Banner ids: hub, lagoon-chat, bearspaw, meshmonitoring, live-bar, carto, corescope,
  beacon, meshmapper, yyc-meshtastic-map, potato, meshmonitor, krabs, join-meshcore,
  join-reticulum, calgary-mesh, canada-mesh, canadaverse-mqtt, mesh-buttons,
  community, channels.

### Analytics and search indexing
- Added the custom analytics script `https://t.meshmonitoring.com/mw.js` to
  `extra_javascript` in `mkdocs.yml` (loads on every page).
- Added `docs/robots.txt` allowing every bot (search engines, AI crawlers and
  others) to crawl the whole site, with the sitemap at
  https://albertamesh.ca/sitemap.xml (generated by MkDocs on each build).
- Removed the `noindex` tag from the Repeater Configurator editor page
  (`docs/config/editor/index.html`) so the entire site can be indexed.

## 2026-12-04

### Embedded views on six banners
- Added a **Show ...** button under six banners (banners themselves unchanged).
  Each loads its live site in an embedded frame on first click, with an
  "Open ... full screen" link underneath (new tab):
  - LIVE Carto Map: https://cartoyyc.meshmonitoring.com/ (640px)
  - Calgary Mesh: https://bearclawyyc.meshmonitoring.com/ (640px)
  - Canada Mesh Lagoon: https://canadamesh.meshmonitoring.com/ (640px)
  - YYC Krabs Lagoon: https://krabsyyc.meshmonitoring.com/ (640px)
  - YYC MeshCore Bearspaw Den: https://bearspaw.meshmonitoring.com/ (640px)
  - MeshMonitoring.com Lagoon Chat Rooms: https://lagoonchat.meshmonitoring.com/ (600px)
- Embeds are 520px tall on phones. Stylesheet `v=31`, script `v=27`.

### Mesh Monitoring Hub banner: MQTT brokers health
- Added a second button, **Show MQTT brokers health**, next to Show live signal map.
  It loads https://hub.meshmonitoring.com/embed/brokers.html (470px tall) under the
  banner on first click. Opening one panel closes the other. Both buttons now sit
  in a row just below the banner. Stylesheet `v=30`,
  script `v=26`.

### YYC Mesh Links: live Carto map
- Embedded the live **YYC MeshCore Carto** map (https://cartoyyc.meshmonitoring.com/,
  640px tall, full-screen allowed) at the top of the **YYC MeshCore** section, with
  an "Open YYC MeshCore Carto full screen" link below it (new tab).

### New banner: Mesh Monitoring Hub
- Added a **Mesh Monitoring Hub** banner at the very top of every page (above the
  Lagoon Chat Rooms banner) with an animated hub-and-spokes icon; opens
  https://hub.meshmonitoring.com/ in a new tab.
- A **Show live signal map** button on the banner loads the Hub's embedded map
  (https://hub.meshmonitoring.com/embed/map.html, 600px tall, 420px on phones) only
  when clicked, so pages stay fast. Stylesheet `v=28`, script `v=25`.

## 2026-12-03

### New banner: YYC MeshMonitor
- Added a **YYC MeshMonitor** banner ("One dashboard. Every mesh.") after Potato
  Mesh YYC, with an animated dashboard icon; opens
  https://meshmonitor.meshmonitoring.com/unified/messages in a new tab.
  Stylesheet `v=27`, script `v=24`.

### New banner: Potato Mesh YYC
- Added a **Potato Mesh YYC** banner on every page (after the YYC Meshtastic LIVE
  Map banner) with the Potato Mesh logo (`docs/assets/potatomesh-logo.svg`). The
  banner opens https://potato.meshradionetworks.com/ and a small **Nodes** pill
  opens https://potato.meshradionetworks.com/nodes, both in a new tab.
  Stylesheet `v=26`, script `v=23`.

## 2026-12-02

### New banner: Lagoon Chat Rooms
- Added a **MeshMonitoring.com Lagoon Chat Rooms** banner at the very top of every
  page (above Bearspaw Den) with the Krabs radio-operator logo, rising bubbles and a
  LIVE CHAT badge. Rooms: Meshtastic YYC Channels, Meshtastic Canadaverse Channels,
  Meshtastic USA Channels, MeshCore YYC & Canada Channels. Opens
  https://lagoonchat.meshmonitoring.com/ in a new tab. Image
  `docs/assets/lagoon-chat-logo.webp`. Stylesheet `v=25`, script `v=22`.

### YYC Mesh Links
- Added **MeshMonitoring.com Krabs Lagoon Chat Room** (Meshtastic YYC, Meshtastic
  Canadaverse, Meshtastic USA & MeshCore YYC, https://lagoonchat.meshmonitoring.com/)
  to every section of the YYC Mesh Links page: Mesh & Various Custom Dashboards,
  YYC MeshCore, YYC Meshtastic, Canadaverse, and Custom Mesh Firmware & Custom
  Mesh Dashboards. Opens in a new tab.

## 2026-12-01

### New page: YYC Reticulum
- Created `docs/calgary/yyc-reticulum.md` and added it to the menu under
  **Calgary** (after Mesh Channels).
- Added the **YYC Nomadnet Websites** section with five NomadNet addresses
  (POUTINE NODE, RSS News North America, RSS Warnings Canada and two more).
- Added **Cyberdelia Game Center** to YYC Nomadnet Websites.
- Filled out the YYC Reticulum page from the local Reticulum discussion (no names):
  What is Reticulum?, Getting Started, Nomadnet tips, Apps & Tools, RNode Hardware
  & Flashing, Radio Settings in YYC, Video Tutorials, Tips & Troubleshooting.
- Added a **Tutorials** section: Community Tutorials (Lisa Zhao's "Building a
  Reticulum Mesh Network" series, Part 2 link and the POUTINE NODE copy), with
  Video Tutorials moved under it.
- Added the Maker Faire 2026 Reticulum and MeshCore presentation recap to
  Community Tutorials.
- Added the codemonkeybr home Reticulum network series (gateway, Heltec V3 LoRa
  gateway over WiFi, interface modes) plus the blog welcome post and post list.
- Added a **Gateway Setup & LoRa Airtime** section summarizing the codemonkeybr
  series (gateway/transport, public entrypoints, internal/boundary interface
  modes, airtime caps, testing tips); added Columba and MeshChatX to Apps & Tools.
- Added a note to the Radio Settings example config about using `mode = internal`.
- Radio Settings: both candidate frequencies listed side by side (915.6875 MHz /
  `915687500` and 915.687 MHz / `915687000`) with a "not decided yet" warning.
- Radio Settings: added profile C (914.200 MHz, 500 kHz, SF10, CR 4/5), a note that
  rmap.world rounds to the nearest kHz, and a **Calgary RNodes on rmap.world**
  table (Calgary Deep SE RNode Entrypoint, Spot 0001) with the full details as
  published on rmap.world (coordinates, radio, parameters, discovery) and their
  rmap.world config blocks.
- Added **Put your node on the map (rmap.world)**: how to list a node on rmap.world.
- Added **Canadian gateway: ECCE Collective** (Greater Toronto Area): NomadNet
  address and TCP (rns.eccecipher.ca:4242) and I2P config, with `mode = boundary`.
- Added a "Local experience" tip: a Calgary user connected to the Canadian
  servers via the BackboneInterface, not I2P.
- Video Tutorials: added a recommended video, "I am DONE with Reticulum" (The Tech
  Prepper), with his NomadNet page address.
- Tips & Troubleshooting: added checking interface modes with a LoRa-only test
  node, and the LXMF propagation size-limit bug in 0.9.6 (update the whole stack).
- Added "What still works with internal and boundary" (LoRa users can still reach
  internal NomadNet pages and the TCP uplink), and a note that two Calgary LoRa
  gateways are visible on rmap.world.
- Added **Reticulum over MeshCore (YYC Bridge)**: announcement, link to the setup
  guide, requirements, short setup with config (secret left as a placeholder,
  ask in Mesh Calgary Telegram) and gotchas. Updated the "do not talk to each
  other" note to point to the bridge.
- Bridge: added "How to test the bridge" (the channel always carries announces;
  a 3 KB image took about 3 minutes in a local test).

### New banners
- Site name (browser tab titles) changed to **Alberta Mesh Radio Networks**.
- Welcome page title is now **Alberta MeshCore | Alberta Meshtastic |
  MeshMonitoring.com**, linking to Calgary Configuration, YYC Mesh Links and
  meshmonitoring.com (new tab).
- Header title (top left) now reads **AlbertaMesh.ca & MeshcoreAlberta.ca** and
  still links to the homepage (`header-home-link.js?v=2`, stylesheet `v=23`). 
- Added a **Join the YYC Reticulum Network** banner (after Join YYC MeshCore) with
  the RNS logo over an animated node web; chips for encryption, LXMF, NomadNet,
  RNode LoRa and transports; links to the YYC Reticulum page. Image
  `docs/assets/yyc-reticulum-rns.webp`. Stylesheet `v=22`, script `v=21`.
- Added a **Join YYC MeshCore** banner (after Krabs Lagoon) with the Bear Den Island
  artwork and the Calgary MeshCore radio defaults: 910.525 MHz, 62.5 kHz, SF7,
  CR 4/5, 22 dBm; links to the Calgary Configuration page (MeshCore Radio
  Defaults). Image `docs/assets/yyc-meshcore-island.webp`. Stylesheet `v=21`,
  script `v=20`.
- Added a **Join Meshtastic Canadaverse** banner (after Canada Mesh Lagoon) with the
  Canadaverse artwork and MQTT settings: key AQ== (default public key), LongFast, region US, root
  topic msh/CA/{province} (case sensitive), server mqtt.mt.gt, username meshdev,
  password large4cats; links to https://wiki.mt.gt/. Image
  `docs/assets/canadaverse-meshtastic.webp`. Stylesheet `v=20`, script `v=19`.
- Added a **YYC Meshtastic LIVE Map** banner (YYCmesh.com, teal, animated mesh map)
  after the MeshMapper banner, linking to https://yycmesh.meshmonitoring.com/map
  and showing the Custom LongModTurbo settings as chips: Use Preset OFF,
  Bandwidth 500, Spread Factor 11, Coding Rate 8, Frequency 902.6875 MHz,
  Channel Custom, Key AQ==. Stylesheet `v=19`, script `v=17`.
- Added three live map banners on every page, after the LIVE Carto Map banner,
  in the same style: **LIVE Corescope Map** (green, animated radar sweep,
  https://corescopeyyc.meshmonitoring.com/#/live), **LIVE BEACON Map** (amber,
  lighthouse with sweeping beam, https://live.meshcore.ca/?iata=YYC&tab=Map) and
  **YYC.MeshMapper.net** (pink, #wardriving tag, MeshMapper logo loaded from
  yyc.meshmapper.net with ripple rings; shows a map pin if the logo cannot
  load). Stylesheet `v=18`, script `v=16`.
- Added two artwork banners on every page, after the YYC Krabs Lagoon banner:
  **Calgary Mesh - the custom YYC Meshtastic Lagoon** (https://bearclawyyc.meshmonitoring.com/,
  amber theme, bear-with-tower badge over the grizzly aurora lake) and
  **Canada Mesh Lagoon** (https://canadamesh.meshmonitoring.com, red theme,
  crab cove island over the aurora lake valley). Images in `docs/assets/`
  (`calgarymesh-*.webp`, `canadamesh-*.webp`). Stylesheet `v=16`, script `v=14`.

### YYC Mesh Links page
- Added **Calgary Mesh - Custom YYC Meshtastic Lagoon** and **Canada Mesh Lagoon -
  Canadaverse Meshtastic** to Mesh & Various Custom Dashboards, YYC Meshtastic and
  Custom Mesh Firmware & Custom Mesh Dashboards; Canada Mesh also in Canadaverse.
- YYC Meshtastic: added **MeshSense YYC** (https://meshsense.meshmonitoring.com/)
  next to MeshSense Global Map; both links kept.
- YYC MeshCore: added **Beacon MeshCore YYC LIVE Map** and **Beacon MeshCore Canada
  LIVE Map** (live.meshcore.ca).

## 2026-11-30

### Feature buttons
- Interlink Radio Canada button now reads "Interlink Radio Canada - Canadian
  Meshtastic & MeshCore Support Channels (Telegram, Discord, Portals & More)".
  Script `v=9`.
- Added a **LIVE Carto Map - MeshCore YYC Network** banner on every page, right
  after the LIVE bar: animated map with a dropped pin and moving route, linking
  to https://cartoyyc.meshmonitoring.com/. Stylesheet `v=13`, script `v=10`.
- Added a **YYC Krabs Lagoon** banner on every page, after the Carto banner:
  lagoon water with moving waves, rising bubbles, a sandy floor and a red crab
  walking back and forth (legs moving, claws snapping), linking to
  https://krabsyyc.meshmonitoring.com. Stylesheet `v=14`, script `v=11`.
- Added a **YYC MeshCore Bearspaw Den** banner on every page, after the Krabs
  Lagoon banner: the aurora lagoon artwork as the background with a moving
  aurora shimmer and twinkling stars, and the bear-in-the-den artwork in front
  with a glowing lantern, linking to https://bearspaw.meshmonitoring.com/.
  Images: `docs/assets/bearspaw-bg.webp`, `docs/assets/bearspaw-den.webp`.
  Stylesheet `v=15`, script `v=12`.
- Moved the Bearspaw Den banner to the very top of every page, above all other
  banners. Script `v=13`.

### YYC Mesh Links page
- Added **Carto LIVE MeshCore YYC Map** to Mesh & Various Custom Dashboards and
  YYC MeshCore.
- Added **CartoLite · MeshCore Canada LIVE** (carto.canadaverse.org) with its
  **LIVE Terminal** (/terminal/) to Mesh & Various Custom Dashboards, YYC MeshCore
  and Canadaverse.
- Added **YYC Krabs Lagoon** to Mesh & Various Custom Dashboards, YYC MeshCore and
  Custom Mesh Firmware & Custom Mesh Dashboards.
- Added **YYC MeshCore Bearspaw Den** to Mesh & Various Custom Dashboards, YYC
  MeshCore and Custom Mesh Firmware & Custom Mesh Dashboards.

## 2026-11-29

### YYC Mesh Links page
- Added **Grafana Meshtastic Metrics Exporter - YYCmesh** (guest login) and
  **Canadaverse Meshtastic MeshSense - WYK1** to both Mesh & Various Custom
  Dashboards and YYC Meshtastic.
- Added **MeshCore YYC Corescope LIVE Map (backup)** to both Mesh & Various
  Custom Dashboards and YYC MeshCore.
- Potato Mesh Federation Dashboard: Canadaverse Potato Mesh now links to
  https://potato.meshradionetworks.com/ (was mesh.sanguinius.dev); the whole
  entry is now also in YYC MeshCore, YYC Meshtastic and Canadaverse.
- Added **Mesh RF** (MQTT decoding, filtering, queuing and private Meshtastic RF
  delivery) to Mesh & Various Custom Dashboards and to a new section at the
  bottom, **Custom Mesh Firmware & Custom Mesh Dashboards**.
- Mesh RF is now also in YYC Meshtastic and Canadaverse. Added **WYKWEB GitHub**
  to Custom Mesh Firmware & Custom Mesh Dashboards.
- **MeshDash**: added a description (Meshtastic YYC, Canadaverse and USA, and
  MeshCore YYC + MeshCore Canada) and added it to every section of the page.
- MeshDash description now links Meshtastic YYC, Canadaverse and USA to
  `#traffic`, MeshCore YYC + MeshCore Canada to `#mc-channels`, and
  MeshcoreCanada.ca to https://meshcore.ca/.
- **Interlink Radio Canada** is now also in YYC Meshtastic and Canadaverse.
- Added a red **🍁 Interlink Radio Canada - Support Channels** button to the
  Mesh Calgary / YYCMesh row at the top of every page. Stylesheet `v=12`,
  script `v=8`.
- The "Potato Mesh Federation Dashboard" name now links to
  https://potato.meshradionetworks.com/nodes.

## 2026-11-28

### New page: Mesh Channels
- Created `docs/calgary/mesh-channels.md` under **Calgary** (after YYC Mesh Bots),
  with **Meshtastic Channels** and **MeshCore Channels** sections. The MeshCore
  section starts with a copy of the Calgary RX channel list.
- Added the **Meshtastic Channels** table: Custom (main YYC channel), LongFast,
  MediumFast, LongTurbo, YYC, Airdrie, Calgary, Test and TUSW1 (Tuscany), with
  the key for each.
- Added **YYC Mesh radio settings** to the Meshtastic section: why default
  Meshtastic firmware cannot talk on the YYC Custom Mesh, the custom LoRa
  settings (500 kHz, SF 11, CR 4/8, 902.6875 MHz), iOS and saving tips, the
  planned move to LongTurbo, and a comparison with default LongFast
  (250 kHz, SF 11, CR 4/5, 906.875 MHz) from the Meshtastic docs.
- Added a **LongTurbo** column (500 kHz, SF 11, CR 4/8, 908.750 MHz) and a
  warning that YYC Custom, LongFast and LongTurbo are on three different
  frequencies and cannot talk to each other.
- Added a link to Meshtastic's "Let's talk about 2.8" post, which mentions YYCMesh.
- Added YYCMesh's "500 kHz Didn't Break Our Mesh" field report to the sources.
- Added a violet **Mesh Channels banner** (satellite antenna, mesh network and
  radio tower icons) as the last item in the top area of every page.
  Stylesheet `v=11`, script `v=7`.

### Feature buttons on every page
- Added a **MeshMonitoring.com banner** with the Mesh Monitoring logo at the very
  top of every page, above the LIVE bar. Logo saved as
  `docs/assets/meshmonitoring-logo.webp`. Stylesheet `v=9`, script `v=4`.
- Added a third row on every page, below the Mesh Links and Mesh Bots buttons:
  **Mesh Calgary on Telegram** (blue) and **YYC Meshtastic Custom Network -
  YYCMesh** (teal). Both open in a new tab. Stylesheet `v=8`, script `v=3`.
- Added a **LIVE bar** at the top of every page (homepage included) with a
  pulsing LIVE badge and two buttons: Telegram (YYC Meshtastic, blue) and
  Discord (YYC MeshCore, purple). Both open in a new tab. Stylesheet `v=7`,
  script `feature-buttons.js?v=2`.
- The green **Mesh Links Dashboards and Mesh Monitors** and orange
  **🤖 MeshCore & Meshtastic Mesh Bots** buttons now appear under the page
  title on every page (`docs/javascripts/feature-buttons.js`).

### Homepage: Mesh Bots button
- Added an orange **🤖 MeshCore & Meshtastic Mesh Bots** button beside the neon
  green button, linking to the YYC Mesh Bots page (`.md-button--orange` style).
  Stylesheet version raised to `v=4`.

### New page: YYC Mesh Bots
- Created `docs/calgary/yyc-mesh-bots.md` and added it to the menu under
  **Calgary** (after YYC Mesh Links).
- Added the **Meshtastic Bots** table: F0X0, WYK0, WYK2, WYK8, BearClaw,
  ForestClaw, Nibiru and Krabs / Krab, with the networks and channels each runs on.
- Added **Meshtastic Bot Commands** for F0X0, WYK0, WYK2 and WYK8, and the WYK8
  `ask:` AI command.
- F0X0 and WYK0: added their full names with icons, BBS, and node IDs
  (`!3839f73d`, `!0f9acbc3`); WYK0 takes `cmd` by DM.
- Added icons to the bots table: 🐻 BearClaw, 🌲 ForestClaw, 🪐 Nibiru,
  🦀 Krabs / Krab, 🦫 WYK2 and 🔮 WYK8.
- WYK2 and WYK8: added full names and node IDs (`!433c8308`, `!433c823c`);
  WYK2 takes `cmd` by DM, WYK8 takes `ask:` by DM.
- Krabs: added its long name (Krabs Node), short name (Krab) and node ID
  (`!9a9f3481`).
- Added **Krabs AI chat** (talk to it by name on Canadaverse LongFast and
  MediumFast) and changed Krabs / Krab to "AI bot" in the Meshtastic Bots table.
- Added **BearClaw and ForestClaw mesh statistics**: `bear help` / `forest help`
  and the shared statistics commands, plus AI chat with `@BearClaw` /
  `@ForestClaw`.
- Added a "Krabs is super funny" tip box with four real Krabs replies and a
  link to the Krabs node on MeshView.
- Added the **MeshCore Bots** table: Telekom Meshcore Bot, TUSb0t (Tuscany Bot),
  MeshcoreAlberta.ca, Cyb380t and Sw@mpBRute, with when and where each responds.
- Added a **Location** column to the MeshCore bots table: Telekom Meshcore Bot and
  TUSb0t (Tuscany, Calgary NW), MeshcoreAlberta.ca (Calgary NW), Cyb3r80t
  (Auburn Bay, Calgary SE) and Sw@mpBRute (Airdrie).
- Added **MeshCore Bot Commands**: command lists for Telekom Meshcore Bot and
  TUSb0t, how weather (`wx`) works for each, and tips for `test`, `ping` and `path`.
- Added Cyb3r80t commands, including its `snow`, `wind` and `rain` forecasts,
  and corrected its name in the MeshCore Bots table (was "Cyb380t").
- Added `help` / `help <command>` usage, plus `t` (short for `test`) and
  `@string` to the Telekom Meshcore Bot commands.
- Sw@mpBRute uses the same commands as Cyb3r80t, including the `snow`, `wind`
  and `rain` forecasts; both now share one section.

### Header
- The header now always shows the linked "Alberta MeshCore" site name, even
  after scrolling (the theme used to swap in the page title, which was not a
  link). Stylesheet version raised to `v=5`.
- The "Alberta MeshCore" site name in the header now links to the homepage
  on every page (`docs/javascripts/header-home-link.js`). Stylesheet version
  raised to `v=3`.

### Repository
- README: added the Mesh Channels and YYC Mesh Bots pages to "What's on the site".
- README: added the LIVE Telegram and Discord monitoring links, Mesh Calgary on
  Telegram and YYCMesh to "Join the community".
- Added `README.md` describing albertamesh.ca, what the site covers and how it
  is built.
- Added this `CHANGELOG.md`.

### Homepage
- Added a neon green **Mesh Links Dashboards and Mesh Monitors** button directly
  under the page title, linking to the YYC Mesh Links page.
- Added the `.md-button--neon` style to `docs/stylesheets/extra.css`.
- Added a version tag to the stylesheet link in `mkdocs.yml`
  (`stylesheets/extra.css?v=2`) so browsers load updated styles right away.
  Increase the number whenever `extra.css` changes.

### YYC Mesh Links page (`docs/calgary/yyc-mesh-links.md`)
- **Mesh & Various Custom Dashboards**: added Potato Mesh Federation Dashboard
  (Canadaverse Potato Mesh and Potato Mesh Networks Federation Dashboard),
  MeshView.world instances, and four MeshView dashboards (MeshMonitoring.com,
  Canadaverse, Calgary-YYCmesh Zapp Mobile, YYC-Calgary WYK0).
- Added **YYC MeshCore Corescope LIVE Channels** to both Mesh & Various Custom
  Dashboards and YYC MeshCore.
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

## YYC Mesh Links page: full link list (as of 2026-12-02)

Every link on https://albertamesh.ca/calgary/yyc-mesh-links/ by section.
All links open in a new browser tab.

### Mesh & Various Custom Dashboards

- MeshMonitoring.com: https://meshmonitoring.com/
- MeshDash: https://meshdash.meshmonitoring.com/
- Meshtastic YYC: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic Canadaverse: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic USA: https://meshdash.meshmonitoring.com/#traffic
- MeshCore YYC + MeshCore Canada: https://meshdash.meshmonitoring.com/#mc-channels
- MeshcoreCanada.ca: https://meshcore.ca/
- Canadian NEWS Dashboard: https://cannewsdash.com/
- MeshMonitor - Monitoring the Mesh: https://meshmonitor.meshmonitoring.com
- Potato Mesh Federation Dashboard: https://potato.meshradionetworks.com/nodes
- Canadaverse Potato Mesh: https://potato.meshradionetworks.com/
- Potato Mesh Networks Federation Dashboard: https://potatomesh.net/federation
- MeshView.world - MeshViewWorld Instances: https://meshview.world/static/instances.html
- MeshView MeshMonitoring.com (Canada & USA): https://meshview2.meshmonitoring.com
- MeshView Canadaverse (Canada): https://ca.meshmonitoring.com
- MeshView Calgary-YYCmesh Zapp Mobile (Canada): https://yycmesh.meshmonitoring.com
- MeshView YYC-Calgary, AB WYK0 (Canada): https://yyc.meshmonitoring.com
- YYC MeshCore Corescope LIVE Channels: https://corescopeyyc.meshmonitoring.com/#/channels/%23bot
- Grafana Meshtastic Metrics Exporter - YYCmesh: https://mme.meshmonitoring.com/d/edqkge9mf7v28g/main-dashboard?orgId=1&refresh=5s&from=now-24h&to=now
- Canadaverse Meshtastic MeshSense - WYK1: https://meshsense.meshmonitoring.com/
- MeshCore YYC Corescope LIVE Map (backup): https://corescope.meshmonitoring.com/#/live
- Mesh RF - MQTT decoding, filtering, queuing and private Meshtastic RF delivery: https://meshrf.meshmonitoring.com/history
- Carto LIVE MeshCore YYC Map - Visit MeshCore YYC Carto: https://cartoyyc.meshmonitoring.com/
- CartoLite · MeshCore Canada LIVE: https://carto.canadaverse.org/
- CartoLite · MeshCore Canada LIVE Terminal: https://carto.canadaverse.org/terminal/
- YYC Krabs Lagoon - MeshCore YYC network snapshot: https://krabsyyc.meshmonitoring.com
- YYC MeshCore Bearspaw Den: https://bearspaw.meshmonitoring.com/
- Calgary Mesh - Custom YYC Meshtastic Lagoon: https://bearclawyyc.meshmonitoring.com/
- Canada Mesh Lagoon - Canadaverse Meshtastic: https://canadamesh.meshmonitoring.com
- MeshMonitoring.com Krabs Lagoon Chat Room - Meshtastic YYC, Meshtastic Canadaverse, Meshtastic USA & MeshCore YYC: https://lagoonchat.meshmonitoring.com/

### YYC MeshCore

- Calgary YYC MeshMapper: https://yyc.meshmapper.net/?lat=51.01674&lon=-114.00149&zoom=11.00
- Calgary MeshCore Discord: https://discord.com/invite/CznDhsRWnJ
- Calgary MeshCore Corescope LIVE Activity: https://live.meshcore.ca/#/live
- Calgary MeshCore Observers: https://live.meshcore.ca/#/observers
- Calgary MeshCore Channels: https://live.meshcore.ca/#/channels
- Calgary MeshCore CartoLite: https://carto.canadaverse.org/
- Calgary MeshCore Beacon: https://beacon.canadaverse.org/?tab=Live&iata=YYC
- YYC MeshCore Beacon: https://dev.meshcore.ca/?tab=Map&iata=YYC
- Calgary MeshCore Krabs Lagoon: https://canadaverse.org/krab/lagoon/
- MeshMonitoring.com Crescope Calgary YYC: https://corescopeyyc.meshmonitoring.com/#/live
- Calgary MeshCore CoreComms.net: https://corecomms.net/?region=na
- Calgary MeshCore WAEV.app: https://waev.app/#/live-map/@51.08251,-114.08311,9.27z
- Calgary MeshCore MeshRank.net Chat: https://www.meshrank.net/messages?channel=chat&region=ca
- MeshMonitoring.com - Monitoring the Canadian & USA Mesh Networks: https://meshmonitoring.com/
- Interlink Radio Canada - Canadian Meshtastic & MeshCore Support Channels: https://interlinkradio.weebly.com/
- Canadaverse MeshCore Launch Directory: https://canadaverse.org/
- MeshCore Canada: https://meshcore.ca/
- YYC Meshtastic & YYC MeshCore MeshMonitor: https://yycmeshview.meshmonitoring.com
- YYC MeshCore Corescope LIVE Channels: https://corescopeyyc.meshmonitoring.com/#/channels/%23bot
- MeshCore YYC Corescope LIVE Map (backup): https://corescope.meshmonitoring.com/#/live
- Potato Mesh Federation Dashboard: https://potato.meshradionetworks.com/nodes
- Canadaverse Potato Mesh: https://potato.meshradionetworks.com/
- Potato Mesh Networks Federation Dashboard: https://potatomesh.net/federation
- MeshDash: https://meshdash.meshmonitoring.com/
- Meshtastic YYC: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic Canadaverse: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic USA: https://meshdash.meshmonitoring.com/#traffic
- MeshCore YYC + MeshCore Canada: https://meshdash.meshmonitoring.com/#mc-channels
- MeshcoreCanada.ca: https://meshcore.ca/
- Carto LIVE MeshCore YYC Map - Visit MeshCore YYC Carto: https://cartoyyc.meshmonitoring.com/
- CartoLite · MeshCore Canada LIVE: https://carto.canadaverse.org/
- CartoLite · MeshCore Canada LIVE Terminal: https://carto.canadaverse.org/terminal/
- YYC Krabs Lagoon - MeshCore YYC network snapshot: https://krabsyyc.meshmonitoring.com
- MeshMonitoring.com Krabs Lagoon Chat Room - Meshtastic YYC, Meshtastic Canadaverse, Meshtastic USA & MeshCore YYC: https://lagoonchat.meshmonitoring.com/
- YYC MeshCore Bearspaw Den: https://bearspaw.meshmonitoring.com/
- Beacon MeshCore YYC LIVE Map: https://live.meshcore.ca/?iata=YYC&tab=Map
- Beacon MeshCore Canada LIVE Map: https://live.meshcore.ca/?tab=Map

### YYC Meshtastic

- YYCmesh.com - Custom YYC Meshtastic Network: https://yycmesh.com/about
- MeshView - MeshMonitoring.com (USA): https://meshview2.meshmonitoring.com/chat
- MeshView - Canadaverse (Canada): https://ca.meshmonitoring.com/chat
- MeshView - Calgary: https://yycmesh.meshmonitoring.com/chat
- YYC Mesh - Observer Zapp Mobile: https://yycmesh.meshmonitoring.com/
- MeshView YYC - Calgary: https://yyc.meshmonitoring.com/chat
- YYC Mesh - Observer WYK0 bot: https://yyc.meshmonitoring.com/
- MeshView World: https://meshview.world/static/instances.html
- MeshSense Global Map: https://meshsense.affirmatech.com/
- MeshSense YYC: https://meshsense.meshmonitoring.com/
- YYC MeshMonitor: https://yycmeshmonitor.meshmonitoring.com
- Grafana Meshtastic Metrics Exporter - YYCmesh: https://mme.meshmonitoring.com/d/edqkge9mf7v28g/main-dashboard?orgId=1&refresh=5s&from=now-24h&to=now
- Canadaverse Meshtastic MeshSense - WYK1: https://meshsense.meshmonitoring.com/
- Potato Mesh Federation Dashboard: https://potato.meshradionetworks.com/nodes
- Canadaverse Potato Mesh: https://potato.meshradionetworks.com/
- Potato Mesh Networks Federation Dashboard: https://potatomesh.net/federation
- Mesh RF - MQTT decoding, filtering, queuing and private Meshtastic RF delivery: https://meshrf.meshmonitoring.com/history
- MeshDash: https://meshdash.meshmonitoring.com/
- Meshtastic YYC: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic Canadaverse: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic USA: https://meshdash.meshmonitoring.com/#traffic
- MeshCore YYC + MeshCore Canada: https://meshdash.meshmonitoring.com/#mc-channels
- MeshcoreCanada.ca: https://meshcore.ca/
- Interlink Radio Canada - Canadian Meshtastic & MeshCore Support Channels: https://interlinkradio.weebly.com/
- Calgary Mesh - Custom YYC Meshtastic Lagoon: https://bearclawyyc.meshmonitoring.com/
- Canada Mesh Lagoon - Canadaverse Meshtastic: https://canadamesh.meshmonitoring.com
- MeshMonitoring.com Krabs Lagoon Chat Room - Meshtastic YYC, Meshtastic Canadaverse, Meshtastic USA & MeshCore YYC: https://lagoonchat.meshmonitoring.com/

### Canadaverse

- Canadaverse - Meshtastic: https://wiki.mt.gt/
- Canadaverse - MeshCore: https://canadaverse.org/
- MeshCore Canada: https://meshcore.ca/
- Live Map - YYC: https://live.meshcore.ca/?iata=YYC&tab=Map
- Canadaverse Meshtastic & MeshCore MeshMonitor: https://meshmonitor.meshmonitoring.com
- Potato Mesh Federation Dashboard: https://potato.meshradionetworks.com/nodes
- Canadaverse Potato Mesh: https://potato.meshradionetworks.com/
- Potato Mesh Networks Federation Dashboard: https://potatomesh.net/federation
- Mesh RF - MQTT decoding, filtering, queuing and private Meshtastic RF delivery: https://meshrf.meshmonitoring.com/history
- MeshDash: https://meshdash.meshmonitoring.com/
- Meshtastic YYC: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic Canadaverse: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic USA: https://meshdash.meshmonitoring.com/#traffic
- MeshCore YYC + MeshCore Canada: https://meshdash.meshmonitoring.com/#mc-channels
- MeshcoreCanada.ca: https://meshcore.ca/
- Interlink Radio Canada - Canadian Meshtastic & MeshCore Support Channels: https://interlinkradio.weebly.com/
- CartoLite · MeshCore Canada LIVE: https://carto.canadaverse.org/
- CartoLite · MeshCore Canada LIVE Terminal: https://carto.canadaverse.org/terminal/
- Canada Mesh Lagoon - Canadaverse Meshtastic: https://canadamesh.meshmonitoring.com
- MeshMonitoring.com Krabs Lagoon Chat Room - Meshtastic YYC, Meshtastic Canadaverse, Meshtastic USA & MeshCore YYC: https://lagoonchat.meshmonitoring.com/

### Custom Mesh Firmware & Custom Mesh Dashboards

- Mesh RF - MQTT decoding, filtering, queuing and private Meshtastic RF delivery: https://meshrf.meshmonitoring.com/history
- WYKWEB GitHub: https://github.com/wykweb
- MeshDash: https://meshdash.meshmonitoring.com/
- Meshtastic YYC: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic Canadaverse: https://meshdash.meshmonitoring.com/#traffic
- Meshtastic USA: https://meshdash.meshmonitoring.com/#traffic
- MeshCore YYC + MeshCore Canada: https://meshdash.meshmonitoring.com/#mc-channels
- MeshcoreCanada.ca: https://meshcore.ca/
- YYC Krabs Lagoon - MeshCore YYC network snapshot: https://krabsyyc.meshmonitoring.com
- YYC MeshCore Bearspaw Den: https://bearspaw.meshmonitoring.com/
- Calgary Mesh - Custom YYC Meshtastic Lagoon: https://bearclawyyc.meshmonitoring.com/
- Canada Mesh Lagoon - Canadaverse Meshtastic: https://canadamesh.meshmonitoring.com
- MeshMonitoring.com Krabs Lagoon Chat Room - Meshtastic YYC, Meshtastic Canadaverse, Meshtastic USA & MeshCore YYC: https://lagoonchat.meshmonitoring.com/
