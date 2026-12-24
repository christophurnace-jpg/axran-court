
/* ---------- v9 visual pass: framed thumbnails on realm cards (existing portraits only) ---------- */
(function () {
  function realmThumbs9() {
    document.querySelectorAll("main details.realm").forEach(function (d) {
      var sum = d.querySelector(":scope > summary");
      if (!sum || sum.querySelector(".rthumb9")) return;
      var fp = d.querySelector(".formalport");
      var th = document.createElement("span");
      th.className = "rthumb9 " + (fp ? "hasport" : "noport");
      th.setAttribute("aria-hidden", "true");
      if (fp && fp.style.backgroundImage) th.style.backgroundImage = fp.style.backgroundImage;
      var wrap = document.createElement("span");
      wrap.className = "rsum9";
      while (sum.firstChild) wrap.appendChild(sum.firstChild);
      sum.appendChild(th);
      sum.appendChild(wrap);
    });
  }
  var prev = render;
  render = function () { prev.apply(this, arguments); realmThumbs9(); };
  realmThumbs9();
})();

/* ---------- v9: keep the seat name "Varian Citadel" together when the ruler line wraps ---------- */
(function () {
  function joinSeat9() {
    var w = document.getElementById("rulerLine");
    if (!w || w.querySelector(".nowrap9")) return;
    var t = w.firstChild;
    if (!t || t.nodeType !== 3) return;
    var i = t.textContent.indexOf("Varian Citadel");
    if (i < 0) return;
    var mid = t.splitText(i);
    mid.splitText("Varian Citadel".length);
    var s = document.createElement("span");
    s.className = "nowrap9";
    s.style.whiteSpace = "nowrap";
    mid.parentNode.insertBefore(s, mid);
    s.appendChild(mid);
  }
  var prev = render;
  render = function () { prev.apply(this, arguments); joinSeat9(); };
  joinSeat9();
})();
