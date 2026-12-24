/* ============================================================
   DATOS DEL EMBUDO: este es el único archivo de código que
   necesitas editar. Cambia lo que está entre comillas.
   Lo que dejes vacío ("") usa WhatsApp o se oculta solo.
   ============================================================ */
const CONFIG = {
  // --- Contacto ---
  whatsapp: "525534480107",        // 52 + 10 dígitos, sin espacios
  correo: "contacto@modoaltafrecuencia.com", // contacto que aparece en el aviso de privacidad
  instagram: "https://www.instagram.com/franciscoj.gomezovando/",
  domicilio: "",                   // domicilio del responsable, obligatorio en el aviso

  // --- Reto ---
  nombreReto: "Reto de 7 Días de Creación Consciente",
  precio: "$1,060 MXN",
  precioUsd: "47 USD",
  inicioReto: "2027-01-11",        // año-mes-día del Día 1
  hora: "8:00 p.m. (centro de México)",

  // --- Preventa: pasada esta fecha, el bono desaparece solo de todas las páginas ---
  preventaHasta: "2026-12-20",

  // --- Enlaces por conectar ---
  linkPago: "https://pay.hotmart.com/B107740122U?off=kddh5huy", // página de pago de Hotmart
  webhookContactos: "",            // URL que recibe los formularios (ver LEEME.md, GoHighLevel)
  linkGrupoWhatsapp: "",           // https://chat.whatsapp.com/...
  linkZoom: "",                    // https://zoom.us/j/...
  linkIntegracion: "",             // acceso a los 21 días de integración
  cuadernoPdf: "",                 // "documentos/cuaderno-del-reto.pdf" cuando subas el PDF

  // --- Mentoría, seminario y sesión de claridad: true para mostrarlos ---
  mostrarProductos: false,

  // --- Precios por definir ---
  precioSeguimiento: "",           // sesión extra a 30 días; vacío = no se ofrece en el pago
  precioMentoria: "",
  precioSeminario: "",

  // --- Horarios de la sesión de claridad ---
  horariosSesion: ["10:00", "12:00", "17:00", "19:00"],

  // --- Testimonios: la sección aparece al agregar el primero ---
  // { video: "videos/testimonios/ana.mp4", nombre: "Ana, Pachuca" },
  // { imagen: "imagenes/testimonios/luis.jpg", nombre: "Luis, CDMX" },
  testimonios: []
};
