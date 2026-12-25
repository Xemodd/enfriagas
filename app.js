// Departamentos: para agregar uno nuevo, copia una línea y cambia el nombre.
// Para ponerle foto, escribe la ruta en "foto" (ej. "img/ferreteria.jpg").
var CATEGORIAS = [
  {nombre: "Ferretería", foto: "cat_1.png"},
  {nombre: "Mangueras de Occidente", foto: "cat_2.png"},
  {nombre: "Licuadoras", foto: "cat_3.png"},
  {nombre: "Refrigeración", foto: "cat_4.png"},
  {nombre: "Lavadoras", foto: "cat_5.png"},
  {nombre: "Refacciones para equipos de gas LP", foto: "cat_6.png"},
  {nombre: "Cocina", foto: "cat_7.png"},
  {nombre: "Muebles", foto: "cat_8.png"},
  {nombre: "Equipos electrónicos terminados", foto: "cat_9.png"},
  {nombre: "Calentadores de agua", foto: "cat_10.png"},
  {nombre: "Ollas exprés", foto: "cat_11.png"},
  {nombre: "Extractores", foto: "cat_12.png"},
  {nombre: "Secadoras", foto: "cat_13.png"},
  {nombre: "Servicios", foto: "cat_14.png"},
  {nombre: "Taladros y esmeriladoras (TYE)", foto: "cat_15.png"},
  {nombre: "Aire acondicionado", foto: "cat_16.png"},
  {nombre: "Hornos de microondas", foto: "cat_17.png"},
  {nombre: "Ventiladores", foto: "cat_18.png"}
];
var cont = document.getElementById("categorias-lista");
if (cont) {
  CATEGORIAS.forEach(function (c) {
    var card = document.createElement("article"); card.className = "cc";
    var f = document.createElement("div");
    if (c.foto) {
      var im = document.createElement("img"); im.src = c.foto; im.alt = c.nombre; im.loading = "lazy";
      im.style.cssText = "width:100%;height:120px;object-fit:cover;border-radius:10px"; f.appendChild(im);
    } else { f.className = "ph"; f.style.cssText = "height:120px;border-radius:10px"; f.textContent = "FOTO"; }
    var t = document.createElement("h3"); t.textContent = c.nombre;
    var a = document.createElement("a"); a.className = "btn"; a.href = "#"; a.setAttribute("data-wa", "");
    a.dataset.waText = "Hola, me interesa cotizar productos de " + c.nombre + "."; a.textContent = "Cotizar por WhatsApp";
    card.append(f, t, a); cont.appendChild(card);
  });
}

// Configuración del botón de WhatsApp
var WA_NUMBER = "5219512036655";
var MAP_QUERY = "Refrilav Electrodomésticos"; 
var MAP_LINK = "https://maps.app.goo.gl/mXkxVuoRV44Wej6j6";
var WA_TEXT = "Hola, me interesa cotizar una refacción. ¿Me pueden ayudar?";
document.querySelectorAll("[data-wa]").forEach(function (a) {
  var t = a.dataset.waText || WA_TEXT;
  a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t);
  a.target = "_blank"; a.rel = "noopener";
});

var mapFrame = document.getElementById("map-frame"), mapLink = document.getElementById("map-link");
if (mapFrame) mapFrame.src = "https://www.google.com/maps?q=" + encodeURIComponent(MAP_QUERY) + "&output=embed";
if (mapLink) mapLink.href = MAP_LINK || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(MAP_QUERY);

(function () {
  var s = document.querySelector(".slider"); if (!s) return;
  var track = s.querySelector(".track"), dots = s.querySelector(".dots");
  var n = track.children.length, i = 0, t, ms = 4500; // 4500 = 4.5 segundos
  for (var k = 0; k < n; k++) (function (k) {
    var b = document.createElement("button"); b.type = "button";
    b.setAttribute("aria-label", "Ir a la imagen " + (k + 1));
    b.onclick = function () { go(k); restart(); }; dots.appendChild(b);
  })(k);
  function go(x) {
    i = (x + n) % n; track.style.transform = "translateX(-" + i * 100 + "%)";
    [].forEach.call(dots.children, function (b, j) { b.classList.toggle("on", j === i); });
  }
  function start() {
    if (n > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      t = setInterval(function () { go(i + 1); }, ms);
  }
  function restart() { clearInterval(t); start(); }
  s.addEventListener("mouseenter", function () { clearInterval(t); });
  s.addEventListener("mouseleave", restart);
  go(0); start();
})();
