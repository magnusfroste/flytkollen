/* Flytkollen – flyter eller sjunker? NO åk 1–3.
   Allt ritas i kod. Inga ord på spelplanen: frågan sägs, knapparna är bilder. */
(function () {
  "use strict";
  var D = window.FLYT;
  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, ljud: true, svarat: false, last: "" };

  var $ = function (id) { return document.getElementById(id); };
  var scen = $("scen"), foremal = $("foremal"), vatten = $("vatten"),
      knappFlyter = $("knapp-flyter"), knappSjunker = $("knapp-sjunker"),
      stjarnrad = $("stjarnrad"), hudprickar = $("hudprickar"),
      ljudknapp = $("ljudknapp"), kotten = $("kotten");

  function prata(t) {
    var sr = $("sraloud");
    if (sr) sr.textContent = t;
    if (S.ljud && typeof window.__rost === "function") window.__rost(t);
  }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(n, v) { if (window.skolappar && window.skolappar.event) window.skolappar.event(n, v); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- ritverktyg ---------- */
  var K = "#2f2a24", TRA = "#c49a62", TRA2 = "#a97b45", MET = "#9aa3a8", MET2 = "#c9d1d6",
      ROD = "#b5533f", GRON = "#5f9a52", GUL = "#e0b23c", ORANGE = "#e08a3c",
      VIT = "#fffdf7", VATTEN = "#8fc4dd";
  function R(x, y, w, h, f, rx, op) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (rx ? ' rx="' + rx + '"' : '') + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function C(cx, cy, r, f, op) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function E(cx, cy, rx, ry, f) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"/>'; }
  function L(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>'; }

  /* ---------- föremål, ritade kring (200, 96) ---------- */
  var OBJ = {
    sten: function () {
      return '<path d="M164 118 q4 -30 34 -34 q34 -4 40 22 q4 18 -12 22 q-40 8 -62 0 z" fill="#8a8f92"/>' +
        '<path d="M172 108 q10 -16 30 -18 q16 -2 24 6" stroke="#a9aeb1" stroke-width="5" fill="none" stroke-linecap="round"/>';
    },
    mynt: function () {
      return C(200, 96, 36, "#d8a72e") + C(200, 96, 36, "#e0b23c") + C(200, 96, 27, "#efc95e") +
        C(200, 96, 27, "#e6bb4a") + '<path d="M186 96 h28" stroke="#b8901f" stroke-width="4"/>' +
        '<path d="M200 82 v28" stroke="#b8901f" stroke-width="4"/>';
    },
    kork: function () {
      return R(178, 62, 44, 68, TRA, 8) + R(178, 62, 44, 10, TRA2, 6) +
        L(186, 84, 214, 84, "#b98c58", 3) + L(186, 96, 214, 96, "#b98c58", 3) +
        L(186, 108, 214, 108, "#b98c58", 3) + R(184, 66, 8, 58, "#dcb98a", 4, .55);
    },
    boll: function () {
      return C(200, 96, 38, ROD) + '<path d="M200 58 a38 38 0 0 1 0 76 z" fill="#f2e6d2"/>' +
        C(200, 96, 38, "#0000", 0) + '<path d="M162 96 a38 38 0 0 0 76 0" fill="none" stroke="#8e3c2c" stroke-width="3"/>' +
        C(186, 80, 8, VIT, .5);
    },
    kloss: function () {
      return R(162, 62, 76, 68, TRA, 6) + R(162, 62, 76, 12, "#d6ae76", 5) +
        L(162, 92, 238, 92, TRA2, 2) + L(162, 110, 238, 110, TRA2, 2) +
        R(170, 68, 10, 56, "#dcbb8b", 4, .6);
    },
    apple: function () {
      return C(200, 100, 34, "#c0392b") + C(188, 88, 22, "#cf4b3a") +
        L(200, 66, 202, 50, "#6b4a2a", 5) + '<path d="M203 56 q18 -12 26 2 q-16 10 -26 -2z" fill="' + GRON + '"/>' +
        C(186, 86, 7, "#ffffff", .35);
    },
    agg: function () {
      return '<ellipse cx="200" cy="100" rx="30" ry="40" fill="#f6efe0"/>' +
        '<ellipse cx="190" cy="86" rx="10" ry="14" fill="#ffffff" opacity=".7"/>' +
        '<ellipse cx="200" cy="100" rx="30" ry="40" fill="none" stroke="#e0d6c0" stroke-width="2"/>';
    },
    isbit: function () {
      return R(166, 66, 68, 64, "#cfeaf3", 12) + R(174, 74, 52, 48, "#e6f6fb", 9) +
        L(182, 92, 200, 78, "#ffffff", 4) + L(190, 108, 214, 92, "#ffffff", 3);
    },
    apelsin: function () {
      var s = C(200, 96, 36, "#e08a3c") + C(200, 96, 36, "#e89440");
      var pts = [[184, 84], [196, 78], [210, 82], [216, 94], [206, 104], [190, 106], [180, 96], [200, 92], [222, 106], [176, 108]];
      for (var i = 0; i < pts.length; i++) s += C(pts[i][0], pts[i][1], 2.6, "#c97426", .8);
      s += L(200, 60, 202, 50, "#6b4a2a", 4) + C(186, 84, 7, "#ffffff", .3);
      return s;
    },
    gem: function () {
      return '<path d="M186 74 q-18 0 -18 20 v16 q0 14 14 14 h20 q14 0 14 -14 V82 q0 -10 -10 -10 q-10 0 -10 10 v26 q0 8 8 8 q8 0 8 -8 V88" fill="none" stroke="#c9d1d6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M186 74 q-18 0 -18 20 v16 q0 14 14 14 h20 q14 0 14 -14 V82 q0 -10 -10 -10 q-10 0 -10 10 v26 q0 8 8 8 q8 0 8 -8 V88" fill="none" stroke="#9aa3a8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    apelsin_utan: function () {
      return C(200, 96, 33, "#f0b47a") + C(200, 96, 33, "#f3c08c") +
        '<path d="M178 86 q10 -14 26 -12" stroke="#ffffff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>' +
        '<path d="M186 104 q10 8 24 4" stroke="#d99a63" stroke-width="3" fill="none" opacity=".7"/>';
    },
    folie: function () {
      return C(200, 96, 34, "#b9c2c8") + C(200, 96, 34, "#c9d1d6") +
        '<path d="M176 82 q14 10 30 2 M182 106 q16 -8 30 0 M192 66 q-6 16 4 30 M208 70 q10 14 2 28" stroke="#9aa3a8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        C(186, 84, 6, "#ffffff", .45);
    },
    burk: function () {
      return R(172, 66, 56, 64, "#dbeef5", 6) + R(178, 72, 44, 52, "#eef9fd", 4) +
        R(168, 54, 64, 16, MET, 4) + R(168, 54, 64, 6, MET2, 3) +
        L(180, 84, 180, 118, "#ffffff", 3) + R(196, 90, 16, 10, "#ffffff", 3, .6);
    },
    tradske: function () {
      return E(200, 112, 26, 20, TRA) + E(200, 110, 18, 13, TRA2) +
        R(194, 56, 12, 46, TRA, 5) + R(196, 60, 4, 40, "#dcbb8b", 3, .6) +
        E(200, 116, 24, 17, "#0000", 0);
    },
    druva: function () {
      var s = C(200, 78, 15, "#6b4a8a") + C(182, 96, 15, "#7a5599") + C(200, 96, 16, "#6b4a8a") +
        C(218, 96, 15, "#7a5599") + C(190, 116, 15, "#6b4a8a") + C(210, 116, 15, "#7a5599") +
        L(200, 64, 206, 50, "#6b4a2a", 4) + '<path d="M206 54 q16 -10 22 2 q-14 8 -22 -2z" fill="' + GRON + '"/>';
      s += C(196, 74, 4, "#ffffff", .35) + C(196, 92, 4, "#ffffff", .3);
      return s;
    }
  };

  function ritaForemal(rit) {
    foremal.innerHTML = OBJ[rit] ? OBJ[rit]() : "";
  }

  /* ---------- rörelse ---------- */
  var anim = null;
  function stoppaAnim() { if (anim) { cancelAnimationFrame(anim); anim = null; } }
  function korda(dy) { foremal.setAttribute("transform", "translate(0," + dy.toFixed(1) + ")"); }

  function falla(mal, klar) {
    var fran = parseFloat(S.dy || 0), t0 = performance.now(), tid = 520;
    stoppaAnim();
    (function steg(t) {
      var p = Math.min(1, (t - t0) / tid), e = p * p;
      var d = fran + (mal - fran) * e;
      S.dy = d; korda(d);
      if (p < 1) anim = requestAnimationFrame(steg);
      else { anim = null; if (klar) klar(); }
    })(t0);
  }

  function guppa() {
    var t0 = performance.now();
    stoppaAnim();
    (function steg(t) {
      var p = (t - t0) / 1000;
      if (p > 1.6) { korda(S.dy); anim = null; return; }
      korda(S.dy + Math.sin(p * Math.PI * 3) * 3.5);
      anim = requestAnimationFrame(steg);
    })(t0);
  }

  function stank() {
    vatten.classList.add("stank");
    setTimeout(function () { vatten.classList.remove("stank"); }, 620);
  }

  /* ---------- HUD ---------- */
  function hud() {
    var it = items(), s = "";
    for (var i = 0; i < it.length; i++) s += '<span class="prick' + (i < S.idx ? " fylld" : "") + '"></span>';
    hudprickar.innerHTML = s;
    stjarnrad.textContent = "★ " + S.stjarnor;
  }

  /* ---------- spel ---------- */
  function visa() {
    var u = nu();
    S.fel = 0; S.svarat = false; S.dy = 0;
    stoppaAnim(); korda(0);
    knappFlyter.classList.remove("ratt", "fel", "puls");
    knappSjunker.classList.remove("ratt", "fel", "puls");
    knappFlyter.disabled = false; knappSjunker.disabled = false;
    ritaForemal(u.rit);
    hud();
    setTimeout(function () {
      if (!S.svarat) prata(u.namn.charAt(0).toUpperCase() + u.namn.slice(1) + ". Flyter den eller sjunker den?");
    }, 500);
  }

  function svara(flyter) {
    if (S.svarat) return;
    var u = nu();
    if (flyter === u.flyter) {
      S.svarat = true;
      knappFlyter.disabled = true; knappSjunker.disabled = true;
      (flyter ? knappFlyter : knappSjunker).classList.add("ratt");
      if (S.fel === 0) S.stjarnor++;
      hud();
      stank();
      var mal = flyter ? 23 : 141;
      falla(mal, function () { if (flyter) guppa(); });
      prata(D.RATT + " " + u.forklaring);
      skicka("svar", flyter ? "flyter" : "sjunker");
      setTimeout(nasta, 2900);
    } else {
      S.fel++;
      var b = flyter ? knappFlyter : knappSjunker;
      b.classList.add("fel");
      setTimeout(function () { b.classList.remove("fel"); }, 620);
      if (S.fel === 1) { prata(D.FEL1); }
      else {
        prata(D.FEL2);
        (u.flyter ? knappFlyter : knappSjunker).classList.add("puls");
        skicka("hint");
      }
    }
  }

  function nasta() {
    if (!S.svarat) return;
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? D.NIVA_KLAR : D.ALLA_KLARA;
    $("niva-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
    $("niva-vidare").setAttribute("aria-label", S.niva < 3 ? "Nästa nivå" : "Se resultat");
    $("nivaklar").hidden = false;
    prata(S.niva < 3 ? D.NIVA_KLAR : D.ALLA_KLARA);
    skicka("level", S.niva);
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, ljud: ljud, svarat: false, dy: 0 };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start"); skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  $("niva-vidare").addEventListener("click", function () {
    $("nivaklar").hidden = true;
    if (S.niva < 3) {
      S.niva++; S.idx = 0;
      $("spela").hidden = false;
      visa();
      skicka("level", S.niva);
      prata(D.NIVAER[S.niva - 1].intro);
    } else {
      $("slutskarm").hidden = false;
      $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
      skicka("round_done", Math.round(S.stjarnor / D.UPPGIFTER.length * 100));
    }
  });

  knappFlyter.addEventListener("click", function () { svara(true); });
  knappSjunker.addEventListener("click", function () { svara(false); });
  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
    else { var u = nu(); if (u) prata(u.namn + ". Flyter den eller sjunker den?"); }
  });

  window.__spel = {
    get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta,
    items: items, nu: nu, OBJ: OBJ
  };
})();
