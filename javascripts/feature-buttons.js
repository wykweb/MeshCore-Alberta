// Show the two feature buttons (Mesh Links and Mesh Bots) under the page
// title on every page. The homepage already has them, so it is skipped.
(function () {
  function addFeatureButtons() {
    var article = document.querySelector(".md-content__inner");
    var logo = document.querySelector("a.md-header__button.md-logo");
    if (!article || !logo) return;
    if (article.querySelector(".md-button--neon, .feature-buttons")) return;

    var home = logo.getAttribute("href").replace(/\/?$/, "/");

    var wrap = document.createElement("p");
    wrap.className = "feature-buttons";
    wrap.innerHTML =
      '<a class="md-button md-button--neon" href="' + home +
      'calgary/yyc-mesh-links/">Mesh Links Dashboards and Mesh Monitors</a> ' +
      '<a class="md-button md-button--orange" href="' + home +
      'calgary/yyc-mesh-bots/">🤖 MeshCore &amp; Meshtastic Mesh Bots</a>';

    var title = article.querySelector("h1");
    if (title) {
      title.insertAdjacentElement("afterend", wrap);
    } else {
      article.insertBefore(wrap, article.firstChild);
    }
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(addFeatureButtons);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addFeatureButtons);
  } else {
    addFeatureButtons();
  }
})();
