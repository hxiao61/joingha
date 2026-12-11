// Mobile menu toggle and "copy email" button.
document.documentElement.classList.remove("no-js");

(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var status = document.getElementById(btn.getAttribute("aria-describedby"));
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () { if (status) status.textContent = "Email address copied."; };
      var fail = function () { if (status) status.textContent = "Copy didn't work. Select the address above and copy it."; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy") ? done() : fail(); } catch (err) { fail(); }
        document.body.removeChild(ta);
      }
    });
  });
})();
