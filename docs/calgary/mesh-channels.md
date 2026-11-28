# Mesh Channels

Channels used on the Calgary (YYC) Meshtastic and MeshCore mesh networks.

## Meshtastic Channels

!!! warning "Flashed Meshtastic and can't talk on the YYC mesh?"

    The YYC Custom Meshtastic network does **not** use the default Meshtastic
    radio settings. A radio freshly flashed with Meshtastic firmware uses the
    default **LongFast** preset on a different frequency, so it cannot hear or
    talk to the YYC Custom Mesh until you change the LoRa settings below. The
    main channel on the YYC Custom Mesh is **Custom**.

### YYC Mesh radio settings

Come test the YYC Mesh radio settings and join a fresh Meshtastic network.
Before joining, please read the community guidelines on
[YYCmesh.com](https://yycmesh.com/about){ target="_blank" rel="noopener" }.

In the Meshtastic app, go to **Settings → LoRa** and set:

| Setting | YYC Custom Mesh |
|---|---|
| Use Preset | **OFF** |
| Bandwidth | **500** kHz |
| Spread Factor | **11** |
| Coding Rate | **8** (4/8) |
| Frequency Override | **902.6875** MHz |

The public channel uses the default Primary Channel 0 settings (key `AQ==`).

!!! note "Use Android, Meshtastic Web or the Meshtastic CLI"

    iOS currently has a bug when applying custom radio settings. Use one of these
    instead:

    - Android
    - Meshtastic Web
    - Meshtastic CLI

!!! tip "Tips when saving the settings"

    - You may see an error that the radio settings failed to save the channel
      configuration. This only means the node rebooted with the new settings
      before it could update the Primary channel. If your Primary channel shows a
      red lock, go to **Settings → Channels → Primary Channel → Save**.
    - If you have private or encrypted secondary channels set up, you may need to
      rename the public channel to **Custom**.

!!! info "Coming soon: LongTurbo"

    The YYC Mesh plans to move to the new Meshtastic **LongTurbo** preset (based on
    the YYC Mesh radio settings) when Meshtastic v2.8.x firmware is released. That
    preset will replace LongFast as the default in North America. Until then, keep
    using the custom settings above.

### YYC Custom Mesh vs. default Meshtastic

The default (main) Meshtastic network uses different settings. In North America
(US region), a freshly flashed radio uses:

| Setting | YYC Custom Mesh | Default Meshtastic (LongFast) |
|---|---|---|
| Preset | Off (custom) | LongFast |
| Bandwidth | 500 kHz | 250 kHz |
| Spread Factor | 11 | 11 |
| Coding Rate | 4/8 | 4/5 |
| Frequency | 902.6875 MHz | 906.875 MHz (slot 20) |
| Main channel | Custom | LongFast |

Source: [Meshtastic radio settings](https://meshtastic.org/docs/overview/radio-settings/){ target="_blank" rel="noopener" }.
The LongFast frequency is the US default after a factory reset (frequency slot 0,
which works out to slot 20). Radios on different settings cannot hear each other,
so switch your LoRa settings to match the network you want to join.

### Channels

Channels used on the YYC Meshtastic network, with the key (PSK) to enter for each.

| Channel | Key (PSK) | Notes |
|---|---|---|
| **Custom** | `AQ==` | Main channel for YYC Meshtastic |
| **LongFast** | `AQ==` | |
| **MediumFast** | `AQ==` | |
| **LongTurbo** | `AQ==` | |
| **YYC** | `AA==` | |
| **Airdrie** | `AQ==` | |
| **Calgary** | `CA==` | |
| **Test** | `BQ==` | |
| **TUSW1** | `AQ==` | Tuscany |

## MeshCore Channels

These are the recommended public receive (RX) channels commonly used throughout
the Calgary MeshCore community. You can subscribe to any or all of them depending
on your interests.

#### Primary Public Channel

- `Public`

#### Community

- `#yyc`
- `#calgary`
- `#airdrie`
- `#albertamesh`
- `#meshcorealberta`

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

#### Radio

- `#hamradio`

#### Information

- `#news`
- `#sports`
- `#joke`
- `#jokes`
- `#flames`

#### Development & Testing

- `#chat`
- `#bot`
- `#wardriving`
- `#test`
- `#testing`
