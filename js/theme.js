// Theme toggle: respects saved choice, else the OS preference. Applied early in <head> to avoid flash.
(function () {
  var root = document.documentElement;
  function apply(t) {
    if (t === "dark" || t === "light") root.setAttribute("data-theme", t);
    else root.removeAttribute("data-theme");
  }
  try { apply(localStorage.getItem("kipra-theme")); } catch (e) {}

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    function current() {
      if (root.getAttribute("data-theme")) return root.getAttribute("data-theme");
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("kipra-theme", next); } catch (e) {}
    });
  });
})();
