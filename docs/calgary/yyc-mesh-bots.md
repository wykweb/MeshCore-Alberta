# YYC Mesh Bots

Automated bots serving the Calgary (YYC) MeshCore and Mesh networks:
what each bot is and which networks and channels it runs on.

## Mesh Bots

| Bot | Type | Network & channels |
|---|---|---|
| 🦊🤖 **F0X0 bot w/BBS**<br>Node `!3839f73d` | Bot with BBS | YYC Custom Mesh: Custom Channel |
| 🤖 **WYK0 bot w/BBS**<br>DM `cmd`<br>Node `!0f9acbc3` | Bot with BBS | YYC Custom Mesh: Custom Channel<br>Canadaverse: LongFast<br>Main Mesh: LongFast |
| 🦫 **WYK2 bot w/BBS**<br>DM `cmd`<br>Node `!433c8308` | Bot with BBS | Canadaverse: LongFast |
| 🔮 **WYK8 AI bot**<br>DM `ask:`<br>Node `!433c823c` | AI bot | Canadaverse: LongFast<br>Main Mesh: LongFast |
| 🐻 **BearClaw** | Private AI bot | YYC Mesh |
| 🌲 **ForestClaw** | Private AI bot | Canadaverse Mesh |
| 🪐 **Nibiru** | Private AI bot | Official Mesh |
| 🦀 **Krabs Node** (short name `Krab`)<br>Node `!9a9f3481` | AI bot | Canadaverse: LongFast and MediumFast |

## Mesh Bot Commands

Send `cmd` to **F0X0**, **WYK0**, **WYK2** or **WYK8** to get the list of
commands. All four respond to:

`ping` `bbshelp` `bbslist` `checkin` `checkout` `games` `hfcond` `joke` `moon`
`motd` `readnews` `satpass` `sitrep` `solar` `sun` `sysinfo` `tide` `whereami`
`whoami` `wiki:` `wx` `wxc`

### WYK8 AI questions

WYK8 also answers questions with AI. Start your message with `ask:` followed by
your question, for example:

`ask: what are the news from today`

### Krabs AI chat

Krabs is the most fun and reliable AI bot on Mesh Canadaverse. On the
LongFast or MediumFast channels, just talk to it by name, for example:

- `Krabs how is the weather today?`
- `Krabs how are you doing?`
- `hello Krabs`

