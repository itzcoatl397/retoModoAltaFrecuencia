/* Funciones compartidas por todas las páginas. Los datos se cambian en config.js */
const $ = (s, d = document) => d.querySelector(s);
const $$ = (s, d = document) => [...d.querySelectorAll(s)];

/* ---------- Fechas (siempre en hora del centro de México) ---------- */
const dia = iso => new Date(iso + "T12:00:00Z");
const sumar = (iso, n) => new Date(dia(iso).getTime() + n * 864e5).toISOString().slice(0, 10);
const fmt = (iso, o) => new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", ...o }).format(dia(iso)).replace(",", "");
const largo = iso => fmt(iso, { weekday: "long", day: "numeric", month: "long" });
const hoy = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

/* ---------- Textos que salen de config.js ---------- */
const finReto = sumar(CONFIG.inicioReto, 6);
const palabras = CONFIG.nombreReto.split(" ");
const textos = {
  nombreReto: CONFIG.nombreReto,
  nombreInicio: palabras.slice(0, -2).join(" "),
  nombreFin: palabras.slice(-2).join(" "),
  correo: CONFIG.correo,
  domicilio: CONFIG.domicilio || "(pendiente: domicilio del responsable)",
  precio: CONFIG.precio,
  precioUsd: CONFIG.precioUsd,
  hora: CONFIG.hora,
  inicio: largo(CONFIG.inicioReto),
  fechas: `Del ${largo(CONFIG.inicioReto)} al ${largo(finReto)} de ${finReto.slice(0, 4)}`,
  preventa: largo(CONFIG.preventaHasta || "2000-01-01"),
  precioSeguimiento: CONFIG.precioSeguimiento,
  precioMentoria: CONFIG.precioMentoria || "Precio: te lo comparto en tu sesión de claridad",
  precioSeminario: CONFIG.precioSeminario || "Precio: te lo comparto en tu sesión de claridad"
};
$$("[data-txt]").forEach(e => { e.textContent = textos[e.dataset.txt]; });

const hayPreventa = !!CONFIG.preventaHasta && hoy() <= CONFIG.preventaHasta;
if (!CONFIG.domicilio) $$('[data-txt="domicilio"]').forEach(e => e.classList.add("pendiente"));
$$("[data-preventa]").forEach(e => { e.hidden = !hayPreventa; });
$$("[data-productos]").forEach(e => { e.hidden = !CONFIG.mostrarProductos; });
$$("[data-seguimiento]").forEach(e => { e.hidden = !CONFIG.precioSeguimiento; });

/* ---------- Enlaces: si falta alguno, se abre WhatsApp con el mensaje escrito ---------- */
const wa = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
$$("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); });
$$("[data-enlace]").forEach(a => { a.href = CONFIG[a.dataset.enlace]; });
$$("[data-link]").forEach(a => { a.href = CONFIG[a.dataset.link] || wa(a.dataset.sinLink); });
$$("[data-wa],[data-link],[data-enlace]").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });

/* ---------- Videos y audios: si el archivo no existe, se avisa sin romper la página ---------- */
function montarVideo(caja) {
  const auto = "auto" in caja.dataset;
  caja.innerHTML = "";
  const v = document.createElement("video");
  v.playsInline = true;
  v.preload = "metadata";
  if (caja.dataset.portada) v.poster = caja.dataset.portada;
  v.controls = !auto;
  v.setAttribute("aria-label", caja.dataset.titulo || "Video");
  v.onerror = () => {
    caja.innerHTML = `<p class="pronto">${caja.dataset.pronto || "Video disponible muy pronto"}</p>`;
    if (caja.dataset.portada) caja.style.backgroundImage = `url("${caja.dataset.portada}")`;
  };
  if (auto) {
    v.muted = v.loop = true;
    v.autoplay = !matchMedia("(prefers-reduced-motion:reduce)").matches;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sonido";
    b.innerHTML = '<span class="play"></span><span>Toca para ver con sonido</span>';
    b.onclick = () => { b.remove(); v.loop = v.muted = false; v.controls = true; v.currentTime = 0; v.play(); };
    caja.append(v, b);
  } else caja.append(v);
  v.src = caja.dataset.video;
}
$$("[data-video]").forEach(montarVideo);
$$("audio").forEach(a => {
  const falla = () => { a.outerHTML = "<p>El audio estará disponible aquí muy pronto.</p>"; };
  a.onerror = falla;
  a.src = a.dataset.src;
});

