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

!!! note "Where to find Aspen Bot and its notice boards"

    Both are available on these eight channels:

    `#bot` `#test` `#yyc` `#calgary` `#chat` `#weather` `#news` `#emergency`

    **Not an emergency service: in an emergency, call 911.**

    On `#bot` and `#test`, plain commands such as `!ping` work. On the others, use the bot's
    name: `!@a ping` or `!@aspen ping`. Notice boards always need the name. Add the channel
    to your radio first; see [Mesh Channels](mesh-channels.md).

## How Aspen Bot answers

- **Every command starts with `!`**, for example `!ping`. Without the `!`, Aspen Bot
  stays quiet.
- **On channels:** it replies on the same channel you use:

    | Channels | How to call it |
    |---|---|
    | `#bot` `#test` | `!ping` or `!@a ping` |
    | `#yyc` `#calgary` `#chat` `#weather` `#news` `#emergency` | Only by name: `!@a ping` |

- **By direct message:** it replies only to you. Notes and reminders work only this way.
- **Not on Public:** it does not answer there.
- **To call Aspen Bot by name** on a channel, add its short name: `!@a ping`. The longer
  `!@aspen ping` does the same. Keep the `!` at the front, because `@a ping` without it
  gets no answer.
- **Two commands** need the name on every channel: the [notice board](#notice-board)
  and `find-best-path`. By direct message, you never need it.

Other bots on `#bot` and `#test` may answer the same command, so you can get more than
one reply. To hear from Aspen Bot, call it by name, for example `!@a ping`, or send it a
direct message.

### Send it a direct message

1. Wait for **Aspen Bot** to appear in your MeshCore contacts. It shows up after your
   radio hears its advert.
2. Send your own advert, so the bot knows how to reply to you.
3. Open **Aspen Bot** and send `!ping`. It answers `Pong`.

### Why direct messages are often better

We encourage you to use direct messages for most things:

- **Only Aspen Bot answers.** Other bots don't see your command.
- **Only you get the answer,** so you can try things without filling a channel.
- **Shorter to type.** You never need `!@a`.
- **You get more.** Private notes and reminders work only this way.

| By direct message you can | Example |
|---|---|
| See all the commands | `!help` |
| Check your signal and route | `!test` `!signal` `!path` |
| See who Aspen has heard, one after another | `!neighbors`, then `!neighbors 2` |
| Test the route to a repeater | `!find-path a1b2` or `!find-best-path a1b2` |
| Save a [private note](#private-notes) | `!remember net Tuesday 8pm` |
| Read it back, or list them all | `!recall net` or `!notes` |
| Set a [reminder](#reminders) | `!remind 10m check antenna` |
| Do a sum, convert units, roll dice or let it choose | `!calc 5*12` `!convert 10 km mi` `!roll` <code>!choose tea&#124;coffee</code> |

The one thing that does **not** work by direct message is the
[notice board](#notice-board), because each board belongs to a channel.

## Commands

These work on `#bot`, on `#test` and by direct message. On the
[other channels](#how-aspen-bot-answers), start with `!@a`, for example `!@a ping`.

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

## Private notes or notice board?

Aspen Bot can save two kinds of messages. They look alike but work differently:

- **Private notes work only by direct message.**
- **The notice board works only on channels.**

| | Private notes | Notice board |
|---|---|---|
| **What it is for** | Your own reminders to yourself | Messages for everyone on a channel |
| **Where it works** | Direct message to Aspen Bot only | [Eight channels](#how-aspen-bot-answers), not direct message |
| **Who can read it** | Only you, by asking the bot | Anyone on that channel |
| **Save** | `!remember net Tuesday 8pm` | `!@a board put net Tuesday 8pm` |
| **Read** | `!recall net` | `!@a board get net` |
| **List** | `!notes` | `!@a board list` |
| **Delete** | `!forget net` | `!@a board delete net` |

### Do they show up by themselves?

**No.** Someone has to send a command to read a note or a notice. Aspen Bot never posts them
on its own.

On a channel, everyone can still see the messages as they are sent:

- **When you post a notice,** everyone on the channel sees your command, including the text,
  and Aspen's `Saved board entry` reply.
- **When someone reads a notice,** Aspen answers on the channel, so everyone sees the answer,
  not only the person who asked.

The board is most useful for people who come along later and missed the first message.

### How to read them, step by step

**On a channel: the notice board**

1. Ask for the list:

    ```text
    !@aspen board list
    ```

    Aspen answers with the **names** in brackets, and how to read one:

    ```text
    Board (1): [christmas]. To read one: !@a board get christmas
    ```

2. To read the message, send `get` and the name, **without the brackets**:

    ```text
    !@aspen board get christmas
    ```

    Aspen answers with the message:

    ```text
    Merry Christmas YYC Meshcore!
    ```

**If there is more than one,** read them one at a time. There is no command to read them all
together. For example, if the list says:

```text
Board (3): [christmas] [meetup] [net]. To read one: !@a board get christmas
```

send one command for each name, and wait for the answer before sending the next:

| Send | To read |
|---|---|
| `!@aspen board get christmas` | The first notice |
| `!@aspen board get meetup` | The second notice |
| `!@aspen board get net` | The third notice |

`!@a` works too, and is shorter: `!@a board get christmas`.

**By direct message: your private notes**

It works the same way, without the bot's name:

1. Send `!notes`. Aspen answers with the names, such as
   `Notes (2): [antenna] [net]. To read one: !recall antenna`.
2. Send `!recall antenna` to read the first, then `!recall net` to read the second.

### Which one should I use?

| You want to | Use |
|---|---|
| Remember something yourself, such as a repeater setting | A [private note](#private-notes) |
| Tell a channel about a net or a meetup | The [notice board](#notice-board) |
| Reach everyone on a channel right now | A normal message on the channel |
| Be told something at a certain time | A [reminder](#reminders): the only one Aspen sends by itself, and only to you |

!!! warning "Don't send private notes on a channel"

    If you send `!remember` on a channel, Aspen does not save it, and everyone there sees what
    you typed. Open **Aspen Bot** in your contacts first, and send it there.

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

    Aspen Bot sends each reminder only once. It arrives only if Aspen has internet, to know
    the correct time, and has heard from you by direct message in the last 10 minutes or so.
    For a longer reminder, sending Aspen Bot a `!ping` by direct message a few minutes before
    it is due improves the chances.

## Notice board

The notice board is a place to leave short messages for everyone on a channel, such as net
times, meetups or a repeater that is down. A notice stays until someone removes it, so
people can read it hours or days later.

**It works on the eight channels Aspen Bot has joined:** `#bot` `#test` `#yyc` `#calgary`
`#chat` `#weather` `#news` `#emergency`. It does not work on other channels or by direct
message.

**Each channel has its own board**, so a notice posted on `#yyc` does not show on `#bot`.

!!! note "How to read a board on any of these channels"

    Open the channel whose board you want, and send your message **there**. It takes two
    steps, and they are the same on all eight channels.

    **1. See what is posted.** For example, on `#yyc`:

    `!@a board list`

    Aspen answers with the names, such as
    `Board (2): [christmas] [net]. To read one: !@a board get christmas`.

    **2. Read one.** Use a name from the list, without the brackets:

    `!@a board get christmas`

    Aspen answers `Merry Christmas YYC Meshcore!`

    | To read the board on | Send this on that channel |
    |---|---|
    | `#yyc` | `!@a board list`, then `!@a board get christmas` |
    | `#calgary` | `!@a board list`, then `!@a board get net` |
    | `#news` | `!@a board list`, then `!@a board get meetup` |

    `christmas`, `net` and `meetup` are only examples. If Aspen answers `No board entries yet`,
    nothing is posted on that channel yet. You cannot read the `#yyc` board from `#bot`.

### Board commands

Start every board command with `!@a board`, or `!@aspen board` if you prefer:

| Command | What it does |
|---|---|
| `!@a board list` | Shows the names of all notices |
| `!@a board get NAME` | Reads one notice |
| `!@a board put NAME TEXT` | Posts a notice, or replaces the one with that name |
| `!@a board delete NAME` | Removes a notice |

### Try it: post a notice

1. **See what is there.** Send `!@a board list`. If the board is empty, Aspen answers:

    ```text
    No board entries yet. To post one: !@a board put NAME TEXT
    ```

2. **Post a notice.** The first word after `put` is its name. Everything after that is the
   message:

    ```text
    !@a board put net Tuesday 8pm, all welcome
    ```

    Aspen answers `Saved board entry net`.

3. **Check the list.** Send `!@a board list` again:

    ```text
    Board (1): [net]. To read one: !@a board get net
    ```

    The number is how many notices there are, and the names are in brackets.

4. **Read it.** Send `!@a board get net`, without the brackets:

    ```text
    Tuesday 8pm, all welcome
    ```

5. **Remove it when it is over.** Send `!@a board delete net`. Aspen answers
   `Deleted board entry net`.

To **change** a notice, post it again with the same name. The new text replaces the old.

### Example: the same notice on several channels

There is no single command that posts to all the boards. To put up a Christmas greeting
everywhere, send this command **once on each channel**:

```text
!@a board put christmas Merry Christmas YYC Meshcore!
```

Send it on `#bot`, `#test`, `#yyc`, `#calgary`, `#chat`, `#weather` and `#news`. Leave
`#emergency` clear for [real situations](#using-aspen-on-emergency). Wait for
`Saved board entry christmas` before moving on to the next one.

Anyone on those channels can then read it with:

```text
!@a board get christmas
```

After the holidays, send `!@a board delete christmas` on each channel.

!!! note "`!@a` or `!@aspen`: both work"

    They are two names for the same bot, so this does exactly the same:

    `!@aspen board put christmas Merry Christmas YYC Meshcore!`

    You can mix them. If you post with `!@aspen`, someone else can read it with
    `!@a board get christmas`. Capitals in the name don't matter, so `!@Aspen` works too.
    Keep the `!` at the front, with no space between `!@` and the name.

!!! tip "A notice waits to be read"

    Aspen Bot does not announce new notices. People see one only when they ask for it. To
    greet everyone right away, post a normal message on the channel too.

### Board limits

- Each board holds up to **8 notices**, and Aspen can store 32 saved items in total,
  including everyone's private notes. When it is full, Aspen answers
  `KV capacity exhausted`. Delete an old notice, then try again.
- A name is **one word**, up to 26 characters. Use `field-day`, not `field day`.
- A message can be up to 120 characters.
- If you see `No board entry`, check the name with `!@a board list`.
- If you see `required argument missing`, a word is missing. `!@a board` on its own is not
  enough, so add `list`, `get`, `put` or `delete`.

!!! warning "The board is public"

    Anyone on the channel can read, replace or delete any notice, and the board does not
    show who posted it. Don't post anything private, and add your call sign or name if
    people need to know who it is from.

## Using Aspen on #emergency

!!! danger "In danger? Call 911 first"

    **Not an emergency service: in an emergency, call 911.**

    Aspen Bot is a hobby radio tool. Nobody watches `#emergency` around the clock, and Aspen
    **cannot call 911, sound an alarm or alert anyone**. If you can't get through by phone, ask
    for help on the channel in plain words. Don't wait for a bot.

Aspen can help neighbours stay organized when phones or internet are down, for example in a
long power cut. The commands in this section work over the radio, so they don't need internet.

On `#emergency`, always use its name:

| You want to | Send this on `#emergency` |
|---|---|
| Check that your radio gets through | `!@a test` |
| See every route your message took | `!@a mt 5` |
| See what is posted | `!@a board list` |
| Read the latest situation | `!@a board get status` |
| Say you are safe | `!@a board put ok-ann Safe at home, 7pm` |
| See who is safe | `!@a board list ok` |

These notices are there **only if someone has posted them**.

### Ask for help

Write a normal message, not a command. Say what is wrong, where, how many people, and what you
need:

```text
HELP: car in ditch, Hwy 22 north of Cochrane, 2 people, 1 hurt. Need 911 called. Ann
```

Someone who still has a phone can make the call for you. Wait until a person answers. A reply
from a bot does **not** mean that help is coming.

### Keep one status notice

People who turn on their radio later have missed the earlier messages. A notice called `status`
lets them catch up:

```text
!@a board put status Power out in Beltline since 6pm. Checked 7pm. Next update 8pm. Ann
```

- Agree on **one person** to update it. Posting it again replaces the old text.
- Always add the **time and your name**. The board does not show who posted, or when.
- Post a normal message too, because Aspen does not announce new notices.

### Check in as safe

Start the name with `ok-`, then add your own name:

```text
!@a board put ok-ann Safe at home, 7pm
```

Anyone can then list only the check-ins:

```text
!@a board list ok
```

Use one check-in for a whole household or group, because the board holds only **8 notices**.
For more people, use [Aspen Room](#aspen-room).

### Other notices that help

| Notice | Example |
|---|---|
| Useful phone numbers | `!@a board put numbers Danger to life: 911. City: 311. Health advice: 811. Community help: 211` |
| A meeting place | `!@a board put meet Community hall, open until 10pm. Ann, 7pm` |

### Which tool for what?

| Tool | Good for | Not for |
|---|---|---|
| Normal message | Asking for help, urgent news | People who tune in later |
| Notice board | Status, check-ins, meeting place | Alerts: it only answers when asked |
| [Aspen Room](#aspen-room) (password `hello`) | Longer conversations people can catch up on | Urgent calls for help |
| [Private notes](#private-notes) | Your own list, such as `!remember kit Radio, power bank, cable` | Sharing with others |
| [Reminders](#reminders) | Small everyday things | **Safety check-ins.** They need internet and may not arrive |

### Before you rely on it

- **Practise on `#test` first,** with `!@a test` and `!@a board list`. Keep `#emergency` clear
  for real situations.
- **Aspen is one small radio.** If it loses power or you are out of its range, it won't answer.
  Your messages can still reach other people nearby.
- **Everyone can read it.** Don't post your full address, that your home is empty, or someone's
  medical details.
- **Anyone can change or delete a notice.** Check important news with a second source.
- **Tidy up afterwards.** Delete old notices, for example `!@a board delete status`.
- **Keep your radio and phone charged,** with a power bank in your emergency kit.

## Aspen Room

A room keeps its messages, so you can catch up on what you missed while your radio was
off or out of range. Everyone is welcome: the public password is **`hello`**.

1. Wait for **Aspen Room** to appear in your MeshCore contacts, after your radio hears
   its advert.
2. Open it and choose to log in.
3. Enter the password `hello`, all lowercase.
4. Once you are in, read the recent messages and post your own.

Aspen Room is for messages between people. Send commands to **Aspen Bot** instead.

## Aspen ↔ RMC Bridge (experimental)

Aspen has a sister node, **RMC Bot** in Bearspaw: a private bot with the same commands, on the
private `TUSW` and `INFO` channels and by direct message. See
[YYC Mesh Bots](yyc-mesh-bots.md#rmc-bot).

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

## Weather and more

Aspen Bot does not do weather, sports or jokes. The other
[YYC Mesh Bots](yyc-mesh-bots.md#meshcore-bot-commands) do: for example, send
`wx Calgary`, without the `!`, on `#bot`.

## If something doesn't work

- Check that the command starts with `!`.
- On channels other than `#bot` and `#test`, use its name: `!@a ping`, not `!ping`.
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
