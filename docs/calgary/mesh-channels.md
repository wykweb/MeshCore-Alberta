# Mesh Channels

Channels used on the Calgary (YYC) Mesh and MeshCore mesh networks.

## Mesh Channels

!!! warning "Flashed Mesh and can't talk on the YYC mesh?"

    The YYC Custom Mesh network does **not** use the default Mesh
    radio settings. A radio freshly flashed with Mesh firmware uses the
    default **LongFast** preset on a different frequency, so it cannot hear or
    talk to the YYC Custom Mesh until you change the LoRa settings below. The
    main channel on the YYC Custom Mesh is **Custom**.

### YYC Mesh radio settings

Come test the YYC Mesh radio settings and join a fresh Mesh network.
Before joining, please read the community guidelines on
[YYCmesh.com](https://yycmesh.com/about){ target="_blank" rel="noopener" }.

In the Mesh app, go to **Settings → LoRa** and set:

| Setting | YYC Custom Mesh |
|---|---|
| Use Preset | **OFF** |
| Bandwidth | **500** kHz |
| Spread Factor | **11** |
| Coding Rate | **8** (4/8) |
| Frequency Override | **902.6875** MHz |

The public channel uses the default Primary Channel 0 settings (key `AQ==`).

!!! note "Use Android, Mesh Web or the Mesh CLI"

    iOS currently has a bug when applying custom radio settings. Use one of these
    instead:

    - Android
    - Mesh Web
    - Mesh CLI

!!! tip "Tips when saving the settings"

    - You may see an error that the radio settings failed to save the channel
      configuration. This only means the node rebooted with the new settings
      before it could update the Primary channel. If your Primary channel shows a
      red lock, go to **Settings → Channels → Primary Channel → Save**.
    - If you have private or encrypted secondary channels set up, you may need to
      rename the public channel to **Custom**.

!!! info "Coming soon: LongTurbo"

    The YYC Mesh plans to move to the new Mesh **LongTurbo** preset (based on
    the YYC Mesh radio settings) when Mesh v2.8.x firmware is released. That
    preset will replace LongFast as the default in North America. Until then, keep
    using the custom settings above.

### YYC Custom Mesh vs. Mesh LongFast vs. LongTurbo

There are three Mesh setups you may run into around Calgary. In North
America (US region) the defaults are:

| Setting | YYC Custom Mesh | Mesh LongFast | Mesh LongTurbo |
|---|---|---|---|
| Preset | Off (custom) | LongFast | LongTurbo |
| Bandwidth | 500 kHz | 250 kHz | 500 kHz |
| Spread Factor | 11 | 11 | 11 |
| Coding Rate | 4/8 | 4/5 | 4/8 |
| Frequency | 902.6875 MHz | 906.875 MHz (slot 20) | 908.750 MHz (slot 14) |
| Main channel | Custom | LongFast | LongTurbo |
| Who uses it | YYC Mesh community | Long-time default; still used when the region is set from an app or CLI | New US default in Mesh 2.8 (region set on the device) |

!!! warning "These three networks cannot talk to each other"

    Each setup runs on its own frequency, so a radio on one of them cannot hear
    radios on the other two. YYC and Calgary mesh users need to choose which
    network they want to join and set their LoRa settings to match.

Sources: [Mesh radio settings](https://meshtastic.org/docs/overview/radio-settings/){ target="_blank" rel="noopener" },
[Finding your local mesh](https://meshtastic.org/blog/finding-your-local-mesh/){ target="_blank" rel="noopener" }
and YYCMesh's field report [500 kHz Didn't Break Our Mesh](https://yycmesh.com/blog/500khz-field-report){ target="_blank" rel="noopener" }.
The frequencies are the US defaults when the primary channel keeps its default
name. In Mesh 2.8, a new node set to the US region on the device screen
for the first time starts on LongTurbo; setting the region from an app or the
CLI leaves it on LongFast.

!!! success "YYCMesh in the Mesh 2.8 announcement"

    Mesh's own 2.8 release post points to YYCMesh in Calgary as an example
    of a large 500 kHz mesh running settings close to LongTurbo, with more than
    300 nodes on its public channel.
    [Read "Let's talk about 2.8" on meshtastic.org](https://meshtastic.org/blog/lets-talk-about-2-8/){ target="_blank" rel="noopener" }

### Channels

Channels used on the YYC Mesh network, with the key (PSK) to enter for each.

| Channel | Key (PSK) | Notes |
|---|---|---|
| **Custom** | `AQ==` | Main channel for YYC Mesh |
| **LongFast** | `AQ==` | |
| **MediumFast** | `AQ==` | |
| **LongTurbo** | `AQ==` | |
| **YYC** | `AA==` | |
| **Airdrie** | `AQ==` | |
| **Calgary** | `CA==` | |
| **Test** | `BQ==` | |
| **TUSW1** | `AQ==` | Tuscany |
| **TUSW2** | PRIVATE | Private |
| **TMNT** | PRIVATE | Private |

## MeshCore Channels

These are the recommended public receive (RX) channels commonly used throughout
the Calgary MeshCore community. You can subscribe to any or all of them depending
on your interests.

!!! tip "Live channel feeds on Discord"
    Channels marked 💬 have a live feed on Discord: tap the name to see what's being said on that
    channel right now. Discord channel links only open for members, so join the Discord server
    first.

#### Primary Public Channel

- [`Public`](https://discord.com/channels/1489486614882418809/1489489814305640548){ target="_blank" rel="noopener" } 💬

#### Community

- [`#yyc`](https://discord.com/channels/1489486614882418809/1489487119620771890){ target="_blank" rel="noopener" } 💬
- [`#calgary`](https://discord.com/channels/1489486614882418809/1489487217129820221){ target="_blank" rel="noopener" } 💬
- [`#airdrie`](https://discord.com/channels/1489486614882418809/1489487267230777394){ target="_blank" rel="noopener" } 💬
- `#albertamesh`
- `#meshcorealberta`

#### Calgary Quadrants & Neighbourhoods

- `#nw`
- `#ne`
- `#sw`
- `#se`
- `#downtown`
- `#tuscany`

#### Surrounding Communities

Grouped by direction from Calgary. (Black Diamond and Turner Valley joined as the town of
Diamond Valley in 2023; all three channel names are listed.)

**North**

- `#crossfield`
- `#carstairs`
- `#didsbury`
- `#olds`

**West**

- `#cochrane`
- `#bearspaw`
- `#springbank`
- `#braggcreek`
- `#exshaw`
- `#morleyville`

**South**

- `#okotoks`
- `#highriver`
- `#diamondvalley`
- `#blackdiamond`
- `#turnervalley`
- `#priddis`
- `#dewinton`
- `#nanton`

**East**

- `#chestermere`
- `#strathmore`
- `#langdon`
- `#irricana`
- `#beiseker`
- `#drumheller`

**Mountains**

- `#canmore`
- `#banff`
- `#kananaskis`
- `#lakelouise`

#### Mesh Networks

- `#meshcore`
- `#meshmonitoring`
- `#monitoring`
- `#mesh`
- `#meshtastic`
- `#corecomms`

#### Weather

- `#weather`
- `#yyc-weather`
- `#wx`

#### Emergency

- `#emergency`
- `#sos`

**Not an emergency service: in an emergency, call 911.** See
[Using Aspen on #emergency](aspen-bot.md#using-aspen-on-emergency).

#### Radio

- `#hamradio`

#### Information

- `#news`
- `#sport`
- `#sports`
- `#joke`
- `#jokes`
- `#flames`

#### Development & Testing

- [`#chat`](https://discord.com/channels/1489486614882418809/1489487460147925083){ target="_blank" rel="noopener" } 💬
- [`#bot`](https://discord.com/channels/1489486614882418809/1489487311967223808){ target="_blank" rel="noopener" } 💬
- `#wardriving`
- `#test`
- `#testing`

#### Private Encrypted

These channels are private and encrypted. Their keys are not shared publicly.

- `TUSW` (Private Encrypted)
- `INFO` (Private Encrypted)