/* ---------- Testimonios ---------- */
const cajaT = $("#testimonios");
if (cajaT && CONFIG.testimonios.length) {
  for (const t of CONFIG.testimonios) {
    const f = document.createElement("figure"), m = document.createElement(t.video ? "video" : "img"), c = document.createElement("figcaption");
    f.className = "testi";
    m.src = t.video || t.imagen;
    if (t.video) { m.controls = true; m.preload = "metadata"; } else m.alt = `Mensaje de ${t.nombre}`;
    c.textContent = t.nombre;
    f.append(m, c);
    $(".g2", cajaT).append(f);
  }
  cajaT.hidden = false;
}

/* ---------- Ventana del formulario ---------- */
const modal = $("#modal");
if (modal) {
  $$(".js-abrir").forEach(b => { b.onclick = () => modal.showModal(); });
  $(".xb", modal).onclick = () => modal.close();
  modal.onclick = e => { if (e.target === modal) modal.close(); };
}

/* ---------- Horarios de la sesión de claridad ---------- */
const opciones = (caja, nombre, lista) => {
  if (caja) caja.innerHTML = lista.map(t => `<label><input type="radio" name="${nombre}" value="${t}" required><span>${t}</span></label>`).join("");
};
const proximos = [];
for (let n = 1; proximos.length < 8; n++) {
  const f = sumar(hoy(), n);
  if (![0, 6].includes(dia(f).getUTCDay())) proximos.push(fmt(f, { weekday: "short", day: "numeric", month: "short" }));
}
opciones($("#dias-sesion"), "dia", proximos);
opciones($("#horas-sesion"), "hora", CONFIG.horariosSesion);

/* ---------- WhatsApp con código de país ---------- */
const PAISES = [["🇲🇽", 52, "México"], ["🇺🇸", 1, "EE. UU. y Canadá"], ["🇪🇸", 34, "España"], ["🇦🇷", 54, "Argentina"], ["🇧🇴", 591, "Bolivia"], ["🇧🇷", 55, "Brasil"], ["🇨🇱", 56, "Chile"], ["🇨🇴", 57, "Colombia"], ["🇨🇷", 506, "Costa Rica"], ["🇨🇺", 53, "Cuba"], ["🇪🇨", 593, "Ecuador"], ["🇸🇻", 503, "El Salvador"], ["🇬🇹", 502, "Guatemala"], ["🇭🇳", 504, "Honduras"], ["🇳🇮", 505, "Nicaragua"], ["🇵🇦", 507, "Panamá"], ["🇵🇾", 595, "Paraguay"], ["🇵🇪", 51, "Perú"], ["🇵🇷", 1, "Puerto Rico"], ["🇩🇴", 1, "Rep. Dominicana"], ["🇺🇾", 598, "Uruguay"], ["🇻🇪", 58, "Venezuela"]];
$$("select[name=lada]").forEach(s => {
  s.innerHTML = PAISES.map(([b, c, n]) => `<option value="${c}">${b} +${c} ${n}</option>`).join("") + '<option value="">Otro país</option>';
  s.onchange = () => { s.form.whatsapp.placeholder = s.value ? "Tu número" : "Con código, ej. +44…"; s.form.whatsapp.setCustomValidity(""); };
});

// Devuelve el número completo (+525512345678) o "" si no es válido
function numeroCompleto(lada, texto) {
  let n = texto.replace(/\D/g, "");
  if (/^\s*(\+|00)/.test(texto) || !lada) {          // ya trae código de país
    n = n.replace(/^00/, "").replace(/^521(\d{10})$/, "52$1");
    return n.length >= 8 && n.length <= 15 ? "+" + n : "";
  }
  if (lada === "52" && /^521?\d{10}$/.test(n)) n = n.slice(-10);
  if (lada === "52" || lada === "1") return n.length === 10 ? `+${lada}${n}` : "";
  return n.length >= 7 && n.length <= 12 ? `+${lada}${n}` : "";
}

