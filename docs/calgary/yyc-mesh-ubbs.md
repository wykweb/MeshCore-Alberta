# YYC Mesh uBBS

**YYC Mesh uBBS** is a bulletin board system (BBS) on the Calgary MeshCore network. Like an
old-school dial-up BBS, many users can use it at the same time, all by sending short text
commands from your MeshCore app:

- **Rooms** are for group messages: everyone in a room can read and post.
- **Mail** is for private messages from one user to another.
- **Who's online** shows who else is logged in right now.

It has a sister board on the YYC Custom Mesh network called **YYC Mesh Universal BBS (uBBS)**.
**The same username and password work on both.**

!!! note "Commands are not case-sensitive"
    `H` and `h` do the same thing, and so do `REGISTER` and `register`.

---

## Getting started

### 1. Say hello

Find **YYC Mesh uBBS** in your MeshCore contacts and send it a direct message:

```
help
```

It replies with how to get in:

```
REGISTER user password or LOGIN user password (omit password to be prompted)
```

### 2. Register (first time only)

Choose a username and a password of **at least 8 characters**, then send:

```
register yourusername yourpassword
```

| If you see… | It means… |
|---|---|
| `Error: Password must be at least 8 characters. Not Registered.` | Pick a longer password and try again. |
| `Error: 'yourusername' is taken. Try: login yourusername password` | That username already exists. If it's yours from before, log in instead; if not, choose another name. |

!!! tip "Used the BBS before?"
    You can't register the same username twice. If you were a user in the past, just
    [log in](#3-log-in) with your existing username and password.

### 3. Log in

```
login yourusername yourpassword
```

Send it and wait a moment for the reply. You can also leave the password out
(`login yourusername`) and the BBS will ask you for it.

When it works, you'll see:

```
Welcome, yourusername. Type 'H' for commands.
```

---

## Commands

Once you're logged in, send `h` (or `H`) at any time to see the list of commands.

| Command | What it does |
|---|---|
| `H` | Show the list of commands |
| `K` | List the rooms (group conversations) |
| `C` | Change to another room |
| `N` | Show new messages in the room |
| `E` | Enter (write) a message to the room, for everyone in it |
| `G` | Go to the next unread message |
| `M` | Go to your mail: private messages between you and another user |
| `W` | Who's online |
| `Q` | Log out |

---

## Tips

- **Be patient.** Mesh replies can take a few seconds, especially over several repeaters.
  Wait for an answer before sending the next command.
- **Use a direct message**, not a channel, so the BBS sees your commands and your password
  stays between you and the board.
- **Choose a password you don't use anywhere else.** Mesh messages travel through other
  people's repeaters, so treat the BBS password as low-security.
- **Same account on both networks.** Your YYC Mesh uBBS username and password also work on
  YYC Mesh Universal BBS (uBBS) on the YYC Custom Mesh. See [Mesh Channels](mesh-channels.md)
  for that network's settings.
- **Log out with `Q`** when you're done.

See the other [YYC Mesh Bots](yyc-mesh-bots.md) for weather, signal tests and more.
