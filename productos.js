/* =====================================================================
   SMARTWATCH 2x1 · PRODUCTOS, PROMO Y ENVÍOS
   Aquí se editan los relojes, los precios (por 2 unidades), el envío
   y la fecha en que termina la promo.
   ===================================================================== */

// Valor del envío según la ciudad
const ENVIOS = {
  bogota:   { nombre: "Bogotá y Soacha", valor: 10000 },
  nacional: { nombre: "Resto del país",  valor: 20000 }
};

// WhatsApp de la tienda (con 57 adelante, sin + ni espacios)
const WHATSAPP = "573138605888";

const TIENDA = {
  promo: {
    activo: true,
    titulo: "2x1 de Navidad",
    detalle: "Cada precio es por 2 unidades: te llevas dos relojes del mismo modelo.",
    termina: "2026-12-24T23:59:59-05:00"   // 24 de diciembre a medianoche, hora Colombia
  },
  productos: [
    { id: "x8", nombre: "X8 Unique Combination", precio: 130000, unidades: 2,
      incluye: ["Smartwatch X8", "Correa deportiva", "Audífonos inalámbricos", "Batería magnética portátil", "Cargador magnético para el reloj", "Cargador magnético para el celular", "Adaptador de corriente", "Cable USB-C a Lightning", "Manual en la caja"],
      foto: "img/x8.jpg", video: "img/x8-hd.mp4", poster: "img/x8-video.jpg", inventario: null },
    { id: "a58plus", nombre: "A58 Plus", precio: 130000, unidades: 2,
      incluye: ["Smartwatch A58", "2 correas deportivas", "Reloj clásico con pedrería", "Pulsera con pedrería", "Collar", "Anillo", "Par de aretes", "Cable de carga"],
      foto: "img/a58plus.jpg", video: "img/a58plus-hd.mp4", poster: "img/a58plus-video.jpg", inventario: null },
    { id: "t900", nombre: "T900 Ultra", precio: 60000, unidades: 2,
      incluye: ["Smartwatch T900 Ultra", "Correa deportiva", "Cargador magnético", "Manual en la caja"],
      foto: "img/t900-caja.jpg", video: "img/t900-hd.mp4", poster: "img/t900-video2.jpg", inventario: null },
    { id: "d14gs", nombre: "D14 GS Smart Watch Set", precio: 100000, unidades: 2,
      incluye: ["Smartwatch D14 GS", "Reloj clásico de buzo en acero", "7 correas intercambiables", "Cargador magnético", "Manual en la caja"],
      foto: "img/d14gs.jpg", video: "img/d14gs-hd.mp4", poster: "img/d14gs-video.jpg", inventario: null },
    { id: "i20", nombre: "Smartwatch i20", precio: 100000, unidades: 2,
      incluye: ["Smartwatch i20", "Audífonos inalámbricos", "7 correas intercambiables", "Cargador magnético", "Manual en la caja"],
      foto: "img/i20.jpg", video: "img/i20-hd.mp4", poster: "img/i20-video.jpg", inventario: null }
  ]
};

if (typeof module !== "undefined") module.exports = { ENVIOS, WHATSAPP, TIENDA };