/* ---------- Formularios ---------- */
const guardar = d => { try { sessionStorage.setItem("maf", JSON.stringify(d)); } catch {} };
const leer = () => { try { return JSON.parse(sessionStorage.getItem("maf")) || {}; } catch { return {}; } };

// Envía el contacto a la URL de config.js. Devuelve true si salió.
async function enviar(datos) {
  if (!CONFIG.webhookContactos) return false;
  const url = CONFIG.webhookContactos, body = JSON.stringify(datos);
  try {
    return (await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body })).ok;
  } catch {
    // Algunos servicios no aceptan JSON directo desde el navegador: segundo intento en formato simple
    try { await fetch(url, { method: "POST", mode: "no-cors", body }); return true; } catch { return false; }
  }
}

// Página de pago de Hotmart con nombre y correo ya escritos; el código aliado viaja como origen de la venta (sck)
function urlPago(d) {
  const u = new URL(CONFIG.linkPago);
  u.searchParams.set("name", d.nombre);
  u.searchParams.set("email", d.correo);
  if (d.codigo) u.searchParams.set("sck", d.codigo);
  return u.href;
}

const acciones = {
  visualizacion(d, enviado) {
    guardar({ ...d, enviado });
    location.href = "gracias.html";
  },
  pago(d) {
    guardar(d);
    location.href = CONFIG.linkPago ? urlPago(d) : wa(`RETO. Hola, soy ${d.nombre} y quiero inscribirme al ${CONFIG.nombreReto} (${CONFIG.precio}). Mi correo es ${d.correo}.` + (d.codigo ? ` Código: ${d.codigo}.` : "") + (d.seguimiento ? " También quiero la sesión de seguimiento." : ""));
  },
  sesion(d, enviado, form) {
    if (!enviado) { location.href = wa(`Hola, soy ${d.nombre}. Quiero agendar mi sesión de claridad el ${d.dia} a las ${d.hora}. Mi meta: ${d.meta}. Me interesa: ${d.interes}.`); return; }
    form.innerHTML = '<h3>¡Listo! Recibí tu solicitud</h3><p>Te confirmo el día y la hora por WhatsApp.</p>';
    form.scrollIntoView({ block: "center" });
  }
};

$$("form[data-form]").forEach(form => {
  const previo = leer();
  ["nombre", "lada", "correo"].forEach(k => { if (form[k] && previo[k]) form[k].value = previo[k]; });
  if (previo.whatsapp && previo.lada !== undefined) form.whatsapp.value = previo.whatsapp.replace("+" + previo.lada, previo.lada ? "" : "+");
  if (form.whatsapp) form.whatsapp.oninput = e => e.target.setCustomValidity("");
  form.onsubmit = async e => {
    e.preventDefault();
    const tel = form.whatsapp, num = numeroCompleto(form.lada.value, tel.value);
    if (!num) {
      tel.setCustomValidity(["52", "1"].includes(form.lada.value) ? "Escribe tu WhatsApp a 10 dígitos" : "Revisa tu número de WhatsApp");
      tel.reportValidity();
      return;
    }
    const datos = { formulario: form.dataset.form, ...Object.fromEntries(new FormData(form)), whatsapp: num };
    const b = $("[type=submit]", form);
    b.disabled = true;
    const { lada, ...envio } = datos;
    const enviado = await enviar(envio);
    b.disabled = false;
    acciones[form.dataset.form](datos, enviado, form);
  };
});

/* ---------- Página de gracias ---------- */
if ($("#pedir-audio")) {
  const d = leer();
  $("#estado").textContent = d.enviado ? "¡Listo! Ya va en camino a tu WhatsApp" : "¡Listo! Ya puedes escucharla";
  $("#pedir-audio").href = wa(`AUDIO. Hola${d.nombre ? `, soy ${d.nombre}` : ""}. Quiero recibir mi visualización gratis.`);
}
