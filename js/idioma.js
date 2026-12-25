// Leva quem chega em jogositiosabia.com à página no idioma do navegador (inglês se não houver).
// Vale só para a página inicial em português: endereços como /en/ abrem sempre no idioma deles.
// Quem escolhe um idioma no topo do site fica com ele nas próximas visitas.
(function () {
  "use strict";
  var TEM = ["pt", "en", "zh", "ru", "es"], CHAVE = "sitio-idioma";
  function guarda(l) { try { localStorage.setItem(CHAVE, l); } catch (e) {} }
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("[data-idioma]");
    if (!a) return;
    guarda(a.dataset.idioma);
    a.search = "?idioma=" + a.dataset.idioma;
    a.hash = location.hash; // continua na mesma parte da página
  });
  if (document.documentElement.lang !== "pt-BR" || /bot|crawl|spider|slurp|preview|facebookexternalhit/i.test(navigator.userAgent)) return;
  var l = (/[?&]idioma=([a-z]{2})/.exec(location.search) || [])[1];
  if (l && TEM.indexOf(l) < 0) l = "en";
  if (!l) { try { l = localStorage.getItem(CHAVE); } catch (e) {} }
  if (!l) {
    var pede = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < pede.length && !l; i++) {
      var c = String(pede[i]).slice(0, 2).toLowerCase();
      if (TEM.indexOf(c) >= 0) l = c;
    }
    l = l || "en";
  }
  if (l !== "pt" && TEM.indexOf(l) >= 0) location.replace(l + "/" + location.search + location.hash);
})();
