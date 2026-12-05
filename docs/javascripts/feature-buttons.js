// Adds the buttons shown at the top of every page, under the page title:
//  00. The YYC MeshCore Bearspaw Den banner (aurora lagoon + bear in the den), first.
//  0. The MeshMonitoring.com banner with its logo.
//  1b. The LIVE Carto Map banner (MeshCore YYC), right after the LIVE bar, then the
//      LIVE Corescope, LIVE BEACON, YYC.MeshMapper.net and YYC Meshtastic LIVE Map banners.
//  1c. The YYC Krabs Lagoon banner, with a walking red crab, then Join YYC MeshCore.
//  1d. Calgary Mesh (YYC Meshtastic Lagoon) and Canada Mesh Lagoon artwork banners,
//      then the Join Meshtastic Canadaverse (MQTT settings) banner.
//  1. A LIVE bar with the Telegram (Meshtastic) and Discord (MeshCore) links.
//  2. The Mesh Links and Mesh Bots buttons (skipped on the homepage, which
//     already has them in docs/index.md).
//  3. The Mesh Calgary (Telegram) and YYCMesh buttons, on a row below.
//  4. The Mesh Channels banner (violet, with icons), last.
(function () {
  var LIVE_LINKS = [
    {
      cls: "live-button--telegram",
      href: "https://t.me/+2YpADURQ7Pc3MWNh",
      icon: "📡", // satellite antenna
      text: "Monitor LIVE the YYC Meshtastic Network on Telegram"
    },
    {
      cls: "live-button--discord",
      href: "https://discord.gg/CznDhsRWnJ",
      icon: "💬", // speech balloon
      text: "Monitor the YYC MeshCore Network LIVE on Discord"
    }
  ];

  function liveBar() {
    var bar = document.createElement("div");
    bar.className = "live-bar";
    var html = '<span class="live-bar__badge"><span class="live-bar__dot"></span>LIVE</span>';
    LIVE_LINKS.forEach(function (l) {
      html +=
        '<a class="live-button ' + l.cls + '" href="' + l.href +
        '" target="_blank" rel="noopener"><span class="live-button__icon">' +
        l.icon + "</span>" + l.text + "</a>";
    });
    bar.innerHTML = html;
    return bar;
  }

  function featureButtons(home) {
    var wrap = document.createElement("p");
    wrap.className = "feature-buttons";
    wrap.innerHTML =
      '<a class="md-button md-button--neon" href="' + home +
      'calgary/yyc-mesh-links/">Mesh Links Dashboards and Mesh Monitors</a> ' +
      '<a class="md-button md-button--orange" href="' + home +
      'calgary/yyc-mesh-bots/">🤖 MeshCore &amp; Meshtastic Mesh Bots</a>';
    return wrap;
  }

  function communityButtons() {
    var wrap = document.createElement("p");
    wrap.className = "community-buttons";
    wrap.innerHTML =
      '<a class="md-button md-button--telegram" href="https://t.me/meshtcalgary" ' +
      'target="_blank" rel="noopener">\u2708\uFE0F Mesh Calgary on Telegram</a> ' +
      '<a class="md-button md-button--yycmesh" href="https://yycmesh.com/about" ' +
      'target="_blank" rel="noopener">\uD83C\uDF10 YYC Meshtastic Custom Network - YYCMesh</a> ' +
      '<a class="md-button md-button--interlink" href="https://interlinkradio.weebly.com/" ' +
      'target="_blank" rel="noopener">\uD83C\uDF41 Interlink Radio Canada - Canadian Meshtastic &amp; MeshCore Support Channels (Telegram, Discord, Portals &amp; More)</a>';
    return wrap;
  }

  function meshMonitoringBanner(home) {
    var a = document.createElement("a");
    a.className = "mm-banner";
    a.href = "https://meshmonitoring.com/";
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<img class="mm-banner__logo" src="' + home +
      'assets/meshmonitoring-logo.webp" alt="Mesh Monitoring logo" width="96" height="96">' +
      '<span class="mm-banner__text">' +
      '<span class="mm-banner__title">MeshMonitoring.com</span>' +
      '<span class="mm-banner__sub">Monitoring the Canadian &amp; USA Mesh Networks</span>' +
      "</span>" +
      '<span class="mm-banner__cta">Visit \u2192</span>';
    return a;
  }

  var ICONS = {
    satellite:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5l11.5 11.5a8.1 8.1 0 0 1-11.5-11.5z"/>' +
      '<path d="M9.8 14.2l4.2-4.2"/><circle cx="15" cy="9" r="1.4"/>' +
      '<path d="M16.5 4.6a4.6 4.6 0 0 1 2.9 2.9"/><path d="M17 1.6a7.6 7.6 0 0 1 5.4 5.4"/>' +
      '<path d="M7.5 18.5l-2 3.5h7"/></svg>',
    mesh:
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 4.5L4.5 10M12 4.5L19.5 10M4.5 10L7.5 19.5M19.5 10L16.5 19.5M7.5 19.5h9' +
      'M12 4.5v7.5M4.5 10l7.5 2M19.5 10L12 12M7.5 19.5L12 12M16.5 19.5L12 12"/>' +
      '<circle cx="12" cy="4.5" r="1.9"/><circle cx="4.5" cy="10" r="1.9"/><circle cx="19.5" cy="10" r="1.9"/>' +
      '<circle cx="7.5" cy="19.5" r="1.9"/><circle cx="16.5" cy="19.5" r="1.9"/><circle cx="12" cy="12" r="1.9"/></svg>',
    tower:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="1.5"/>' +
      '<path d="M8 23l4-14 4 14M9.4 18h5.2M10.5 13.5h3"/>' +
      '<path d="M8.6 3.6a4.8 4.8 0 0 0 0 6.8M15.4 3.6a4.8 4.8 0 0 1 0 6.8"/>' +
      '<path d="M5.8 1a8.6 8.6 0 0 0 0 12M18.2 1a8.6 8.6 0 0 1 0 12"/></svg>'
  };

  function channelsBanner(home) {
    var a = document.createElement("a");
    a.className = "ch-banner";
    a.href = home + "calgary/mesh-channels/";
    a.innerHTML =
      '<span class="ch-banner__icons">' +
      '<span class="ch-banner__icon" title="Satellite antenna">' + ICONS.satellite + "</span>" +
      '<span class="ch-banner__icon ch-banner__icon--main" title="Mesh network">' + ICONS.mesh + "</span>" +
      '<span class="ch-banner__icon" title="Radio tower">' + ICONS.tower + "</span>" +
      "</span>" +
      '<span class="ch-banner__text">' +
      '<span class="ch-banner__title">Mesh Channels</span>' +
      '<span class="ch-banner__sub">Meshtastic &amp; MeshCore channels and keys for YYC</span>' +
      "</span>" +
      '<span class="ch-banner__cta">View channels \u2192</span>';
    return a;
  }

  function cartoBanner() {
    var a = document.createElement("a");
    a.className = "carto-banner";
    a.href = "https://cartoyyc.meshmonitoring.com/";
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="carto-banner__map" aria-hidden="true">' +
      '<svg viewBox="0 0 64 64">' +
      '<path class="carto-banner__land" d="M6 14l16-6 20 6 16-6v42l-16 6-20-6-16 6z"/>' +
      '<path class="carto-banner__fold" d="M22 8v42M42 14v42"/>' +
      '<path class="carto-banner__route" d="M12 44c6-4 10 2 16-4s8-12 14-10 8-8 12-10"/>' +
      '<circle class="carto-banner__node" cx="12" cy="44" r="2.2"/>' +
      '<circle class="carto-banner__node" cx="28" cy="40" r="2.2"/>' +
      '<circle class="carto-banner__node" cx="42" cy="30" r="2.2"/>' +
      "</svg>" +
      '<span class="carto-banner__pin">' +
      '<span class="carto-banner__ping"></span>' +
      '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z"/>' +
      '<circle cx="12" cy="9" r="2.6"/></svg>' +
      "</span></span>" +
      '<span class="carto-banner__text">' +
      '<span class="carto-banner__live"><span class="carto-banner__dot"></span>LIVE</span>' +
      '<span class="carto-banner__title">LIVE Carto Map</span>' +
      '<span class="carto-banner__sub">MeshCore YYC Network: live traffic on the map</span>' +
      "</span>" +
      '<span class="carto-banner__cta">Open map \u2192</span>';
    return a;
  }

  var CRAB_SVG =
    '<svg viewBox="0 0 64 40" aria-hidden="true">' +
    '<g class="krab__legs krab__legs--l">' +
    '<path d="M22 24L10 20M22 27L8 28M23 30L10 36"/></g>' +
    '<g class="krab__legs krab__legs--r">' +
    '<path d="M42 24L54 20M42 27L56 28M41 30L54 36"/></g>' +
    '<path class="krab__arm" d="M22 21L14 14M42 21L50 14"/>' +
    '<g class="krab__claw krab__claw--l">' +
    '<path d="M14 14Q6 9 11 3Q16 5 15 10Z"/><path d="M14 14Q9 17 7 13Q10 11 13 12Z"/></g>' +
    '<g class="krab__claw krab__claw--r">' +
    '<path d="M50 14Q58 9 53 3Q48 5 49 10Z"/><path d="M50 14Q55 17 57 13Q54 11 51 12Z"/></g>' +
    '<path class="krab__stalk" d="M28 19L27 12M36 19L37 12"/>' +
    '<ellipse class="krab__body" cx="32" cy="26" rx="13" ry="9"/>' +
    '<circle class="krab__eye" cx="27" cy="11" r="2.6"/><circle class="krab__eye" cx="37" cy="11" r="2.6"/>' +
    '<circle class="krab__pupil" cx="27.6" cy="11" r="1.2"/><circle class="krab__pupil" cx="37.6" cy="11" r="1.2"/>' +
    '<path class="krab__smile" d="M28.5 28.5Q32 31.5 35.5 28.5"/>' +
    "</svg>";

  function krabsBanner() {
    var a = document.createElement("a");
    a.className = "krabs-banner";
    a.href = "https://krabsyyc.meshmonitoring.com";
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="krabs-banner__waves" aria-hidden="true">' +
      '<svg viewBox="0 0 400 40" preserveAspectRatio="none">' +
      '<path class="krabs-banner__wave krabs-banner__wave--back" d="M0 20Q25 8 50 20T100 20T150 20T200 20T250 20T300 20T350 20T400 20V40H0Z"/>' +
      '<path class="krabs-banner__wave krabs-banner__wave--front" d="M0 24Q25 14 50 24T100 24T150 24T200 24T250 24T300 24T350 24T400 24V40H0Z"/>' +
      "</svg></span>" +
      '<span class="krabs-banner__bubbles" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' +
      '<span class="krabs-banner__sand" aria-hidden="true"></span>' +
      '<span class="krabs-banner__krab" aria-hidden="true">' + CRAB_SVG + "</span>" +
      '<span class="krabs-banner__text">' +
      '<span class="krabs-banner__title">🦀 YYC Krabs Lagoon</span>' +
      '<span class="krabs-banner__sub">Explore the YYC MeshCore network, lagoon style</span>' +
      "</span>" +
      '<span class="krabs-banner__cta">Dive in →</span>';
    return a;
  }

  function bearspawBanner(home) {
    var a = document.createElement("a");
    a.className = "bearspaw-banner";
    a.href = "https://bearspaw.meshmonitoring.com/";
    a.target = "_blank";
    a.rel = "noopener";
    a.style.setProperty("--bearspaw-bg", "url('" + home + "assets/bearspaw-bg.webp')");
    a.innerHTML =
      '<span class="bearspaw-banner__aurora" aria-hidden="true"></span>' +
      '<span class="bearspaw-banner__stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>' +
      '<span class="bearspaw-banner__den">' +
      '<img src="' + home + 'assets/bearspaw-den.webp" alt="" width="180" height="173">' +
      '<span class="bearspaw-banner__glow" aria-hidden="true"></span>' +
      "</span>" +
      '<span class="bearspaw-banner__text">' +
      '<span class="bearspaw-banner__title">🐻 YYC MeshCore Bearspaw Den</span>' +
      '<span class="bearspaw-banner__sub">The YYC MeshCore network from the den, under the aurora</span>' +
      "</span>" +
      '<span class="bearspaw-banner__cta">Enter the den →</span>';
    return a;
  }

  // Reusable artwork banner (background painting + foreground artwork),
  // styled by the bearspaw-banner rules plus a colour theme class.
  function artBanner(home, o) {
    var a = document.createElement("a");
    a.className = "bearspaw-banner " + o.theme;
    a.href = o.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.style.setProperty("--bearspaw-bg", "url('" + home + "assets/" + o.bg + "')");
    a.innerHTML =
      '<span class="bearspaw-banner__aurora" aria-hidden="true"></span>' +
      '<span class="bearspaw-banner__stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>' +
      '<span class="bearspaw-banner__den">' +
      '<img src="' + home + "assets/" + o.fg + '" alt="" width="180" height="180">' +
      "</span>" +
      '<span class="bearspaw-banner__text">' +
      '<span class="bearspaw-banner__title">' + o.title + "</span>" +
      '<span class="bearspaw-banner__sub">' + o.sub + "</span>" +
      "</span>" +
      '<span class="bearspaw-banner__cta">' + o.cta + "</span>";
    return a;
  }

  function canadaMeshBanner(home) {
    return artBanner(home, {
      theme: "art-banner--canada",
      href: "https://canadamesh.meshmonitoring.com",
      bg: "canadamesh-bg.webp",
      fg: "canadamesh-island.webp",
      title: "🍁 Canada Mesh Lagoon",
      sub: "Canadaverse Meshtastic: one island per province",
      cta: "Explore Canada →"
    });
  }

  // USA Mesh Lagoon: same look as the Bearspaw Den banner (it was built from it),
  // with the crab ranger artwork.
  function usaMeshBanner(home) {
    var a = document.createElement("a");
    a.className = "bearspaw-banner bearspaw-banner--usa";
    a.href = "https://usamesh.meshmonitoring.com/";
    a.target = "_blank";
    a.rel = "noopener";
    a.style.setProperty("--bearspaw-bg", "url('" + home + "assets/bearspaw-bg.webp')");
    a.innerHTML =
      '<span class="bearspaw-banner__aurora" aria-hidden="true"></span>' +
      '<span class="bearspaw-banner__stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>' +
      '<span class="bearspaw-banner__den">' +
      '<img src="' + home + 'assets/usamesh-crab.webp" alt="USA Mesh Lagoon crab ranger" width="180" height="175">' +
      '<span class="bearspaw-banner__glow" aria-hidden="true"></span>' +
      "</span>" +
      '<span class="bearspaw-banner__text">' +
      '<span class="bearspaw-banner__title">🇺🇸 USA Mesh Lagoon</span>' +
      '<span class="bearspaw-banner__sub">Meshtastic across the USA, lagoon style</span>' +
      "</span>" +
      '<span class="bearspaw-banner__cta">Explore the USA →</span>';
    return a;
  }

  function calgaryMeshBanner(home) {
    return artBanner(home, {
      theme: "art-banner--calgary",
      href: "https://bearclawyyc.meshmonitoring.com/",
      bg: "calgarymesh-bg.webp",
      fg: "calgarymesh-bear.webp",
      title: "🐻 Calgary Mesh",
      sub: "The custom YYC Meshtastic Lagoon",
      cta: "Explore YYC →"
    });
  }

  // Live map banners in the same style as the Carto banner, with their own icon and colours.
  function mapBanner(o) {
    var a = document.createElement("a");
    a.className = "carto-banner " + o.theme;
    a.href = o.href;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="carto-banner__map" aria-hidden="true">' + o.icon + "</span>" +
      '<span class="carto-banner__text">' + o.badge +
      '<span class="carto-banner__title">' + o.title + "</span>" +
      '<span class="carto-banner__sub">' + o.sub + "</span>" + (o.extra || "") +
      "</span>" +
      '<span class="carto-banner__cta">' + o.cta + "</span>";
    return a;
  }

  var LIVE_BADGE = '<span class="carto-banner__live"><span class="carto-banner__dot"></span>LIVE</span>';

  function corescopeBanner() {
    return mapBanner({
      theme: "map-banner--corescope",
      href: "https://corescopeyyc.meshmonitoring.com/#/live",
      badge: LIVE_BADGE,
      title: "LIVE Corescope Map",
      sub: "MeshCore YYC Network: live traffic on the Corescope map",
      cta: "Open Corescope →",
      icon:
        '<svg class="radar" viewBox="0 0 64 64">' +
        '<circle class="radar__ring" cx="32" cy="32" r="28"/>' +
        '<circle class="radar__ring" cx="32" cy="32" r="19"/>' +
        '<circle class="radar__ring" cx="32" cy="32" r="10"/>' +
        '<path class="radar__cross" d="M32 4V60M4 32H60"/>' +
        '<g class="radar__sweep"><path d="M32 32L32 4A28 28 0 0 1 56.2 18Z"/></g>' +
        '<circle class="radar__blip radar__blip--1" cx="44" cy="20" r="2.4"/>' +
        '<circle class="radar__blip radar__blip--2" cx="20" cy="40" r="2.4"/>' +
        '<circle class="radar__blip radar__blip--3" cx="41" cy="44" r="2.4"/>' +
        '<circle class="radar__core" cx="32" cy="32" r="2.2"/>' +
        "</svg>"
    });
  }

  function beaconBanner() {
    return mapBanner({
      theme: "map-banner--beacon",
      href: "https://live.meshcore.ca/?iata=YYC&tab=Map",
      badge: LIVE_BADGE,
      title: "LIVE BEACON Map",
      sub: "MeshCore YYC Network: live traffic on the BEACON map",
      cta: "Open BEACON →",
      icon:
        '<svg class="lighthouse" viewBox="0 0 64 64">' +
        '<g class="lighthouse__beam"><path d="M32 22L2 14V30Z"/><path d="M32 22L62 14V30Z"/></g>' +
        '<path class="lighthouse__roof" d="M26.5 18L32 12L37.5 18Z"/>' +
        '<rect class="lighthouse__lamp" x="27.5" y="18" width="9" height="7" rx="1"/>' +
        '<path class="lighthouse__tower" d="M27 56L29 26H35L37 56Z"/>' +
        '<path class="lighthouse__stripe" d="M28.2 38H35.8L36.3 45H27.7Z"/>' +
        '<path class="lighthouse__sea" d="M6 58Q12 54 18 58T30 58T42 58T54 58T62 58"/>' +
        "</svg>"
    });
  }

  function meshMapperBanner() {
    return mapBanner({
      theme: "map-banner--meshmapper",
      href: "https://yyc.meshmapper.net/?preset=all&m=std&l=rep.rcov.nz&cm=std&lat=51.06003&lon=-114.10402&zoom=10.40",
      badge: '<span class="carto-banner__live map-banner__tag">#wardriving</span>',
      title: "YYC.MeshMapper.net",
      sub: "YYC MeshCore Wardriving Map: repeater coverage around Calgary",
      cta: "Open MeshMapper →",
      icon:
        '<span class="mm-logo">' +
        '<span class="mm-logo__ring"></span><span class="mm-logo__ring mm-logo__ring--2"></span>' +
        '<img src="https://yyc.meshmapper.net/img/mm-rm-small.png" alt="" width="64" height="64" ' +
        'onerror="this.parentNode.classList.add(\'mm-logo--fallback\');this.remove()">' +
        "</span>"
    });
  }

  function yycMeshMapBanner() {
    var chips = [
      "Use Preset: OFF", "Bandwidth: 500", "Spread Factor: 11", "Coding Rate: 8",
      "Frequency: 902.6875 MHz", "Channel: Custom", "Key: AQ=="
    ];
    return mapBanner({
      theme: "map-banner--yycmesh",
      href: "https://yycmesh.meshmonitoring.com/map",
      badge: LIVE_BADGE,
      title: "YYC Meshtastic LIVE Map",
      sub: "YYCmesh.com: Custom LongModTurbo settings (Meshtastic App → Settings → LoRa)",
      extra: '<span class="map-banner__chips">' +
        chips.map(function (c) { return "<span>" + c + "</span>"; }).join("") + "</span>",
      cta: "Open map →",
      icon:
        '<svg class="meshmap" viewBox="0 0 64 64">' +
        '<path class="meshmap__land" d="M6 14l16-6 20 6 16-6v42l-16 6-20-6-16 6z"/>' +
        '<path class="meshmap__fold" d="M22 8v42M42 14v42"/>' +
        '<path class="meshmap__link" d="M14 40L28 24L46 30L36 46L14 40M28 24L36 46"/>' +
        '<circle class="meshmap__node meshmap__node--1" cx="14" cy="40" r="3"/>' +
        '<circle class="meshmap__node meshmap__node--2" cx="28" cy="24" r="3"/>' +
        '<circle class="meshmap__node meshmap__node--3" cx="46" cy="30" r="3"/>' +
        '<circle class="meshmap__node meshmap__node--4" cx="36" cy="46" r="3"/>' +
        "</svg>"
    });
  }

  // Joining Meshtastic Canadaverse: artwork + MQTT settings.
  function canadaverseMqttBanner(home) {
    var chips = [
      ["Key", "AQ== (default public key)"],
      ["Channel", "LongFast"],
      ["Region", "US"],
      ["MQTT root topic", "msh/CA/AB"],
      ["MQTT server", "mqtt.mt.gt"],
      ["Username", "meshdev"],
      ["Password", "large4cats"]
    ];
    var a = document.createElement("a");
    a.className = "cv-banner";
    a.href = "https://wiki.mt.gt/";
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="cv-banner__aurora" aria-hidden="true"></span>' +
      '<span class="cv-banner__art">' +
      '<img src="' + home + 'assets/canadaverse-meshtastic.webp" alt="" width="180" height="180">' +
      "</span>" +
      '<span class="cv-banner__text">' +
      '<span class="cv-banner__title">🍁 Join Meshtastic Canadaverse</span>' +
      '<span class="cv-banner__sub">MQTT settings to put your Meshtastic node on the Canadaverse map</span>' +
      '<span class="cv-banner__chips">' +
      chips.map(function (c) {
        return "<span><b>" + c[0] + ":</b> " + c[1] + "</span>";
      }).join("") +
      "</span>" +
      '<span class="cv-banner__note">Root topic: use <code>msh/CA/</code> + your province code ' +
      "(e.g. <code>msh/CA/AB</code>, <code>msh/CA/BC</code>, <code>msh/CA/ON</code>). Case sensitive.</span>" +
      "</span>" +
      '<span class="cv-banner__cta">Join guide →</span>';
    return a;
  }

  // Join YYC MeshCore: artwork + Calgary MeshCore radio defaults.
  function joinYycMeshCoreBanner(home) {
    var chips = [
      ["Frequency", "910.525 MHz"],
      ["Bandwidth", "62.5 kHz"],
      ["Spreading Factor", "SF7"],
      ["Coding Rate", "4/5"],
      ["TX Power", "22 dBm"]
    ];
    var a = document.createElement("a");
    a.className = "cv-banner cv-banner--meshcore";
    a.href = home + "calgary/configuration/#meshcore-radio-defaults";
    a.innerHTML =
      '<span class="cv-banner__aurora" aria-hidden="true"></span>' +
      '<span class="cv-banner__art">' +
      '<img src="' + home + 'assets/yyc-meshcore-island.webp" alt="" width="180" height="180">' +
      "</span>" +
      '<span class="cv-banner__text">' +
      '<span class="cv-banner__title">🐾 Join YYC MeshCore</span>' +
      '<span class="cv-banner__sub">MeshCore radio defaults: match these settings to join the Calgary MeshCore network</span>' +
      '<span class="cv-banner__chips">' +
      chips.map(function (c) {
        return "<span><b>" + c[0] + ":</b> " + c[1] + "</span>";
      }).join("") +
      "</span>" +
      "</span>" +
      '<span class="cv-banner__cta">Calgary setup →</span>';
    return a;
  }

  // Join the YYC Reticulum Network: RNS logo over an animated node web.
  function joinYycReticulumBanner(home) {
    var chips = [
      ["Encrypted", "end to end"],
      ["Messaging", "LXMF"],
      ["Sites", "NomadNet"],
      ["Radio", "RNode LoRa"],
      ["Links", "LoRa, TCP, I2P"]
    ];
    var web =
      '<svg class="rns-web" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<g class="rns-web__lines">' +
      '<path d="M10 90 L80 30 L150 70 L230 20 L300 80 L390 35"/>' +
      '<path d="M40 15 L110 100 L190 55 L260 105 L340 50"/>' +
      "</g>" +
      '<g class="rns-web__dots">' +
      '<circle cx="80" cy="30" r="3"/><circle cx="150" cy="70" r="3"/>' +
      '<circle cx="230" cy="20" r="3"/><circle cx="300" cy="80" r="3"/>' +
      '<circle cx="110" cy="100" r="3"/><circle cx="190" cy="55" r="3"/>' +
      '<circle cx="260" cy="105" r="3"/><circle cx="340" cy="50" r="3"/>' +
      "</g>" +
      "</svg>";
    var a = document.createElement("a");
    a.className = "cv-banner cv-banner--reticulum";
    a.href = home + "calgary/yyc-reticulum/";
    a.innerHTML =
      '<span class="cv-banner__aurora" aria-hidden="true"></span>' + web +
      '<span class="cv-banner__art">' +
      '<img src="' + home + 'assets/yyc-reticulum-rns.webp" alt="Reticulum Network Stack logo" width="180" height="180">' +
      "</span>" +
      '<span class="cv-banner__text">' +
      '<span class="cv-banner__title">🕸️ Join the YYC Reticulum Network</span>' +
      '<span class="cv-banner__sub">Encrypted, serverless mesh networking in Calgary: RNodes, NomadNet sites, LXMF messaging and radio settings</span>' +
      '<span class="cv-banner__chips">' +
      chips.map(function (c) {
        return "<span><b>" + c[0] + ":</b> " + c[1] + "</span>";
      }).join("") +
      "</span>" +
      "</span>" +
      '<span class="cv-banner__cta">Get started →</span>';
    return a;
  }

  // MeshMonitoring.com Lagoon Chat Rooms: crab radio operator, rising bubbles.
  function lagoonChatBanner(home) {
    var rooms = [
      "Meshtastic YYC Channels",
      "Meshtastic Canadaverse Channels",
      "Meshtastic USA Channels",
      "MeshCore YYC & Canada Channels"
    ];
    var bubbles = "";
    for (var i = 0; i < 10; i++) {
      bubbles += '<i style="--x:' + (6 + i * 9.5) + '%;--d:' + (5 + (i % 4) * 1.6) +
        's;--w:' + (5 + (i % 3) * 4) + 'px;--t:' + (i * 0.7) + 's"></i>';
    }
    var a = document.createElement("a");
    a.className = "lc-banner";
    a.href = "https://lagoonchat.meshmonitoring.com/";
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="lc-banner__waves" aria-hidden="true"></span>' +
      '<span class="lc-banner__bubbles" aria-hidden="true">' + bubbles + "</span>" +
      '<span class="lc-banner__art">' +
      '<img src="' + home + 'assets/lagoon-chat-logo.webp" alt="Krabs Lagoon Chat Room logo" width="160" height="181">' +
      "</span>" +
      '<span class="lc-banner__text">' +
      '<span class="lc-banner__live"><span class="lc-banner__dot"></span>LIVE CHAT</span>' +
      '<span class="lc-banner__title">MeshMonitoring.com Lagoon Chat Rooms</span>' +
      '<span class="lc-banner__sub">Read live mesh channel chatter from Calgary, Canada and the USA in one lagoon</span>' +
      '<span class="lc-banner__rooms">' +
      rooms.map(function (r) { return "<span>🦀 " + r + "</span>"; }).join("") +
      "</span>" +
      "</span>" +
      '<span class="lc-banner__cta">Dive in ↗</span>';
    return a;
  }

  // Potato Mesh YYC: main banner links to the site, plus a separate Nodes pill.
  function potatoMeshBanner(home) {
    var wrap = document.createElement("div");
    wrap.className = "potato-wrap";
    var banner = mapBanner({
      theme: "map-banner--potato",
      href: "https://potato.meshradionetworks.com/",
      badge: LIVE_BADGE,
      title: "Potato Mesh YYC",
      sub: "Live Meshtastic nodes, chat and map for Calgary and Canadaverse",
      cta: "Open Potato Mesh →",
      icon:
        '<span class="potato-logo">' +
        '<span class="potato-logo__sprout"></span>' +
        '<img src="' + home + 'assets/potatomesh-logo.svg" alt="Potato Mesh logo" width="72" height="72">' +
        "</span>"
    });
    var nodes = document.createElement("a");
    nodes.className = "potato-wrap__nodes";
    nodes.href = "https://potato.meshradionetworks.com/nodes";
    nodes.target = "_blank";
    nodes.rel = "noopener";
    nodes.textContent = "🥔 Nodes ↗";
    wrap.appendChild(banner);
    wrap.appendChild(nodes);
    return wrap;
  }

  // YYC MeshMonitor: one dashboard, every mesh (unified messages).
  function meshMonitorBanner() {
    return mapBanner({
      theme: "map-banner--meshmonitor",
      href: "https://meshmonitor.meshmonitoring.com/unified/messages",
      badge: '<span class="carto-banner__live map-banner__tag">One dashboard. Every mesh.</span>',
      title: "YYC MeshMonitor",
      sub: "Unified messages from every mesh in one live dashboard",
      cta: "Open MeshMonitor →",
      icon:
        '<svg class="mmon" viewBox="0 0 64 64" aria-hidden="true">' +
        '<rect class="mmon__frame" x="4" y="8" width="56" height="44" rx="5"/>' +
        '<rect class="mmon__panel mmon__panel--1" x="9" y="13" width="20" height="14" rx="2"/>' +
        '<rect class="mmon__panel mmon__panel--2" x="33" y="13" width="22" height="6" rx="2"/>' +
        '<rect class="mmon__panel mmon__panel--3" x="33" y="22" width="16" height="5" rx="2"/>' +
        '<polyline class="mmon__wave" points="9,40 15,40 18,33 22,46 26,36 30,42 34,40 38,40 41,34 45,45 49,38 55,40"/>' +
        '<path class="mmon__stand" d="M26 52 L24 58 H40 L38 52"/>' +
        '<circle class="mmon__led" cx="54" cy="14" r="1.8"/>' +
        "</svg>"
    });
  }

  // Mesh Monitoring Hub: top banner + a toggle that loads the live signal map.
  function hubBanner() {
    var wrap = document.createElement("div");
    wrap.className = "hub-wrap";
    var spokes = "";
    var pts = [[32, 6], [55, 18], [57, 44], [34, 58], [9, 46], [8, 19]];
    pts.forEach(function (pt, i) {
      spokes += '<line class="hub-icon__spoke" x1="32" y1="32" x2="' + pt[0] + '" y2="' + pt[1] +
        '" style="animation-delay:' + (i * 0.35) + 's"/>' +
        '<circle class="hub-icon__node" cx="' + pt[0] + '" cy="' + pt[1] + '" r="3.2" style="animation-delay:' +
        (i * 0.35) + 's"/>';
    });
    var a = document.createElement("a");
    a.className = "hub-banner";
    a.href = "https://hub.meshmonitoring.com/";
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="hub-banner__glow" aria-hidden="true"></span>' +
      '<span class="hub-banner__icon" aria-hidden="true">' +
      '<svg class="hub-icon" viewBox="0 0 64 64">' +
      '<circle class="hub-icon__ring" cx="32" cy="32" r="29"/>' + spokes +
      '<circle class="hub-icon__core" cx="32" cy="32" r="7"/>' +
      '<circle class="hub-icon__pulse" cx="32" cy="32" r="7"/>' +
      "</svg></span>" +
      '<span class="hub-banner__text">' +
      '<span class="hub-banner__tag">MeshMonitoring.com</span>' +
      '<span class="hub-banner__title">Mesh Monitoring Hub</span>' +
      '<span class="hub-banner__sub">Every mesh dashboard, live map and chat room in one place</span>' +
      "</span>" +
      '<span class="hub-banner__cta">Open the Hub ↗</span>';
    // Each toggle loads its embed only on first open; only one panel open at a time.
    var bar = document.createElement("div");
    bar.className = "hub-wrap__toggles";
    var embeds = [
      { show: "🗺️ Show live signal map", hide: "✕ Hide live signal map",
        src: "https://hub.meshmonitoring.com/embed/map.html", title: "Mesh Monitoring signal map", cls: "hub-wrap__map--map" },
      { show: "📡 Show MQTT brokers health", hide: "✕ Hide MQTT brokers health",
        src: "https://hub.meshmonitoring.com/embed/brokers.html", title: "MQTT broker health", cls: "hub-wrap__map--brokers" }
    ];
    var items = embeds.map(function (cfg) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hub-wrap__toggle";
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = cfg.show;
      var panel = document.createElement("div");
      panel.className = "hub-wrap__map " + cfg.cls;
      panel.hidden = true;
      return { cfg: cfg, btn: btn, panel: panel };
    });
    function setOpen(item, open) {
      if (open && !item.panel.firstChild) {
        var f = document.createElement("iframe");
        f.src = item.cfg.src;
        f.title = item.cfg.title;
        f.loading = "lazy";
        item.panel.appendChild(f);
      }
      item.panel.hidden = !open;
      item.btn.setAttribute("aria-expanded", String(open));
      item.btn.textContent = open ? item.cfg.hide : item.cfg.show;
    }
    items.forEach(function (item) {
      item.btn.addEventListener("click", function () {
        var open = item.panel.hidden;
        items.forEach(function (other) { if (other !== item) setOpen(other, false); });
        setOpen(item, open);
      });
      bar.appendChild(item.btn);
    });
    wrap.appendChild(a);
    wrap.appendChild(bar);
    items.forEach(function (item) { wrap.appendChild(item.panel); });
    return wrap;
  }

  // Wrap a banner with a "Show ..." button that loads an embedded view on first click,
  // plus an "Open ... full screen" link under it. The banner itself stays unchanged.
  function withEmbed(banner, cfg) {
    var wrap = document.createElement("div");
    wrap.className = "embed-wrap";
    var bar = document.createElement("div");
    bar.className = "hub-wrap__toggles";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hub-wrap__toggle embed-wrap__toggle";
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = cfg.icon + " Show " + cfg.name;
    var panel = document.createElement("div");
    panel.className = "embed-panel" + (cfg.height === 600 ? " embed-panel--600" : "");
    panel.hidden = true;
    btn.addEventListener("click", function () {
      var open = panel.hidden;
      if (open && !panel.firstChild) {
        var f = document.createElement("iframe");
        f.src = cfg.src;
        f.title = cfg.title;
        f.loading = "lazy";
        f.setAttribute("allow", "fullscreen");
        var p = document.createElement("p");
        p.className = "embed-panel__open";
        var link = document.createElement("a");
        link.href = cfg.src;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "Open " + cfg.title + " full screen";
        p.appendChild(link);
        panel.appendChild(f);
        panel.appendChild(p);
      }
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "✕ Hide " + cfg.name : cfg.icon + " Show " + cfg.name;
    });
    bar.appendChild(btn);
    wrap.appendChild(banner);
    wrap.appendChild(bar);
    wrap.appendChild(panel);
    return wrap;
  }

  var EMBEDS = {
    bearspaw: { icon: "\uD83D\uDC3B", name: "Bearspaw Den Mesh", title: "Bearspaw Den Mesh", src: "https://bearspaw.meshmonitoring.com/", height: 640 },
    lagoonChat: { icon: "\uD83E\uDD80", name: "Lagoon Chat Room", title: "Lagoon Chat Room", src: "https://lagoonchat.meshmonitoring.com/", height: 600 },
    carto: { icon: "\uD83D\uDDFA\uFE0F", name: "LIVE Carto Map", title: "YYC MeshCore Carto", src: "https://cartoyyc.meshmonitoring.com/", height: 640 },
    krabs: { icon: "\uD83E\uDD80", name: "YYC Krabs Lagoon", title: "YYC Krabs Lagoon", src: "https://krabsyyc.meshmonitoring.com/", height: 640 },
    calgaryMesh: { icon: "\uD83C\uDFD4\uFE0F", name: "Calgary Mesh", title: "Calgary Mesh", src: "https://bearclawyyc.meshmonitoring.com/", height: 640 },
    usaMesh: { icon: "\uD83C\uDDFA\uD83C\uDDF8", name: "USA Mesh Lagoon", title: "USA Mesh Lagoon", src: "https://usamesh.meshmonitoring.com/", height: 640 },
    canadaMesh: { icon: "\uD83C\uDF41", name: "Canada Mesh", title: "Canada Mesh", src: "https://canadamesh.meshmonitoring.com/", height: 640 }
  };

  // Every banner by id, in the same order as on the site. Used by addTopButtons()
  // and by the embeddable banner page (docs/embed/banner.html).
  function buildBanner(id, home) {
    switch (id) {
      case "hub": return hubBanner();
      case "lagoon-chat": return withEmbed(lagoonChatBanner(home), EMBEDS.lagoonChat);
      case "bearspaw": return withEmbed(bearspawBanner(home), EMBEDS.bearspaw);
      case "meshmonitoring": return meshMonitoringBanner(home);
      case "live-bar": return liveBar();
      case "carto": return withEmbed(cartoBanner(), EMBEDS.carto);
      case "corescope": return corescopeBanner();
      case "beacon": return beaconBanner();
      case "meshmapper": return meshMapperBanner();
      case "yyc-meshtastic-map": return yycMeshMapBanner();
      case "potato": return potatoMeshBanner(home);
      case "meshmonitor": return meshMonitorBanner();
      case "krabs": return withEmbed(krabsBanner(), EMBEDS.krabs);
      case "join-meshcore": return joinYycMeshCoreBanner(home);
      case "join-reticulum": return joinYycReticulumBanner(home);
      case "calgary-mesh": return withEmbed(calgaryMeshBanner(home), EMBEDS.calgaryMesh);
      case "canada-mesh": return withEmbed(canadaMeshBanner(home), EMBEDS.canadaMesh);
      case "usa-mesh": return withEmbed(usaMeshBanner(home), EMBEDS.usaMesh);
      case "canadaverse-mqtt": return canadaverseMqttBanner(home);
      case "mesh-buttons": return featureButtons(home);
      case "community": return communityButtons();
      case "channels": return channelsBanner(home);
    }
    return null;
  }
  window.AlbertaMeshBanners = {
    build: buildBanner,
    ids: ["hub", "lagoon-chat", "bearspaw", "meshmonitoring", "live-bar", "carto", "corescope",
      "beacon", "meshmapper", "yyc-meshtastic-map", "potato", "meshmonitor", "krabs",
      "join-meshcore", "join-reticulum", "calgary-mesh", "canada-mesh", "usa-mesh", "canadaverse-mqtt",
      "mesh-buttons", "community", "channels"]
  };

  function addTopButtons() {
    var article = document.querySelector(".md-content__inner");
    var logo = document.querySelector("a.md-header__button.md-logo");
    if (!article || !logo || article.querySelector(".live-bar")) return;

    var home = logo.getAttribute("href").replace(/\/?$/, "/");
    var title = article.querySelector("h1");
    var bearspaw = withEmbed(bearspawBanner(home), EMBEDS.bearspaw);
    var banner = meshMonitoringBanner(home);
    var bar = liveBar();

    if (title) {
    var lagoonChat = withEmbed(lagoonChatBanner(home), EMBEDS.lagoonChat);
    var hub = hubBanner();
    title.insertAdjacentElement("afterend", hub);
    hub.insertAdjacentElement("afterend", lagoonChat);
    lagoonChat.insertAdjacentElement("afterend", bearspaw);
    } else {
      article.insertBefore(bearspaw, article.firstChild);
    }
    bearspaw.insertAdjacentElement("afterend", banner);
    banner.insertAdjacentElement("afterend", bar);
    var carto = withEmbed(cartoBanner(), EMBEDS.carto);
    bar.insertAdjacentElement("afterend", carto);
    var corescope = corescopeBanner();
    carto.insertAdjacentElement("afterend", corescope);
    var beacon = beaconBanner();
    corescope.insertAdjacentElement("afterend", beacon);
    var meshMapper = meshMapperBanner();
    beacon.insertAdjacentElement("afterend", meshMapper);
    var yycMeshMap = yycMeshMapBanner();
    meshMapper.insertAdjacentElement("afterend", yycMeshMap);
    var potato = potatoMeshBanner(home);
    yycMeshMap.insertAdjacentElement("afterend", potato);
    var meshMonitor = meshMonitorBanner();
    potato.insertAdjacentElement("afterend", meshMonitor);
    var krabs = withEmbed(krabsBanner(), EMBEDS.krabs);
    meshMonitor.insertAdjacentElement("afterend", krabs);
    var joinMeshCore = joinYycMeshCoreBanner(home);
    krabs.insertAdjacentElement("afterend", joinMeshCore);
    var joinReticulum = joinYycReticulumBanner(home);
    joinMeshCore.insertAdjacentElement("afterend", joinReticulum);
    var calgaryMesh = withEmbed(calgaryMeshBanner(home), EMBEDS.calgaryMesh);
    joinReticulum.insertAdjacentElement("afterend", calgaryMesh);
    var canadaMesh = withEmbed(canadaMeshBanner(home), EMBEDS.canadaMesh);
    calgaryMesh.insertAdjacentElement("afterend", canadaMesh);
    var usaMesh = withEmbed(usaMeshBanner(home), EMBEDS.usaMesh);
    canadaMesh.insertAdjacentElement("afterend", usaMesh);
    var canadaverseMqtt = canadaverseMqttBanner(home);
    usaMesh.insertAdjacentElement("afterend", canadaverseMqtt);

    var feature = article.querySelector(".md-button--neon");
    if (feature) {
      feature = feature.closest("p") || feature;
    } else {
      feature = featureButtons(home);
      canadaverseMqtt.insertAdjacentElement("afterend", feature);
    }

    var community = communityButtons();
    feature.insertAdjacentElement("afterend", community);
    community.insertAdjacentElement("afterend", channelsBanner(home));
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(addTopButtons);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addTopButtons);
  } else {
    addTopButtons();
  }
})();
