// Make the "Alberta MeshCore" site name in the header link to the homepage.
(function () {
  function linkHeaderTitle() {
    var logo = document.querySelector("a.md-header__button.md-logo");
    var title = document.querySelector(
      ".md-header__title .md-header__topic:first-child .md-ellipsis"
    );
    if (!logo || !title || title.querySelector("a")) return;

    var link = document.createElement("a");
    link.href = logo.getAttribute("href");
    link.className = "md-header__home-link";
    link.textContent = title.textContent.trim();
    link.setAttribute("aria-label", "Alberta MeshCore homepage");

    title.textContent = "";
    title.appendChild(link);
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(linkHeaderTitle);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", linkHeaderTitle);
  } else {
    linkHeaderTitle();
  }
})();
