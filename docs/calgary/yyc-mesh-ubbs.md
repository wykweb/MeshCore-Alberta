# YYC Mesh uBBS

**YYC Mesh uBBS** is a bulletin board system (BBS) on the Calgary MeshCore network. Like an
old-school dial-up BBS, many users can use it at the same time, all by sending short text
commands from your MeshCore app:

- **Rooms** are for group messages: everyone in a room can read and post.
- **Mail** is for private messages from one user to another.
- **Who's online** shows who else is logged in right now.

The board is also reachable from the YYC Custom Mesh network, where its name is
**YYC Mesh Universal BBS (uBBS)**. **The same username and password work on both networks, and
the same content is visible from both.**

In MeshCore, the board's contact name is **YYC Mesh Universal BBS** (the same as its long name on
the YYC Custom Mesh).

!!! note "Commands are not case-sensitive"
    `H` and `h` do the same thing, and so do `REGISTER` and `register`.

Below is the quick start. For every command in detail, see the [full guide](#full-guide) further down.

---

## Getting started

### 1. Say hello

Find **YYC Mesh Universal BBS** in your MeshCore contacts, send a **flood advert** (only needed
until making your first successful connection) and send it a direct message:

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

!!! tip "If it stops answering"
    If your session goes unresponsive, send `cancel`, wait a few moments and try again.
    If the trouble continues, send `Q` to log out, wait a few moments and log back in.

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
- **Same account on both networks.** Your username and password work on MeshCore and on the
  YYC Custom Mesh, and you see the same rooms and mail from both. See
  [Mesh Channels](mesh-channels.md) for the YYC Custom Mesh settings.
- **If it stops answering,** send `cancel`, wait a few moments and try again. If that doesn't
  help, send `Q` to log out, wait, and log back in.
- **Log out with `Q`** when you're done.

See the other [YYC Mesh Bots](yyc-mesh-bots.md) for weather, signal tests and more.

---

## Full guide

A more detailed guide that follows the same order as the official
[Supply Drop BBS user guide](https://supplydrop.meshamerica.com/USER_GUIDE.html){ target="_blank" rel="noopener" }. Each section links to
the matching part of that guide.

### 1. What is YYC Mesh uBBS?

YYC Mesh uBBS runs **[Supply Drop BBS](https://supplydrop.meshamerica.com/){ target="_blank" rel="noopener" }**,
an open-source text BBS from Mesh America built for LoRa mesh radio. See the top of this page for
what it does: rooms for group messages, mail for private messages, and who's online.

*More in the official guide: [1. What is Supply Drop BBS?](https://supplydrop.meshamerica.com/USER_GUIDE.html#1-what-is-supply-drop-bbs){ target="_blank" rel="noopener" }*

### 2. Connecting

Find **YYC Mesh Universal BBS** in your MeshCore contacts. Send a **flood advert** so the board can
find its way back to you; it may take more than one try, and it's only needed until you make your
first successful connection. Then send it a
**direct message** (not a channel message):

```
help
```

It replies with how to get in:

```
REGISTER user password or LOGIN user password (omit password to be prompted)
```

On the YYC Custom Mesh, send the same direct message to **YYC Mesh Universal BBS (uBBS)**. It's
the same board, with the same accounts and content.

*More in the official guide: [2. Connecting](https://supplydrop.meshamerica.com/USER_GUIDE.html#2-connecting){ target="_blank" rel="noopener" }*

### 3. Creating an account

Choose a username (3 to 32 letters, numbers, `-` or `_`) and a password of **at least
8 characters**, then send:

```
register yourusername yourpassword
```

| If you see… | It means… |
|---|---|
| `Error: Password must be at least 8 characters. Not Registered.` | Pick a longer password and try again. |
| `Error: 'yourusername' is taken. Try: login yourusername password` | That username already exists. If it's yours from before, log in instead; if not, choose another name. |

!!! warning "Keep your password off the air"
    Sending `register yourusername yourpassword` in one message is quick, but the password travels
    over the air. To keep it out of that first message, send only `register yourusername`; the BBS
    then asks for your password and asks you to confirm it.

!!! tip "Used the BBS before?"
    You can't register the same username twice. If you were a user in the past, just
    [log in](#4-logging-in-and-out) with your existing username and password.

*More in the official guide: [3. Creating an account](https://supplydrop.meshamerica.com/USER_GUIDE.html#3-creating-an-account){ target="_blank" rel="noopener" }*

### 4. Logging in and out

```
login yourusername yourpassword
```

Send it and wait a moment for the reply. You can also leave the password out
(`login yourusername`) and the BBS will ask you for it. When it works, you'll see:

```
Welcome, yourusername. Type 'H' for commands.
```

- Three wrong passwords cancel the login. Send `login` again to retry.
- `cancel` stops a register or login part-way.
- Send `Q` to **log out** when you're done.
- If your session goes unresponsive, send `cancel`, wait a few moments and try again. If the
  trouble continues, send `Q` to log out, wait a few moments and log back in.

*More in the official guide: [4. Logging in and out](https://supplydrop.meshamerica.com/USER_GUIDE.html#4-logging-in-and-out){ target="_blank" rel="noopener" }*

### 5. Your account status

Send `WHOAMI` to see your username and account level. Depending on how the board is set up, a new
account can start as **unvalidated** until a moderator (an Aide or the Sysop) approves it. If some
commands don't work yet, give it a little time.

*More in the official guide: [5. Your account status](https://supplydrop.meshamerica.com/USER_GUIDE.html#5-your-account-status){ target="_blank" rel="noopener" }*

### 6. Getting help

| Send | To get |
|---|---|
| `H` | Quick help |
| `H all` | The list of help topics |
| `H` and a command | Help for that command, for example `H E` |

*More in the official guide: [6. Getting help](https://supplydrop.meshamerica.com/USER_GUIDE.html#6-getting-help){ target="_blank" rel="noopener" }*

### 7. Rooms

Rooms are group conversations. Everyone in a room sees what's posted there.

| Send | To |
|---|---|
| `K` | List the rooms, with how many unread messages each has |
| `C` and a room name or number | Change room, for example `C Lobby` or `C 2` |
| `G` | Read what's unread here, or go to the next room with unread messages |

*More in the official guide: [7. Rooms](https://supplydrop.meshamerica.com/USER_GUIDE.html#7-rooms){ target="_blank" rel="noopener" }*

### 8. Reading messages

| Send | To |
|---|---|
| `N` | Read new messages in the room, 5 at a time |
| `R` | Read the newest messages first |
| `F` | Read from the oldest message forward |
| `S` | Scan a short preview of each message |

*More in the official guide: [8. Reading messages](https://supplydrop.meshamerica.com/USER_GUIDE.html#8-reading-messages){ target="_blank" rel="noopener" }*

### 9. Writing messages

Posting takes two steps, so a lost reply never posts the same thing twice:

1. Send `E` and your text, for example `E Anyone up on Nose Hill tonight?`
2. The BBS shows it back to you. Send `.` (a single dot) to post it, or `C` to throw it away.

You can delete your own message with `D` and its number.

*More in the official guide: [9. Writing messages](https://supplydrop.meshamerica.com/USER_GUIDE.html#9-writing-messages){ target="_blank" rel="noopener" }*

### 10. Mail (private messages)

Send `M` to go to your mail. To write to someone, send `E`, their username and your text, for
example `E alice Thanks for the repeater tip!`, then confirm with `.` as above. Read your mail with
`N`, the same way as a room.

*More in the official guide: [10. Mail (private messages)](https://supplydrop.meshamerica.com/USER_GUIDE.html#10-mail-private-messages){ target="_blank" rel="noopener" }*

### 11. Who's online and finding users

| Send | To |
|---|---|
| `W` | See who's online right now |
| `WHOIS` and a username | See details about an account |

*More in the official guide: [11. Who's online and finding users](https://supplydrop.meshamerica.com/USER_GUIDE.html#11-whos-online-and-finding-users){ target="_blank" rel="noopener" }*

### 12. Your profile

| Send | To |
|---|---|
| `PROFILE` | Change your display name |
| `PASSWD` | Change your password |

*More in the official guide: [12. Your profile](https://supplydrop.meshamerica.com/USER_GUIDE.html#12-your-profile){ target="_blank" rel="noopener" }*

### 13. Blocking users

Send `B` and a username to block someone, so you stop seeing their messages. Send it again to
unblock them.

*More in the official guide: [13. Blocking users](https://supplydrop.meshamerica.com/USER_GUIDE.html#13-blocking-users){ target="_blank" rel="noopener" }*

### 14. Password recovery

There's no email reset. If you forget your password, ask the board's operator (the Sysop) for a
temporary one, then change it with `PASSWD`.

Moderator and operator commands are not covered here; see the official guide's
[System administration](https://supplydrop.meshamerica.com/USER_GUIDE.html#14-system-administration){ target="_blank" rel="noopener" } section.

*More in the official guide: [15. Password recovery](https://supplydrop.meshamerica.com/USER_GUIDE.html#15-password-recovery){ target="_blank" rel="noopener" }*

### 15. Quick reference

| Command | What it does |
|---|---|
| `help` | How to register or log in (before you're logged in) |
| `register` user password | Create an account |
| `login` user password | Log in (leave the password out to be asked for it) |
| `H` | Help |
| `K` | List rooms |
| `C` | Change room |
| `N` | New messages |
| `E` | Enter (write) a message, then `.` to post or `C` to discard |
| `G` | Next unread |
| `M` | Go to mail |
| `W` | Who's online |
| `WHOAMI` | Your username and level |
| `CANCEL` | Stop what you're in the middle of |
| `Q` | Log out |

*More in the official guide: [16. Quick-reference card](https://supplydrop.meshamerica.com/USER_GUIDE.html#16-quick-reference-card){ target="_blank" rel="noopener" }*
