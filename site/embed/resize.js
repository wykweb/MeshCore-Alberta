// Optional helper for sites that embed AlbertaMesh.ca banners:
// resizes each banner iframe to fit its content (also when a "Show ..." panel opens).
// Usage: <script src="https://albertamesh.ca/embed/resize.js" async></script>
(function () {
  window.addEventListener("message", function (e) {
    if (e.origin !== "https://albertamesh.ca" || !e.data || e.data.type !== "albertamesh-banner-height") return;
    var frames = document.querySelectorAll("iframe");
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === e.source) {
        frames[i].style.height = Math.max(40, Number(e.data.height) || 0) + "px";
        break;
      }
    }
  });
})();
