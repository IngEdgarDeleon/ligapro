// app.js — LigaPro: gestor de torneos con guardado en el navegador (localStorage).
const $ = (s) => document.querySelector(s);
const KEY_EQ = "ligapro_equipos";
const KEY_PA = "ligapro_partidos";

let equipos = [];
let partidos = [];

// ---------- Persistencia ----------
function cargar() {
  try { equipos = JSON.parse(localStorage.getItem(KEY_EQ)) || []; } catch { equipos = []; }
  try { partidos = JSON.parse(localStorage.getItem(KEY_PA)) || []; } catch { partidos = []; }
}
function guardar() {
  localStorage.setItem(KEY_EQ, JSON.stringify(equipos));
  localStorage.setItem(KEY_PA, JSON.stringify(partidos));
}

// ---------- Acciones ----------
function agregarEquipo(nombre) {
  nombre = nombre.trim();
  if (!nombre) return;
  if (equipos.some((e) => e.nombre.toLowerCase() === nombre.toLowerCase())) {
    alert("Ya existe un equipo con ese nombre");
    return;
  }
  equipos.push({ id: Date.now(), nombre });
  guardar();
  render();
}
function eliminarEquipo(id) {
  if (!confirm("¿Eliminar el equipo? También se borrarán sus partidos.")) return;
  equipos = equipos.filter((e) => e.id !== id);
  partidos = partidos.filter((p) => p.localId !== id && p.visitanteId !== id);
  guardar();
  render();
}
function agregarPartido(localId, visitanteId, gl, gv) {
  if (localId === visitanteId) { alert("Un equipo no puede jugar contra sí mismo"); return; }
  partidos.unshift({ id: Date.now(), localId, visitanteId, gl, gv });
  guardar();
  render();
}
function eliminarPartido(id) {
  partidos = partidos.filter((p) => p.id !== id);
  guardar();
  render();
}

const nombreDe = (id) => (equipos.find((e) => e.id === id) || {}).nombre || "—";
const inicial = (nombre) => nombre.trim().charAt(0).toUpperCase();

// ---------- Cálculo de la tabla ----------
function calcularTabla() {
  const stats = {};
  equipos.forEach((e) => {
    stats[e.id] = { id: e.id, nombre: e.nombre, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, pts: 0 };
  });
  partidos.forEach((p) => {
    const L = stats[p.localId], V = stats[p.visitanteId];
    if (!L || !V) return;
    L.pj++; V.pj++;
    L.gf += p.gl; L.gc += p.gv;
    V.gf += p.gv; V.gc += p.gl;
    if (p.gl > p.gv) { L.pg++; L.pts += 3; V.pp++; }
    else if (p.gl < p.gv) { V.pg++; V.pts += 3; L.pp++; }
    else { L.pe++; V.pe++; L.pts++; V.pts++; }
  });
  return Object.values(stats)
    .map((s) => ({ ...s, dif: s.gf - s.gc }))
    .sort((a, b) => b.pts - a.pts || b.dif - a.dif || b.gf - a.gf || a.nombre.localeCompare(b.nombre));
}

// ---------- Render ----------
function render() {
  renderTabla();
  renderResultados();
  renderPartidosForm();
  renderEquipos();
  llenarSelects();
}

function renderTabla() {
  const tabla = calcularTabla();
  const body = $("#tabla-body");
  body.innerHTML = "";
  $("#tabla-vacia").hidden = tabla.length !== 0;
  tabla.forEach((s, i) => {
    const tr = document.createElement("tr");
    if (i === 0 && s.pj > 0) tr.className = "lider";
    const dif = s.dif > 0 ? "+" + s.dif : s.dif;
    tr.innerHTML = `
      <td><span class="pos-num">${i + 1}</span></td>
      <td class="izq equipo"></td>
      <td>${s.pj}</td><td>${s.pg}</td><td>${s.pe}</td><td>${s.pp}</td>
      <td>${dif}</td><td class="pts">${s.pts}</td>`;
    tr.querySelector(".equipo").textContent = s.nombre;
    body.appendChild(tr);
  });
}

function tarjetaResultado(p, conBorrar) {
  const el = document.createElement("div");
  el.className = "resultado";
  el.innerHTML = `
    <span class="eq local"></span>
    <span class="score">${p.gl} - ${p.gv}</span>
    <span class="eq visitante"></span>
    ${conBorrar ? '<button class="quitar" aria-label="Eliminar">🗑️</button>' : ""}`;
  el.querySelector(".local").textContent = nombreDe(p.localId);
  el.querySelector(".visitante").textContent = nombreDe(p.visitanteId);
  if (conBorrar) el.querySelector(".quitar").addEventListener("click", () => eliminarPartido(p.id));
  return el;
}

function renderResultados() {
  const cont = $("#lista-resultados");
  cont.innerHTML = "";
  $("#sin-partidos").hidden = partidos.length !== 0;
  partidos.slice(0, 5).forEach((p) => cont.appendChild(tarjetaResultado(p, false)));
}

function renderPartidosForm() {
  const cont = $("#lista-partidos");
  cont.innerHTML = "";
  $("#sin-partidos2").hidden = partidos.length !== 0;
  partidos.forEach((p) => cont.appendChild(tarjetaResultado(p, true)));
}

function renderEquipos() {
  const cont = $("#lista-equipos");
  cont.innerHTML = "";
  $("#sin-equipos").hidden = equipos.length !== 0;
  equipos.forEach((e) => {
    const el = document.createElement("div");
    el.className = "equipo-item";
    el.innerHTML = `
      <span class="escudo">${inicial(e.nombre)}</span>
      <span class="nombre"></span>
      <button class="quitar" aria-label="Eliminar">🗑️</button>`;
    el.querySelector(".nombre").textContent = e.nombre;
    el.querySelector(".quitar").addEventListener("click", () => eliminarEquipo(e.id));
    cont.appendChild(el);
  });
}

function llenarSelects() {
  const opciones = equipos.map((e) => `<option value="${e.id}">${e.nombre}</option>`).join("");
  const local = $("#local"), visitante = $("#visitante");
  const vl = local.value, vv = visitante.value;
  local.innerHTML = opciones;
  visitante.innerHTML = opciones;
  if (vl) local.value = vl;
  if (vv) visitante.value = vv;
}

// ---------- Eventos ----------
$("#form-equipo").addEventListener("submit", (e) => {
  e.preventDefault();
  agregarEquipo($("#nombre-equipo").value);
  e.target.reset();
});

$("#form-partido").addEventListener("submit", (e) => {
  e.preventDefault();
  if (equipos.length < 2) { alert("Necesitas al menos 2 equipos"); return; }
  const localId = Number($("#local").value);
  const visitanteId = Number($("#visitante").value);
  const gl = Math.max(0, Number($("#goles-local").value) || 0);
  const gv = Math.max(0, Number($("#goles-visitante").value) || 0);
  agregarPartido(localId, visitanteId, gl, gv);
  $("#goles-local").value = 0;
  $("#goles-visitante").value = 0;
});

// Pestañas
document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".tab.activo").classList.remove("activo");
    document.querySelector(".vista.activa").classList.remove("activa");
    btn.classList.add("activo");
    $("#vista-" + btn.dataset.tab).classList.add("activa");
  });
});

// ---------- Inicio ----------
cargar();
render();
