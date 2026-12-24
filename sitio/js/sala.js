/* Sala del Reto: contenido de los 7 días */
// [título, de qué trata, tarea]
const DIAS = [
  ["Despierta al jugador consciente", "Deja de vivir en piloto automático y conviértete en protagonista de tu propia vida.", "La tarea se explica al final de la sesión."],
  ["Define el juego que quieres jugar", "Descubre qué deseas experimentar y transforma tu deseo ardiente en un propósito definido.", "La tarea se explica al final de la sesión."],
  ["Conéctate con la Fuente", "Cultiva tu conexión espiritual, fortalece tu fe y aprende a alinear cuerpo, mente y espíritu.", "La tarea se explica al final de la sesión."],
  ["Vive en conciencia de abundancia", "Transforma tu relación con la prosperidad y descubre el poder de la gratitud, de dar y de recibir.", "La tarea se explica al final de la sesión."],
  ["Crea primero en tu mente", "Aprende a dirigir tu imaginación, tus pensamientos y tus emociones hacia lo que deseas experimentar.", "La tarea se explica al final de la sesión."],
  ["Diseña la vida que quieres experimentar", "Construye tu mapa personal de vida y convierte tu visión en un plan de acción.", "La tarea se explica al final de la sesión."],
  ["Activa tu Modo Alta Frecuencia", "Integra lo aprendido en una práctica diaria de creación consciente, fe activa y acción.", "La tarea se explica al final de la sesión."]
];

// Día del Reto que toca hoy: 0 = Día 1. Negativo = aún no empieza. Mayor a 6 = ya terminó.
const hoyN = Math.round((dia(hoy()) - dia(CONFIG.inicioReto)) / 864e5);
let actual = Math.min(6, Math.max(0, hoyN));

$("#aviso").textContent = hoyN < 0 ? `Empezamos el ${textos.inicio}, ${CONFIG.hora}`
  : hoyN > 6 ? "El Reto terminó: aquí quedan tus grabaciones"
  : `Hoy es el Día ${hoyN + 1}, ${CONFIG.hora}`;
$("#entrar").hidden = hoyN > 6;

function pintar() {
  const [titulo, idea, tarea] = DIAS[actual], n = actual + 1;
  $("#days").innerHTML = DIAS.map((_, i) => `<button type="button" data-d="${i}" aria-pressed="${i === actual}">Día ${i + 1}</button>`).join("");
  $("#d-tag").textContent = `Día ${n}`;
  $("#d-titulo").textContent = titulo;
  $("#d-idea").textContent = idea;
  $("#d-tarea").textContent = tarea;
  $("#d-grabacion").textContent = `Grabación del Día ${n}: ${titulo}`;
  const v = $("#grabacion");
  v.dataset.video = `videos/grabaciones/dia-${n}.mp4`;
  v.dataset.pronto = `La grabación del Día ${n} aparece aquí al día siguiente de la sesión`;
  montarVideo(v);
  $("#d-siguiente").hidden = actual !== 6;
}
$("#days").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  actual = +b.dataset.d;
  pintar();
  $(`#days [data-d="${actual}"]`).focus();
};
pintar();