!!! tip "Be aware: Krabs is super funny"

    Enjoy talking with him. A few real replies from the mesh
    ([Krabs node on MeshView](https://ca.meshmonitoring.com/node/2594124929){ target="_blank" rel="noopener" }):

    - Replying to WYK0's command list (*ping, bbshelp, bbslist, checkin, checkout,
      games, hfcond, joke, moon, motd, readnews*):<br>
      **Krabs:** "Any bot can list the news, but putting joke before readnews is
      sound editorial policy."
    - Replying to the YYC weather summary (*Today. Mainly sunny. High 6. UV index 1
      or low.*):<br>
      **Krabs:** "At 6°C, 'mainly sunny' is doing most of the PR."
    - Replying to WYK3's *Welcome R2 Mobile Unit (🤖) to the mesh!*:<br>
      **Krabs:** "Welcome aboard, R2, but around here even droids have to share
      airtime."
    - Replying to WYK0's *NORBI has no upcoming passes. NOAA 19 has no upcoming
      passes.*:<br>
      **Krabs:** "No passes for NORBI or NOAA 19, but the ISS apparently didn't get
      the memo."

### BearClaw and ForestClaw mesh statistics

These AI bots report live mesh statistics. Send `bear help` to BearClaw or
`forest help` to ForestClaw for the list of commands.

| Bot | Help command | Statistics for |
|---|---|---|
| 🐻 **BearClaw** | `bear help` | YYC Mesh Custom Mesh |
| 🌲 **ForestClaw** | `forest help` | Canadaverse Mesh |

Both bots support:

`status` `online` `top` `talkers` `chat` `new` `busiest hour` `node X`
`battery X` `temp X` `last X`

`X` is a node's name, short name or `!id`.

Both also chat with AI: start a question with `@BearClaw` or `@ForestClaw`, for
example `@BearClaw how busy is the mesh today?`

## MeshCore Bots

| Bot | Location | Activity | Channels |
|---|---|---|---|
| **Telekom Meshcore Bot** | Tuscany, Calgary NW | Active on all channels, on demand | `#bot`, `#test`, `#testing` and more |
| **TUSb0t** (Tuscany Bot) | Tuscany, Calgary NW | Active on all channels, on demand | `#bot`, `#test`, `#testing` and more |
| **MeshcoreAlberta.ca** | Calgary NW | Active on some channels only | `#bot`, `#test`, `#testing` and more |
| **Cyb3r80t** | Auburn Bay, Calgary SE | Active on select channels | `#bot`, `#test` |
| **Sw@mpBRute** | Airdrie | Active on several channels | `#airdrie`, `#bot`, `#test`, `#flames` and other channels |
| **Tuttle-WIObot** | Varsity, Calgary NW | Details coming soon | Details coming soon |
| 🍃 **[Aspen Bot](aspen-bot.md)** | Aspen Woods, Calgary SW | Active on select channels and by direct message; commands start with `!` | `#bot`, `#test`. By name only (`!@a`): `#yyc`, `#calgary`, `#chat`, `#weather`, `#news`, `#emergency` |
| 🔒 **RMC Bot** | Bearspaw | Private bot: on the private `TUSW` and `INFO` channels, and on demand by direct message; commands start with `!` | `TUSW`, `INFO` (private). Anyone else: direct message only |
| 📟 **[YYC Mesh uBBS](yyc-mesh-ubbs.md)** (contact: YYC Mesh Universal BBS) | Calgary | Bulletin board system for many users: rooms for group messages, mail for private messages, and who's online. Send `help` by direct message, then register or log in | Direct message only. Also reachable from the YYC Custom Mesh, with the same accounts and content |

## MeshCore Bot Commands

Send a command as a message on any channel a bot listens to. The best channels
for bot commands are `#bot`, `#test` and `#testing`. Send `cmd` to have every bot
that hears it reply with its list of commands.
`help` also triggers some bots and rooms; on some bots `help <command>` explains
how to use a command.

### Telekom Meshcore Bot

`test` (or `t`) `ping` `help` `hello` `cmd` `advert` `@string` `wx` `aqi` `sun`
`moon` `solar` `hfcond` `satpass` `prefix` `path` `sports` `dice`

Weather needs a location after `wx`, for example `wx Calgary`, `wx yyc` or
`wx Airdrie`.

### TUSb0t (Tuscany Bot)

`ping` `version` `test` `path` `prefix` `leaderboard` `stats` `sun` `moon` `wx`
`aqi` `rain` `solar` `joke` `dadjoke` `hello` `dice` `roll` `magic8` `cmd` `help`

Weather needs no location: `wx` on its own returns the current weather in Calgary.

`cmd` lists the commands, and `help <command>` shows how to use one, for example
`help wx`.

### Cyb3r80t and Sw@mpBRute

Both bots respond to the same commands.

`cmd` `ping` `version` `test` `path` `prefix` `leaderboard` `stats` `sun` `moon`
`wx` `aqi` `rain` `wind` `snow` `solar` `joke` `dadjoke` `hello` `dice` `roll` `magic8`

Both also give forecasts: `snow` for the snow forecast, `wind` for the wind
forecast and `rain` for the rain forecast.

### Aspen Bot

Every command starts with `!`:

`!ping` `!help` `!about` `!status` `!uptime` `!version` `!test` `!signal` `!path`
`!mt` `!neighbors` `!find-path` `!air` `!calc` `!convert` `!roll` `!choose`

By direct message, it also keeps private notes (`!remember` `!recall` `!notes`
`!forget`) and sends reminders (`!remind` `!reminders` `!cancel`).

Each channel Aspen Bot has joined has a shared [notice board](aspen-bot.md#notice-board). Call the bot by name to use it, for
example `!@a board list`. `find-best-path` needs the name on channels too. To
avoid setting off other bots, use the name with any command, for example `!@a ping`.

See **[Aspen Bot & Room](aspen-bot.md)** for every command with examples, and how to join
**Aspen Room** (public password `hello`).


### RMC Bot

RMC Bot is a **private bot**. It answers only on the private `TUSW` and `INFO` channels, and on
demand by **direct message** (DM). If you're not on those channels, open RMC Bot in your contacts
and send it a direct message.

It has the same commands as [Aspen Bot](aspen-bot.md#commands), and every command starts with `!`,
for example `!ping`, `!help`, `!test`, `!signal` or `!path`.

To call RMC Bot by name on its channels, use its short name `!@r` (or `!@rmc`), for example
`!@r ping` or `!@r board list`. That way only RMC Bot answers. RMC Bot and Aspen Bot are linked by the [Aspen ↔ RMC Bridge](#aspen-rmc-bridge-experimental).


### YYC Mesh uBBS

A bulletin board system many people can use at once, by **direct message**: **rooms** for group messages and **mail** for private messages between users. Send `help`, then
`register yourusername yourpassword` (password at least 8 characters) the first time, or
`login yourusername yourpassword` after that. Once you're in, send `h` for the commands:

`K` list rooms · `C` change room · `N` new messages · `E` enter message · `G` next unread ·
`M` mail · `W` who's online · `Q` log out

In MeshCore its contact name is **YYC Mesh Universal BBS**; send a flood advert (it may take more
than one try) until you make your first successful connection. The board is also reachable from the YYC Custom Mesh as YYC Mesh Universal BBS
(uBBS), with the same accounts and the same content. Full guide: **[YYC Mesh uBBS](yyc-mesh-ubbs.md)**.

### Tips

- `test` and `ping` trigger every bot that hears the command, so they are a quick
  way to check which bots are in range. Aspen Bot needs `!test` or `!ping`.
- `path` shows the route your message took through the MeshCore repeaters.

## Aspen ↔ RMC Bridge (experimental)

**Aspen** (Aspen Woods, SW Calgary) and **RMC** (Bearspaw, NW Calgary) are two MeshCore nodes
about 15 km apart. They hear each other over the air when the radio path allows, and they're
also linked by a private, encrypted internet connection that acts as a backup path.

!!! info "A custom add-on, still experimental"
    The bridge is not part of MeshCore or the Aspen firmware. It's a separate add-on we wrote
    ourselves after the nodes were set up, and it's still an experiment: expect changes, and
    the odd hiccup.

**Why try this?** Alberta is big, and many places are too far from Calgary for any chain of
repeaters to reach yet: remote areas like Waterton Lakes National Park, mountain and foothills
towns, ranches and rural communities. If a bridge like this works well, one node with an internet
connection (even satellite internet) could join a remote local mesh to the Calgary mesh. People
there could reach Calgary, and Calgary could reach them, while their local chat still travels by
radio. It could also link mesh "islands" until enough repeaters are built to join them over the
air. Aspen ↔ RMC is the first small test of that idea.

**Radio first, internet only for what's missed.** When one node hears a channel message, the
bridge waits a few seconds. If the other node has already heard that message over the air,
nothing more happens. Only a message the other side missed is passed over the internet and
sent out there. Messages aren't doubled, and the bridge only adds airtime where the radio path
didn't make it.

**What it carries:**

- **Channel messages**, but only the ones the other side missed over the air.
- **Adverts** from Aspen's and RMC's own nodes (bot, room, repeater and companion), on the same rule.
- **Direct messages, room messages, logins and telemetry** to or from Aspen's and RMC's own nodes.
  You can message RMC Bot or log in to RMC Room from the Aspen Woods side, and the other way round.

**What it isn't for:** direct messages and logins between other people. Those travel the usual
way, over the air from repeater to repeater, and arrive if there are enough repeaters in
between. Sending them over the internet isn't the bridge's job.

**Built to be a good neighbour:**

- Messages stay encrypted end to end; the bridge never holds anyone's private keys.
- Traffic over it is capped each way, so it can't flood the mesh.
- To the mesh, the bridge works like one more hop, so replies find their way back.

**What you might notice:**

- A message from the other area may show a longer path, or arrive a few seconds later than usual.
- When you send a direct message to a bot through the bridge, your app may show "not delivered"
  even though the bot answers.

!!! warning "Best-effort only"
    The bridge depends on internet at both sites and can go down at any time. Never count on it
    for an emergency. In an emergency, call 911.

**It's an experiment.** We want it to help the mesh, not crowd it. If you notice duplicates,
extra traffic or anything odd, tell us in the
[Mesh Calgary Telegram](https://t.me/meshtcalgary){ target="_blank" rel="noopener" } or the
[Calgary MeshCore Discord](https://discord.com/invite/CznDhsRWnJ){ target="_blank" rel="noopener" }.
