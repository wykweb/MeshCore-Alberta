// Adds the buttons shown at the top of every page, under the page title:
//  0. The MeshMonitoring.com banner with its logo.
//  1. A LIVE bar with the Telegram (Meshtastic) and Discord (MeshCore) links.
//  2. The Mesh Links and Mesh Bots buttons (skipped on the homepage, which
//     already has them in docs/index.md).
//  3. The Mesh Calgary (Telegram) and YYCMesh buttons, on a row below.
//  4. The Mesh Channels button, on its own row at the end.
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
      'target="_blank" rel="noopener">\uD83C\uDF10 YYC Meshtastic Custom Network - YYCMesh</a>';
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

  function channelsButton(home) {
    var wrap = document.createElement("p");
    wrap.className = "channels-button";
    wrap.innerHTML =
      '<a class="md-button md-button--violet" href="' + home +
      'calgary/mesh-channels/">\uD83D\uDCFB Mesh Channels</a>';
    return wrap;
  }

  function addTopButtons() {
    var article = document.querySelector(".md-content__inner");
    var logo = document.querySelector("a.md-header__button.md-logo");
    if (!article || !logo || article.querySelector(".live-bar")) return;

    var home = logo.getAttribute("href").replace(/\/?$/, "/");
    var title = article.querySelector("h1");
    var banner = meshMonitoringBanner(home);
    var bar = liveBar();

    if (title) {
      title.insertAdjacentElement("afterend", banner);
    } else {
      article.insertBefore(banner, article.firstChild);
    }
    banner.insertAdjacentElement("afterend", bar);

    var feature = article.querySelector(".md-button--neon");
    if (feature) {
      feature = feature.closest("p") || feature;
    } else {
      feature = featureButtons(home);
      bar.insertAdjacentElement("afterend", feature);
    }

    var community = communityButtons();
    feature.insertAdjacentElement("afterend", community);
    community.insertAdjacentElement("afterend", channelsButton(home));
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(addTopButtons);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addTopButtons);
  } else {
    addTopButtons();
  }
})();
