# Aspen Bot & Room

**Aspen** is a Calgary MeshCore node that does several jobs on one small radio
(a XIAO ESP32-S3 with a Wio SX1262). It runs
[MeshCore Aspen](https://ve6slp.ca/projects/meshcore/){ target="_blank" rel="noopener" },
firmware by VE6SLP.

| Name on the mesh | What it is | What you do with it |
|---|---|---|
| 🍃 **Aspen Bot** | Command bot | Send it commands that start with `!` |
| 💬 **Aspen Room** | Room server | Log in with the password `hello` to read and post messages |
| 📡 **Aspen Repeater** | Repeater | Nothing: it passes mesh traffic along |
| 👂 **Aspen Observer** | Observer | Nothing: it reports what it hears to the [meshcore.ca live map](https://live.meshcore.ca/){ target="_blank" rel="noopener" } |

Your radio needs the [Calgary settings](configuration.md) to reach any of them.

## How Aspen Bot answers

- **Every command starts with `!`**, for example `!ping`. Without the `!`, Aspen Bot
  stays quiet.
- **On channels:** it listens on `#bot` and `#test`, and replies on the same channel.
- **By direct message:** it replies only to you. Notes and reminders work only this way.
- **Not on Public:** it does not answer there.
- **To call Aspen Bot by name** on a channel, add its short name: `!@a ping`. The longer
  `!@aspen ping` does the same. Keep the `!` at the front, because `@a ping` without it
  gets no answer.
- **Two commands** on channels always need the name: the [notice board](#notice-board)
  and `find-best-path`. By direct message, you never need it.

Other bots on `#bot` and `#test` may answer the same command, so you can get more than
one reply. To hear from Aspen Bot, call it by name, for example `!@a ping`, or send it a
direct message.

### Send it a direct message

1. Wait for **Aspen Bot** to appear in your MeshCore contacts. It shows up after your
   radio hears its advert.
2. Send your own advert, so the bot knows how to reply to you.
3. Open **Aspen Bot** and send `!ping`. It answers `Pong`.

## Commands

These work on `#bot`, on `#test` and by direct message.

!!! tip "Want only Aspen Bot to answer?"

    A plain command such as `!ping` can set off other bots on the channel too. Add Aspen's
    short name after the `!`, and the Telekom bot stays quiet:

    `!@a help` `!@a about` `!@a air` `!@a calc` `!@a choose` `!@a convert` `!@a find-path`
    `!@a mt` `!@a neighbors` `!@a path` `!@a ping` `!@a roll` `!@a signal` `!@a status`
    `!@a test` `!@a trace` `!@a uptime` `!@a version` `!@a board list`

    `!@aspen` works the same way, for example `!@aspen ping`.

### Check the bot

| Command | What you get |
|---|---|
| `!ping` | `Pong` |
| `!help` | The list of commands, in one message |
| `!help ping` | How to use one command |
| `!about` | A short introduction |
| `!status` | Whether it is working normally |
| `!uptime` | How long it has been running |
| `!version` | Its firmware version |

### Check your signal and route

| Command | What you get |
|---|---|
| `!test` | How your message arrived, its route and its signal |
| `!signal` | How well Aspen heard you |
| `!path` | The repeaters your message went through |
| `!mt 5` | Listens for 5 seconds and lists each different route your message took (1 to 30 seconds) |
| `!trace` | Tests the route your message took and shows the signal at each step |
| `!neighbors` | Nodes Aspen has heard (American spelling, no "u") |
| `!find-path a1b2` | Looks for a route to a node, using the first characters of its public key |
| `!@a find-best-path a1b2` | Tests up to 3 routes to a node and compares them. It can take up to 5 minutes. By direct message, send `!find-best-path a1b2` |
| `!air` | Whether Aspen's radio is busy, and how many messages it has sent |

For `find-path` and `find-best-path`, replace `a1b2` with the start of the node's public
key. See [Testing the route to a repeater](#testing-the-route-to-a-repeater).

### Testing the route to a repeater

`find-best-path` needs to know **which repeater** to test, so add the first few
characters of its public key. For example, for a repeater whose key starts with `d2`:

```text
!@a find-best-path d2
```

If you leave them out, Aspen replies `prefix: required argument missing`.

**To find the characters:**

1. In the MeshCore app, open the repeater in your contacts.
2. Look at its **public key**, a long string of numbers and the letters `a` to `f`.
   `!neighbors` also shows the start of it, after the node's name.
3. Use the first 4 characters, such as `a1b2`. Two can be enough, but if several nodes
   match, Aspen asks for more.

**Good to know:**

- **Aspen must already know the repeater.** It needs to have heard its advert. If it
  hasn't, send an advert from the repeater and try again.
- **It can take up to 5 minutes.** Aspen tries up to 3 routes, twice each, then reports
  which one worked best.
- **A private repeater may not answer.** Aspen logs in as a guest, so the test may fail
  if the repeater has a guest password.
- **`!find-path` is quicker.** `!find-path a1b2` looks for just one route and doesn't
  need Aspen's name.

### Reading an `!mt` reply

`!mt 5` listens for 5 seconds and lists every way your message reached Aspen. For
example:

```text
[q:0f] Your message reached me 8 ways: direct | 6d | 29 | b3 | be | 53 | 1c | 33
```

- **`direct`** means Aspen heard your radio itself, with no repeater.
- **`6d`** means it came through one repeater, whose public key starts with `6d`.
- **`6d,29`** would mean it came through two repeaters, one after the other.

### Reading a `!neighbors` reply

`!neighbors` lists nodes whose adverts Aspen has heard, newest first, one per reply.
They can be far away, not only next to Aspen. For example:

```text
[q:0f] 1 of 8: Haysboro (key f55e4b9b), heard 1 minute ago, through 2 repeaters. Next: !neighbors 2
```

| Part | Meaning |
|---|---|
| `[q:0f]` | A tag Aspen adds to channel replies; ignore it |
| `1 of 8` | Number 1 of 8 in the list |
| `Haysboro (key f55e4b9b)` | The node's name and the start of its public key |
| `heard 1 minute ago` | When Aspen last heard its advert |
| `through 2 repeaters` | How the advert reached Aspen; `direct` means no repeaters |
| `Next: !neighbors 2` | Send this to see the next one |

To see the whole list, ask by direct message so you don't fill the channel.

### Tools and fun

| Command | What you get |
|---|---|
| `!calc (2+3)*4` | A calculator: `(2+3)*4 = 20` |
| `!convert 10 km mi` | Unit conversion |
| `!roll 2d6` | Dice; `!roll` alone rolls one six-sided die |

To let the bot decide for you, separate 2 to 8 choices with `|`:

```text
!choose pizza|sushi|tacos
```

`!convert` knows these units. Capitals matter:

- **Temperature:** `C` `F` `K`
- **Distance:** `mm` `cm` `m` `km` `in` `ft` `yd` `mi` `nmi`
- **Weight:** `mg` `g` `kg` `oz` `lb`
- **Speed:** `m/s` `km/h` `mph` `kn` `ft/s`
- **Time:** `ms` `s` `min` `h` `d` `wk`

## Private notes

By **direct message only**. Each person has their own notes, and they are still there
after the bot restarts.

| Command | What it does |
|---|---|
| `!remember net Tuesday 8pm` | Saves a note called `net` |
| `!recall net` | Reads it back |
| `!notes` | Lists your notes |
| `!forget net` | Deletes it |

The first word is the note's name, and the rest is the note, up to 120 characters.
Notes are stored on the node, so do not save passwords or channel keys.

## Reminders

By **direct message only**.

| Command | What it does |
|---|---|
| `!remind 10m check antenna` | Reminds you in 10 minutes. Use `s`, `m` or `h`, up to 24 hours |
| `!reminders` | Lists your reminders and their ID numbers |
| `!cancel ID` | Cancels the one with that ID |

You can have 2 reminders waiting at a time.

!!! warning "Don't rely on reminders for anything important"

    Aspen Bot sends each reminder only once, and only if it knows a recent route to
    you. If it has not heard from you for a while, the reminder may not arrive.

## Notice board

`#bot` and `#test` each have a small notice board that anyone on the channel can use.
Call the bot by name with `!@a`:

| Command | What it does |
|---|---|
| `!@a board put net Tuesday 8pm` | Posts a notice called `net` |
| `!@a board get net` | Reads it |
| `!@a board list` | Lists the notices |
| `!@a board delete net` | Removes it |

`!@a board` on its own is incomplete, so always add `put`, `get`, `list` or `delete`.

Each board holds up to 8 notices.

!!! note "The board is public"

    Anyone on the channel can read, change or delete any notice, so don't post
    anything private.

## Aspen Room

A room keeps its messages, so you can catch up on what you missed while your radio was
off or out of range. Everyone is welcome: the public password is **`hello`**.

1. Wait for **Aspen Room** to appear in your MeshCore contacts, after your radio hears
   its advert.
2. Open it and choose to log in.
3. Enter the password `hello`, all lowercase.
4. Once you are in, read the recent messages and post your own.

Aspen Room is for messages between people. Send commands to **Aspen Bot** instead.

## Weather and more

Aspen Bot does not do weather, sports or jokes. The other
[YYC Mesh Bots](yyc-mesh-bots.md#meshcore-bot-commands) do: for example, send
`wx Calgary`, without the `!`, on `#bot`.

## If something doesn't work

- Check that the command starts with `!`.
- If the reply says **target required**, it is one of two things:
    - **The command needs the bot's name on a channel.** Use `!@a` for the
      [notice board](#notice-board) and `find-best-path`, or send the command by direct
      message.
    - **The spelling is wrong.** For example, use `!neighbors`, not `!neighbours`.
- If the reply says **required argument missing**, the command needs something after it.
  Send `!help` and the command's name, for example `!help find-best-path`.
- Check your radio against the [Calgary settings](configuration.md).
- For direct messages, send your advert and try again.
- Send `!ping` on `#test`. If other bots answer but Aspen does not, you may be out of its
  range.
