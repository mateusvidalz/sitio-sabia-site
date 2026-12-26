// Sítio Sabiá: comportamento do site. Os dados do almanaque vêm de js/dados.js (window.SITIO).
(function () {
  "use strict";
  var D = window.SITIO;
  var $ = function (id) { return document.getElementById(id); };
  // textos que este arquivo escreve: nas páginas em outro idioma, a tradução vem em SITIO.txt
  function t(k) { return (D.txt && D.txt[k]) || k; }
  function el(tag, texto, classe) { var e = document.createElement(tag); if (texto != null) e.textContent = texto; if (classe) e.className = classe; return e; }

  // Quando a página da Steam existir, coloque o endereço aqui: os avisos "em breve" viram botões.
  var STEAM = "";
  if (STEAM) {
    document.querySelectorAll("[data-steam]").forEach(function (s) {
      var a = el("a", t("Ver na Steam"), s.className); a.href = STEAM; a.rel = "noopener"; s.replaceWith(a);
    });
    document.querySelectorAll("[data-steam-texto]").forEach(function (s) {
      var a = el("a", t("Adicionar à lista de desejos na Steam")); a.href = STEAM; a.rel = "noopener"; s.replaceWith(a);
    });
  }

  // ---------- redes sociais ----------
  // Preencha o endereço de cada rede. As que ficarem vazias não aparecem no site.
  var REDES = [
    ["instagram", "Instagram", "https://www.instagram.com/jogositiosabia/"],
    ["tiktok", "TikTok", "https://www.tiktok.com/@jogositiosabia"],
    ["x", "X", "https://x.com/jogositiosabia"],
    ["youtube", "YouTube", ""],
    ["facebook", "Facebook", ""],
    ["discord", "Discord", ""],
    ["twitch", "Twitch", ""],
    ["threads", "Threads", ""]
  ].filter(function (r) { return r[2]; });
  var SVG = "http://www.w3.org/2000/svg";
  document.querySelectorAll("[data-redes]").forEach(function (caixa) {
    if (!REDES.length || !window.ICONES) return;
    var lista = caixa.querySelector("ul") || caixa;
    REDES.forEach(function (r) {
      var a = el("a"); a.href = r[2]; a.target = "_blank"; a.rel = "me noopener";
      a.title = r[1]; a.setAttribute("aria-label", t("Sítio Sabiá no %s").replace("%s", r[1]));
      var svg = document.createElementNS(SVG, "svg"); svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
      var d = document.createElementNS(SVG, "path"); d.setAttribute("d", window.ICONES[r[0]]); svg.appendChild(d); a.appendChild(svg);
      var li = el("li"); li.appendChild(a); lista.appendChild(li);
    });
    caixa.hidden = false;
  });

  // ---------- números da vitrine ----------
  [[D.numeros.culturas, "culturas de horta"], [D.numeros.animais, "tipos de animais"], [D.numeros.peixes, "espécies de peixe"],
   [D.numeros.moradores, "moradores"], [D.numeros.festas, "festas no ano"]].forEach(function (n) {
    var li = el("li"); li.appendChild(el("b", n[0])); li.appendChild(document.createTextNode(t(n[1]))); $("numeros").appendChild(li);
  });

  // ---------- o ano no sítio ----------
  var CORES = ["#7fa04a", "#d99a2b", "#c65a26", "#5f8aa3"];
  var SEMANA = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  $("dias-estacao").textContent = D.dias;

  function grupo(titulo, itens, marca) {
    var s = el("section"); s.appendChild(el("h4", titulo));
    var ul = el("ul", null, "itens");
    itens.forEach(function (i) {
      var li = el("li", typeof i === "string" ? i : i.n);
      if (marca && i.rebrota) li.appendChild(el("small", t("rebrota")));
      ul.appendChild(li);
    });
    s.appendChild(ul); return s;
  }

  function mostraEstacao(i) {
    var e = D.estacoes[i], corpo = $("ano-corpo");
    corpo.textContent = "";
    corpo.setAttribute("aria-labelledby", "est-" + i);
    document.querySelectorAll("#estacoes button").forEach(function (b, k) {
      b.setAttribute("aria-selected", k === i ? "true" : "false"); b.tabIndex = k === i ? 0 : -1;
    });

    var folhinha = el("div", null, "folhinha"), grade = el("div", null, "folhinha-grade");
    SEMANA.forEach(function (s) { grade.appendChild(el("span", t(s), "sem")); });
    var festas = {}; e.festas.forEach(function (f) { festas[f.dia] = f; });
    for (var d = 1; d <= D.dias; d++) {
      var c = el("span", d);
      if (festas[d]) { c.className = "festa"; c.title = festas[d].n; }
      else if (d === D.feira) { c.className = "feira"; c.title = t("Dia de feira"); }
      grade.appendChild(c);
    }
    folhinha.appendChild(grade);
    var leg = el("ul", null, "legenda");
    e.festas.forEach(function (f) {
      var li = el("li"); li.appendChild(el("span", f.dia, "dia festa"));
      var tx = el("div"); tx.appendChild(el("b", f.n)); tx.appendChild(el("small", f.d)); li.appendChild(tx); leg.appendChild(li);
    });
    var lf = el("li"); lf.appendChild(el("span", D.feira, "dia feira"));
    var tf = el("div"); tf.appendChild(el("b", t("Dia de feira"))); tf.appendChild(el("small", t("Todo dia %d, em qualquer estação.").replace("%d", D.feira))); lf.appendChild(tf); leg.appendChild(lf);
    folhinha.appendChild(leg);
    corpo.appendChild(folhinha);

    var col = el("div", null, "colheitas");
    col.appendChild(grupo(t("Na lavoura"), e.culturas, true));
    col.appendChild(grupo(t("Flores"), e.flores));
    col.appendChild(grupo(t("No pomar"), e.frutas));
    col.appendChild(grupo(t("No mato"), e.mato));
    corpo.appendChild(col);
  }

  D.estacoes.forEach(function (e, i) {
    var b = el("button", e.n); b.type = "button"; b.id = "est-" + i; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "ano-corpo");
    b.style.setProperty("--cor", CORES[i]);
    b.addEventListener("click", function () { mostraEstacao(i); });
    $("estacoes").appendChild(b);
  });
  setas($("estacoes"), function (i) { mostraEstacao(i); });
  mostraEstacao(0);

  // setas do teclado para andar entre abas
  function setas(lista, escolhe) {
    lista.addEventListener("keydown", function (ev) {
      var bs = Array.prototype.slice.call(lista.querySelectorAll("button")), i = bs.indexOf(document.activeElement);
      if (i < 0 || (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft")) return;
      var n = (i + (ev.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length;
      ev.preventDefault(); escolhe(n, bs[n]); bs[n].focus();
    });
  }

  // ---------- listas das fichas ----------
  function def(id, itens, nome, texto) {
    itens.forEach(function (i) {
      var li = el("li"); li.appendChild(el("b", nome(i))); li.appendChild(el("span", texto(i))); $(id).appendChild(li);
    });
  }
  def("ferramentas", D.ferramentas, function (f) { return f.n; }, function (f) { return f.d; });
  $("niveis").textContent = D.niveis.join(t(", ")).toLowerCase();
  def("habilidades", D.habilidades, function (h) { return h.n; }, function (h) { return h.d; });
  D.bichos.forEach(function (b) {
    var tr = el("tr"); [b.n, b.onde, b.da, b.filhote].forEach(function (t) { tr.appendChild(el("td", t)); }); $("tabela-bichos").appendChild(tr);
  });
  def("estimacao", D.estimacao, function (b) { return b.n; }, function (b) { return b.d; });
  $("tamanhos").textContent = D.tamanhos.join(" · ");
  def("pontos", D.pontos, function (p) { return p.lugar; }, function (p) { return p.pontos.join(t(", ")); });
  $("n-peixes").textContent = D.peixes.length;
  D.peixes.forEach(function (p) { $("peixes").appendChild(el("li", p)); });
  def("maquinas", D.maquinas, function (m) { return m.n; }, function (m) { return m.d; });
  def("ajudantes", D.ajudantes, function (a) { return a.n + " (" + a.quem + ")"; }, function (a) { return a.d; });
  D.automacao.forEach(function (a) { $("automacao").appendChild(el("li", a)); });
  def("moradores", D.moradores, function (m) { return m.n; }, function (m) { return m.papel.charAt(0).toUpperCase() + m.papel.slice(1); });
  def("lojas", D.lojas, function (l) { return l.n; }, function (l) { return l.tem; });
  def("lugares", D.lugares, function (l) { return l.n; }, function (l) { return l.d; });

  // ---------- abas do almanaque (cada uma tem seu endereço: #bichos, #pesca...) ----------
  var abas = Array.prototype.slice.call(document.querySelectorAll("#abas button"));
  var nomes = abas.map(function (b) { return b.dataset.aba; });
  function abre(nome, rola) {
    if (nomes.indexOf(nome) < 0) nome = nomes[0];
    abas.forEach(function (b) {
      var on = b.dataset.aba === nome;
      b.setAttribute("aria-selected", on ? "true" : "false"); b.setAttribute("aria-controls", b.dataset.aba); b.tabIndex = on ? 0 : -1;
      $(b.dataset.aba).hidden = !on;
    });
    if (rola) $("abas").scrollIntoView({ block: "start" });
  }
  abas.forEach(function (b) {
    b.addEventListener("click", function () {
      abre(b.dataset.aba, false);
      try { history.replaceState(null, "", "#" + b.dataset.aba); } catch (e) { location.hash = b.dataset.aba; }
    });
  });
  setas($("abas"), function (i, b) { b.click(); });
  function daHash() { var h = location.hash.slice(1); if (nomes.indexOf(h) >= 0) abre(h, true); }
  abre(nomes[0], false); daHash();
  window.addEventListener("hashchange", daHash);

  // ---------- seletor de idioma: fecha ao clicar fora ou com Esc ----------
  var idi = document.querySelector(".idiomas");
  document.addEventListener("click", function (ev) { if (idi.open && !idi.contains(ev.target)) idi.open = false; });
  idi.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { idi.open = false; idi.querySelector("summary").focus(); } });

  // ---------- rolo de imagens ----------
  var rolo = $("rolo");
  function anda(sentido) {
    var passo = rolo.querySelector("figure").getBoundingClientRect().width + 18;
    rolo.scrollBy({ left: sentido * passo, behavior: "smooth" });
  }
  $("img-volta").addEventListener("click", function () { anda(-1); });
  $("img-vai").addEventListener("click", function () { anda(1); });
  rolo.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowRight") { ev.preventDefault(); anda(1); }
    if (ev.key === "ArrowLeft") { ev.preventDefault(); anda(-1); }
  });
})();
