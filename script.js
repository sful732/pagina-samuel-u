// A = Ambiental, M = Mecánica, C = Civil, S = Sistemas.
// Si una pregunta tiene varias letras, su peso se reparte entre ellas.
const PREGUNTAS = [
  ["Me gusta pasar tiempo en la naturaleza y me preocupa su cuidado.", "A"],
  ["Disfruto desarmar o armar aparatos para entender cómo funcionan.", "M"],
  ["Cuando veo un puente o un edificio, me pregunto cómo lo construyeron.", "C"],
  ["Me entretiene resolver acertijos lógicos o escribir código.", "S"],
  ["Me inquietan la contaminación del agua y del aire.", "A"],
  ["Los motores, las máquinas y los vehículos me llaman la atención.", "M"],
  ["Imagino cómo mejorar las calles, los drenajes y las vías de mi ciudad.", "C"],
  ["Aprendo rápido a usar aplicaciones y programas nuevos.", "S"],
  ["Me siento cómodo trabajando en campo, al aire libre, con sol o lluvia.", "AC"],
  ["Puedo imaginar con facilidad un objeto en 3D y verlo desde varios ángulos.", "MC"],
  ["Me gustaría crear apps, videojuegos o páginas web.", "S"],
  ["Me motivan el reciclaje y las energías renovables.", "AM"],
  ["Se me dan bien las matemáticas y la física aplicadas a problemas reales.", "MCS"],
  ["Prefiero las tareas prácticas con las manos a las puramente teóricas.", "MC"],
  ["Me gusta organizar datos y encontrar patrones en ellos.", "S"],
  ["Me atraen la química, la biología y los análisis de laboratorio.", "A"],
  ["Disfruto dibujando croquis, planos o esquemas.", "CM"],
  ["Si un programa falla, insisto hasta encontrar el error.", "S"],
  ["Me veo dirigiendo una obra y coordinando a un equipo de trabajadores.", "C"],
  ["Me interesa diseñar piezas, herramientas o mecanismos.", "M"],
  ["Me molesta que las empresas no respeten el medio ambiente y quiero cambiarlo.", "A"],
  ["Me gusta automatizar tareas repetitivas para ahorrar tiempo.", "SM"],
  ["Calculo con facilidad medidas, áreas y volúmenes.", "CM"],
  ["No me molesta pasar muchas horas frente a un computador.", "S"],
  ["Soy paciente y constante en proyectos que tardan meses o años.", "C"],
  ["Quisiera proponer soluciones al manejo de residuos y recursos naturales.", "A"],
  ["Me atraen los robots, los sensores y la electrónica.", "MS"],
  ["Me gusta planificar presupuestos, tiempos y materiales de un proyecto.", "CS"],
  ["Me atraen la inteligencia artificial y la ciberseguridad.", "S"],
  ["Me enorgullece ver algo físico y duradero que ayudé a construir.", "CM"],
];

const CARRERAS = {
  A: { nombre: "Ingeniería Ambiental", color: "var(--A)",
       texto: "Te mueve cuidar el entorno. Esta carrera combina química, biología y gestión para tratar agua, residuos y emisiones, y para diseñar proyectos sostenibles." },
  M: { nombre: "Ingeniería Mecánica", color: "var(--M)",
       texto: "Te atrae entender y diseñar cómo funcionan las cosas. Trabajarás con máquinas, energía, materiales, manufactura y automatización." },
  C: { nombre: "Ingeniería Civil", color: "var(--C)",
       texto: "Te ves construyendo lo que otros usan cada día. Planearás y dirigirás puentes, vías, edificios y obras hidráulicas." },
  S: { nombre: "Ingeniería de Sistemas", color: "var(--S)",
       texto: "Piensas en lógica, datos y automatización. Desarrollarás software, bases de datos, redes, inteligencia artificial y seguridad informática." },
};

const ESCALA = ["Muy en desacuerdo", "En desacuerdo", "Neutral", "De acuerdo", "Muy de acuerdo"];

const ICONOS = {
  "Ingeniería Ambiental": "🌿",
  "Ingeniería Mecánica": "⚙️",
  "Ingeniería Civil": "🏗️",
  "Ingeniería de Sistemas": "💻",
};

const $ = (id) => document.getElementById(id);

let respuestas = [], actual = 0;

function mostrar(id) {
  ["inicio", "test", "resultado"].forEach((s) => ($(s).hidden = s !== id));
}

function calcular() {
  const puntos = { A: 0, M: 0, C: 0, S: 0 };
  const maximo = { A: 0, M: 0, C: 0, S: 0 };
  PREGUNTAS.forEach(([, letras], i) => {
    const peso = 1 / letras.length;
    for (const l of letras) {
      puntos[l] += respuestas[i] * peso;
      maximo[l] += 5 * peso;
    }
  });
  return Object.keys(CARRERAS)
    .map((k) => ({ ...CARRERAS[k], porcentaje: Math.round((100 * puntos[k]) / maximo[k]) }))
    .sort((a, b) => b.porcentaje - a.porcentaje);
}

function empezar() {
  respuestas = [];
  actual = 0;
  mostrar("test");
  pintar();
}

function pintar() {
  $("contador").textContent = `Pregunta ${actual + 1} de ${PREGUNTAS.length}`;
  $("progreso").style.width = `${(actual / PREGUNTAS.length) * 100}%`;
  $("pregunta").textContent = PREGUNTAS[actual][0];
  $("atras").hidden = actual === 0;
  $("opciones").innerHTML = "";
  ESCALA.forEach((texto, i) => {
    const b = document.createElement("button");
    b.className = "opcion" + (respuestas[actual] === i + 1 ? " elegida" : "");
    b.textContent = texto;
    b.onclick = () => responder(i + 1);
    $("opciones").append(b);
  });
}

function responder(valor) {
  respuestas[actual] = valor;
  if (actual + 1 < PREGUNTAS.length) {
    actual++;
    pintar();
  } else {
    terminar();
  }
}

function terminar() {
  const datos = calcular();
  document.documentElement.style.setProperty("--ganadora", datos[0].color);
  $("insignia").textContent = ICONOS[datos[0].nombre];
  $("ganadora").textContent = datos[0].nombre;
  $("descripcion").textContent = datos[0].texto;
  $("barras").innerHTML = "";
  datos.forEach((c) => {
    const fila = document.createElement("div");
    fila.className = "fila";
    fila.innerHTML = `<header><span>${ICONOS[c.nombre]} ${c.nombre}</span><span>${c.porcentaje}%</span></header>
      <div class="pista"><div class="relleno" style="background:${c.color}"></div></div>`;
    $("barras").append(fila);
    requestAnimationFrame(() => requestAnimationFrame(() => (fila.querySelector(".relleno").style.width = c.porcentaje + "%")));
  });
  mostrar("resultado");
}

$("empezar").onclick = empezar;
$("reiniciar").onclick = empezar;
$("atras").onclick = () => { if (actual > 0) { actual--; pintar(); } };