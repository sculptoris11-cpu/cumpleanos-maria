/* =====================================================================
   CONTENIDO PERSONALIZABLE
   Cambia los textos, nombres, preguntas, fechas, fotos y premios aquí.
   No hace falta buscar textos por el HTML ni tocar las funciones del juego.
   Las fotos aceptan una ruta local (por ejemplo "fotos/nosotros.jpg") o
   una dirección web. En parejas de Memory, usa `imagen` O `simbolo` y escribe
   siempre una `descripcion`. Puedes añadir/quitar parejas duplicando o borrando
   objetos del array. En el quiz, `correcta` empieza en 0 (primera respuesta).
   Añade preguntas copiando un objeto completo dentro de `preguntas`.
   En corazones, `duracion` está en segundos y `velocidad` en milisegundos:
   un número menor hace que el corazón se mueva más rápido. En el puzzle,
   usa filas/columnas entre 2 y 6 y cambia `imagen` por vuestra fotografía.
   ===================================================================== */
const CONTENIDO = {
  nombre: "María",
  fecha: "7 de enero de 2027",
  edad: 20,
  tituloPagina: "Una aventura de cumpleaños",

  bienvenida: {
    etiqueta: "Una aventura para mi papoi favorita",
    saludo: "Para mi Papoi, mi persona favorita",
    titulo: "María, hoy\nla historia va de ti.",
    descripcion: "Un paseo por nuestros recuerdos, algunos juegos y una sorpresa que te espera al final.",
    boton: "Empezar la aventura",
    sello: "años\nbrillando",
    pista: "Sigue las pistas y desbloquea cada recuerdo"
  },

  navegacion: {
    historia: "Nuestra historia",
    fotos: "Fotografías",
    juegos: "Minijuegos",
    pistas: "Pistas",
    recuerdos: "Recompensas",
    carta: "Carta final",
    inicio: "Volver al inicio"
  },

  historia: {
    etiqueta: "01 · El principio de todo",
    titulo: "Nuestra historia",
    descripcion: "Una colección de momentos que todavía me hacen sonreír. Puedes cambiar cada fecha y texto por uno vuestro.",
    eventos: [
      { fecha: "El comienzo", titulo: "Cuando nos conocimos", texto: "Ese primer día que me llevaste a casa sin saberlo, iba a convertirse en algo tan bonito." },
      { fecha: "Un día especial", titulo: "Nuestra primera aventura", texto: "El día del Pocillo, como me lancé porque ya no aguantaba más. Que bonito fue." },
      { fecha: "Un recuerdo favorito", titulo: "Nuestro lugar feliz", texto: "Ese sitio al que volvería mil veces, es tu casa. Iría despues de dar clase, entrenar o simplemente porque sí." },
      { fecha: "Hoy", titulo: "Y todo lo que nos queda", texto: "Más paseos, más historias y muchos cumpleaños que celebrar a tu lado." }
    ]
  },

  galeria: {
    etiqueta: "02 · Recuerdos para guardar",
    titulo: "Pequeños instantes,\npara siempre.",
    descripcion: "Pulsa una foto para verla más grande. Cambia las imágenes, fechas y textos por vuestros recuerdos.",
    nota: "Cada foto guarda una historia",
    fotos: [
      { imagen: "./Fotos/7.jpeg", alt: "Un huevo y un bello super felices en el bus", fecha: "14 · 10 · 2026", texto: "Aquel día que estabamos guapisimos" },
      { imagen: "./Fotos/6.jpeg", alt: "Tristes porque ya nos echabamos de menos aunque estabamos juntos", fecha: "el día de getafe", texto: "Nos dejaron el salón a nosotros solos" },
      { imagen: "./Fotos/WhatsApp Image 2026-11-29 at 18.55.30.jpeg", alt: "papois super enamorados", fecha: "Dia de los juegos el hambre", texto: "Un día sencillo, de los mejores" },
      { imagen: "./Fotos/9.jpeg", alt: "Yendo a clase super guapos", fecha: "Dia random de clase", texto: "Eres la mejor" },
      { imagen: "./Fotos/10.jpeg", alt: "Antes de panda", fecha: "Fin de examenes", texto: "De esos días que se quedan cerquita" },
      { imagen: "./Fotos/WhatsApp Image 2026-12-22 at 12.11.11.jpeg", alt: "Flores porque te las mereces", fecha: "2-12-2026", texto: "Simplemente te las mereces" }
    ]   
  },

  juegos: {
    etiqueta: "03 · Un rato para jugar",
    titulo: "Cuatro retos,\ncuatro recuerdos.",
    descripcion: "Completa los juegos para sumar estrellas. Cada reto terminado desbloquea una nueva recompensa.",
    memoria: {
      titulo: "Memory de corazones",
      descripcion: "Encuentra las parejas. Puedes usar una foto o un emoji por pareja.",
      boton: "Barajar y empezar",
      victoria: "¡Memoria increíble! Has encontrado todas las parejas.",
      parejas: [
        { simbolo: "❤️", descripcion: "Un corazón" },
        { simbolo: "🚗", descripcion: "Un paseo en coche" },
        { simbolo: "🍓", descripcion: "Fresas" },
        { simbolo: "🏀", descripcion: "Una pelota" },
        { simbolo: "🍫", descripcion: "Chocolate" },
        { simbolo: "💌", descripcion: "Una carta de amor" }
        // Para usar una foto, reemplaza un objeto por:
        // { imagen: "fotos/recuerdo.jpg", descripcion: "Nuestro paseo" }
        // Cada objeto crea una pareja; puedes añadir o quitar objetos para cambiar la dificultad.
      ]
    },
    quiz: {
      titulo: "¿Cuánto nos conocemos?",
      descripcion: "Contesta las preguntas. Puedes añadir tantas como quieras y elegir cuántos aciertos hacen falta.",
      // 2 significa que hacen falta dos respuestas correctas, aunque haya más preguntas.
      aciertosNecesarios: 2,
      boton: "Empezar el quiz",
      comprobar: "Comprobar respuesta",
      siguiente: "Siguiente pregunta",
      terminar: "Ver resultado",
      acierto: "¡Eso es!",
      error: "Casi… prueba otra vez.",
      victoria: "¡Perfecto! Has conseguido los aciertos necesarios.",
      // Este mensaje aparece si al final no se alcanza aciertosNecesarios.
      resultadoInsuficiente: "¡Buen intento! Puedes repetir el quiz cuando quieras."
    },
    corazones: {
      titulo: "Atrapa corazones",
      descripcion: "Haz clic en los corazones que aparecen antes de que termine el tiempo.",
      boton: "Empezar a jugar",
      puntuacionObjetivo: 8,
      duracion: 18,
      velocidad: 700,
      victoria: "¡Qué reflejos! Has atrapado todos los corazones.",
      tiempoAgotado: "Se acabó el tiempo. Puedes intentarlo otra vez."
    },
    puzzle: {
      titulo: "Puzzle de un recuerdo",
      descripcion: "Arrastra cada pieza hasta el lugar que le corresponde. También puedes seleccionar una pieza y luego su casilla.",
      boton: "Mezclar piezas",
      victoria: "¡Puzzle resuelto! Cada pieza ha vuelto a su sitio.",
      // Fotografía independiente de galeria.fotos. Usa la ruta relativa desde index.html.
      imagen: "Fotos/4.jpeg",
      descripcionImagen: "A punto de arrancarme las pestañas.",
      // Cambia filas y columnas para elegir el tamaño; el valor inicial es 3 × 3.
      filas: 3,
      columnas: 3,
      zonaTablero: "Lugar donde completar el puzle",
      zonaPiezas: "Piezas disponibles: arrástralas al tablero",
      eligeUnaPieza: "Primero selecciona una pieza.",
      piezaSeleccionada: "Pieza seleccionada. Elige ahora su casilla.",
      colocacionIncorrecta: "Esa pieza vuelve a la bandeja. Prueba otra casilla."
    },
    // Añade preguntas copiando una línea y cambiando texto, respuestas e índice correcto.
    preguntas: [
      { pregunta: "¿Cual es tu apodo más característico?", respuestas: ["Amor", "Princesa", "Mclovin"], correcta: 2 },
      { pregunta: "¿Qué es lo que mas nos gusta hacer juntos?", respuestas: ["Estudiar", "Gordear", "Currar:("], correcta: 1 },
      { pregunta: "¿Qué nos queda por hacer?", respuestas: ["Viajar por todo el mundo", "Puntillo...", "Facturas"], correcta: 0 }
    ],
  },

  pistas: {
    etiqueta: "04 · Palabras encontradas",
    titulo: "La colección de pistas",
    descripcion: "Cada minijuego guarda una palabra aquí. Repite los juegos si quieres: las pistas que ya tienes se quedan guardadas.",
    palabraBloqueada: "Aún por descubrir",
    palabraDesbloqueada: "Palabra encontrada",
    mensajeConseguida: "Pista conseguida",
    lista: [
      // Conserva estos id (memory, quiz, catch, puzzle y misterio) porque los enlaza el código.
      // Puedes cambiar libremente las etiquetas y las palabras.
      { id: "memory", etiqueta: "Memory", palabra: "LA" },
      { id: "quiz", etiqueta: "Quiz", palabra: "MEJOR" },
      { id: "catch", etiqueta: "Corazones", palabra: "PAPOI" },
      { id: "puzzle", etiqueta: "Puzzle", palabra: "DEL" },
      { id: "misterio", etiqueta: "Misterio final", palabra: "MUNDO" }
    ],
    misterio: {
      titulo: "Resuelve el misterio",
      descripcion: "Completa la frase con la palabra que falta: «LA MEJOR PAPOI DEL…»",
      placeholder: "Escribe la última palabra",
      boton: "Revelar última pista",
      respuestaIncorrecta: "Esa no es. Mira las palabras que has reunido e inténtalo otra vez.",
      faltanPistas: "Primero completa los cuatro minijuegos y reúne sus palabras.",
      respuestaCorrecta: "¡Misterio resuelto! Ya tienes la última palabra.",
      yaResuelto: "Misterio resuelto"
    }
  },

  recompensas: {
    etiqueta: "05 · Un detalle por cada reto",
    titulo: "Tus recuerdos\ndesbloqueables.",
    descripcion: "Cada juego que completas te acerca a una nueva sorpresa. Pulsa «Abrir recompensa» cuando esté disponible.",
    botonBloqueado: "Aún bloqueada",
    botonAbrir: "Abrir recompensa",
    abierto: "Recompensa descubierta",
    lista: [
      { nivel: 1, titulo: "Un abrazo que vale por mil", texto: "Canjeable por un abrazo largo, sin mirar el reloj." },
      { nivel: 2, titulo: "Unos pequeños bombones", texto: "Un detallito para gordear como msolo nosotros sabemos." },
      { nivel: 3, titulo: "Un peluche", texto: "Lo que no te esperabas es que fuera un peluche con mi cara." },
      { nivel: 4, titulo: "Tambien fotitos fisicas", texto: "Que esto de la página está muy bien pero tambien hay que decorar la habitación." }
    ]
  },

  cancion: {
    url: "https://audiomack.com/trapenlacasa/song/ahora-me-llama-remix",
    titulo: "Ahora Me Llama (Remix)",
    artistas: "Juhn, Bryant Myers, Anonimus, Noriel, Brytiago y Miky Woodz"
  },

  carta: {
    etiqueta: "06 · La última sorpresa",
    pretexto: "Y antes de que termine este detallito super gordo…",
    titulo: "Hay algo que\nquisiera decirte.",
    descripcion: "Has llegado hasta aquí. Ahora sí: esta parte es solo para ti.",
    botonAbrir: "Abrir mi carta",
    botonCerrar: "Cerrar mi carta",
    parrafos: [
      "Feliz cumpleaños, Papoi. Hoy celebramos tus 20 años y también todo lo que hemos pasado juntos, que no ha sido mucho tiempo, lo has hecho sentir como los días más bonitos de mi vida. Y eso que nos vemos practicamente todos los días.",
      "Gracias por tu risa, por tu forma tan bonita de mirarme, por apoyarme siempre en todo y por hacer especiales hasta los días más normales. Haces que me encante ir a clase y que nunca atienda por siempre estarte mirando",
      "Ojalá este año lo pasemos juntos riéndonos y siendo tan felices como lo somos todos los días. Yo espero acompañarte en muchas de esas aventuras y como por toda la vida."
    ],
    firma: "Te quiero muchísimo. Feliz cumpleaños, María. ♡"
  },

  pie: {
    texto: "Hecho con amor, Santi",
    cierre: "Un recuerdo para volver a abrir"
  },

  interfaz: {
    progreso: "Progreso de la aventura",
    navegacion: "Navegación principal",
    nivel: "Nivel",
    nivelRecompensa: "Nivel",
    puntos: "retos completados",
    juegoCompletado: "Reto completado",
    movimientos: "Movimientos",
    parejas: "Parejas",
    pregunta: "Pregunta",
    corazones: "Corazones",
    tiempo: "Tiempo",
    reclamar: "Recompensa abierta",
    reiniciar: "Volver a empezar",
    verCarta: "Continuar hasta la carta",
    verGaleria: "Ver los recuerdos",
    cerrar: "Cerrar",
    imagen: "Fotografía ampliada",
    memoriaA11y: "Carta de memoria",
    piezaVacia: "Espacio vacío del puzzle",
    piezaPuzzle: "Pieza del puzzle",
    corazonA11y: "Atrapar corazón",
    palabraDePista: "Palabra de pista",
    aciertos: "Aciertos",
    necesarios: "Necesarios",
    sinPreguntas: "Añade al menos una pregunta en CONTENIDO.juegos.preguntas.",
    errorAlmacenamiento: "Este navegador no permite guardar el progreso; puedes seguir jugando igualmente."
  }
};

const app = document.querySelector("#app");
const LEGACY_STORAGE_KEY = "aventura-cumple-maria-v1";
const SESSION_STORAGE_KEY = "aventura-cumple-maria-session-v2";
const GAME_IDS = ["memory", "quiz", "catch", "puzzle"];
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const textWithLines = (value) => escapeHTML(value).replace(/\n/g, "<br>");
// Acepta enlaces web y rutas locales relativas como "Fotos/7.jpeg" o "./Fotos/7.jpeg".
// Bloquea protocolos ejecutables como javascript: para que las imágenes sigan siendo seguras.
const safeURL = (value) => {
  const url = String(value || "").trim();
  if (/^https?:\/\//i.test(url) || /^(\.\.?\/|\/)/.test(url)) return escapeHTML(url);
  if (/^[a-z][a-z\d+.-]*:/i.test(url)) return "";
  return escapeHTML(url);
};

let state = { completed: [], claimed: [], clues: [], mysterySolved: false };
// Borra el guardado antiguo persistente: las partidas nuevas solo viven en esta pestaña.
try {
  localStorage.removeItem(LEGACY_STORAGE_KEY);
} catch { /* Live Server normalmente permite localStorage; si está bloqueado, se ignora. */ }
try {
  const saved = JSON.parse(sessionStorage.getItem(SESSION_STORAGE_KEY) || "null");
  if (saved && Array.isArray(saved.completed)) {
    const completed = [...new Set(saved.completed.filter((gameId) => GAME_IDS.includes(gameId)))];
    const allGamesComplete = GAME_IDS.every((gameId) => completed.includes(gameId));
    const mysterySolved = Boolean(saved.mysterySolved) && allGamesComplete;
    const clues = CONTENIDO.pistas.lista
      .filter((clue) => GAME_IDS.includes(clue.id) && completed.includes(clue.id))
      .map((clue) => clue.id);
    if (mysterySolved) clues.push("misterio");
    state = {
      completed,
      claimed: Array.isArray(saved.claimed) ? saved.claimed.filter((index) => Number.isInteger(index) && index >= 0 && index < CONTENIDO.recompensas.lista.length) : [],
      clues,
      mysterySolved
    };
  }
} catch { /* Una pestaña nueva empieza vacía si no puede leer sessionStorage. */ }

function saveState() {
  try { sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(state)); }
  catch { /* No interrumpimos la aventura si el navegador bloquea sessionStorage. */ }
  updateProgress();
}

function render() {
  const c = CONTENIDO;
  const songTitle = typeof c.cancion.titulo === "string" && c.cancion.titulo.trim() ? c.cancion.titulo.trim() : "Ahora Me Llama (Remix)";
  const songArtists = typeof c.cancion.artistas === "string" ? c.cancion.artistas.trim() : "";
  const audiomackEmbed = location.protocol === "file:"
    ? `<p class="audiomack-note">El reproductor integrado necesita que abras esta web desde una dirección HTTP o HTTPS.</p>`
    : `<div class="audiomack-frame-wrap"><iframe class="audiomack-player" title="${escapeHTML(songTitle)} · reproductor de Audiomack" src="https://audiomack.com/embed/song/trapenlacasa/ahora-me-llama-remix" scrolling="no" width="100%" height="252" scrollbars="no" frameborder="0" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  document.title = `${c.nombre} · ${c.tituloPagina}`;
  const nav = [
    ["historia", c.navegacion.historia], ["fotos", c.navegacion.fotos],
    ["juegos", c.navegacion.juegos], ["pistas", c.navegacion.pistas],
    ["recompensas", c.navegacion.recuerdos], ["carta", c.navegacion.carta]
  ];
  app.innerHTML = `
    <header class="topbar">
      <a class="brand" href="#inicio" aria-label="${escapeHTML(c.navegacion.inicio)}"><span class="brand-mark">♡</span><span>${escapeHTML(c.nombre)}<small>${escapeHTML(c.fecha)}</small></span></a>
      <nav class="main-nav" aria-label="${escapeHTML(c.interfaz.navegacion)}">${nav.map(([id, label]) => `<a href="#${id}">${escapeHTML(label)}</a>`).join("")}</nav>
      <a class="nav-progress" href="#recompensas" aria-label="${escapeHTML(c.interfaz.progreso)}"><span id="nav-progress-text">0 / 4</span><span class="nav-progress-track"><i id="nav-progress-fill"></i></span></a>
      <button class="menu-toggle" id="menu-toggle" type="button" aria-label="${escapeHTML(c.interfaz.juegos)}" aria-expanded="false"><span></span><span></span></button>
    </header>

    <main id="contenido">
      <section class="hero" id="inicio">
        <div class="hero-orbit hero-orbit--one"></div><div class="hero-orbit hero-orbit--two"></div>
        <span class="hero-sparkle sparkle-a">✧</span><span class="hero-sparkle sparkle-b">✦</span><span class="hero-sparkle sparkle-c">✧</span>
        <div class="hero-content">
          <p class="eyebrow hero-eyebrow"><span>✦</span> ${escapeHTML(c.fecha)} <span>✦</span></p>
          <p class="hero-pretitle">${escapeHTML(c.bienvenida.saludo)}</p>
          <h1>${textWithLines(c.bienvenida.titulo)}</h1>
          <p class="hero-copy">${escapeHTML(c.bienvenida.descripcion)}</p>
          <a class="button button--gold" href="#historia">${escapeHTML(c.bienvenida.boton)} <span>↘</span></a>
          <p class="hero-hint">${escapeHTML(c.bienvenida.pista)}</p>
        </div>
        <div class="hero-seal"><span>${escapeHTML(c.edad)}</span><small>${textWithLines(c.bienvenida.sello)}</small></div>
        <a class="hero-scroll" href="#historia" aria-label="${escapeHTML(c.navegacion.historia)}">↓</a>
      </section>

      <section class="story section" id="historia">
        <div class="section-heading reveal"><p class="eyebrow">${escapeHTML(c.historia.etiqueta)}</p><h2>${textWithLines(c.historia.titulo)}</h2><p>${escapeHTML(c.historia.descripcion)}</p></div>
        <div class="timeline">${c.historia.eventos.map((item, index) => `<article class="timeline-item reveal"><div class="timeline-marker">${String(index + 1).padStart(2, "0")}</div><div class="timeline-card"><p class="timeline-date">${escapeHTML(item.fecha)}</p><h3>${escapeHTML(item.titulo)}</h3><p>${escapeHTML(item.texto)}</p></div></article>`).join("")}</div>
        <a class="text-link" href="#fotos">${escapeHTML(c.interfaz.verGaleria)} <span>↘</span></a>
      </section>

      <section class="gallery-section section" id="fotos">
        <div class="section-heading section-heading--light reveal"><p class="eyebrow">${escapeHTML(c.galeria.etiqueta)}</p><h2>${textWithLines(c.galeria.titulo)}</h2><p>${escapeHTML(c.galeria.descripcion)}</p></div>
        <div class="polaroid-grid">${c.galeria.fotos.map((photo, index) => `<button class="polaroid reveal" type="button" data-photo="${index}" aria-label="${escapeHTML(photo.texto)}"><span class="polaroid-image"><img src="${safeURL(photo.imagen)}" alt="${escapeHTML(photo.alt)}" loading="lazy"><span class="photo-heart">♡</span></span><span class="polaroid-caption"><span class="memory-date">${escapeHTML(photo.fecha)}</span><span class="memory-copy">${escapeHTML(photo.texto)}</span></span></button>`).join("")}</div>
        <p class="gallery-note">✦ ${escapeHTML(c.galeria.nota)} ✦</p>
      </section>

      <section class="games-section section" id="juegos">
        <div class="section-heading reveal"><p class="eyebrow">${escapeHTML(c.juegos.etiqueta)}</p><h2>${textWithLines(c.juegos.titulo)}</h2><p>${escapeHTML(c.juegos.descripcion)}</p></div>
        <div class="game-grid">
          <article class="game-card game-card--memory reveal"><div class="game-number">01</div><h3>${escapeHTML(c.juegos.memoria.titulo)}</h3><p>${escapeHTML(c.juegos.memoria.descripcion)}</p><div class="game-status" id="memory-status" aria-live="polite"></div><div class="memory-board" id="memory-board"></div><button class="small-button" id="memory-start" type="button">${escapeHTML(c.juegos.memoria.boton)}</button></article>
          <article class="game-card game-card--quiz reveal"><div class="game-number">02</div><h3>${escapeHTML(c.juegos.quiz.titulo)}</h3><p>${escapeHTML(c.juegos.quiz.descripcion)}</p><div id="quiz-content" class="quiz-content"></div><button class="small-button" id="quiz-start" type="button">${escapeHTML(c.juegos.quiz.boton)}</button></article>
          <article class="game-card game-card--catch reveal"><div class="game-number">03</div><h3>${escapeHTML(c.juegos.corazones.titulo)}</h3><p>${escapeHTML(c.juegos.corazones.descripcion)}</p><div class="catch-arena" id="catch-arena"><span class="arena-hint">♡</span></div><div class="game-status" id="catch-status" aria-live="polite"></div><button class="small-button" id="catch-start" type="button">${escapeHTML(c.juegos.corazones.boton)}</button></article>
          <article class="game-card game-card--puzzle reveal"><div class="game-number">04</div><h3>${escapeHTML(c.juegos.puzzle.titulo)}</h3><p>${escapeHTML(c.juegos.puzzle.descripcion)}</p><div class="puzzle-layout"><div class="puzzle-board" id="puzzle-board" aria-label="${escapeHTML(c.juegos.puzzle.zonaTablero)}: ${escapeHTML(c.juegos.puzzle.descripcionImagen)}"></div><div class="puzzle-pieces" id="puzzle-pieces" aria-label="${escapeHTML(c.juegos.puzzle.zonaPiezas)}"></div></div><div class="game-status" id="puzzle-status" aria-live="polite"></div><button class="small-button" id="puzzle-start" type="button">${escapeHTML(c.juegos.puzzle.boton)}</button></article>
        </div>
      </section>

      <section class="clues-section section" id="pistas">
        <div class="section-heading reveal"><p class="eyebrow">${escapeHTML(c.pistas.etiqueta)}</p><h2>${textWithLines(c.pistas.titulo)}</h2><p>${escapeHTML(c.pistas.descripcion)}</p></div>
        <div class="clue-grid" id="clue-grid">${c.pistas.lista.map((clue, index) => `<article class="clue-card reveal ${state.clues.includes(clue.id) ? "is-found" : "is-hidden"}" data-clue="${escapeHTML(clue.id)}"><span class="clue-number">${String(index + 1).padStart(2, "0")}</span><span class="clue-label">${escapeHTML(clue.etiqueta)}</span><strong class="clue-word">${state.clues.includes(clue.id) ? escapeHTML(clue.palabra) : escapeHTML(c.pistas.palabraBloqueada)}</strong><span class="clue-state">${state.clues.includes(clue.id) ? escapeHTML(c.pistas.palabraDesbloqueada) : "♡"}</span></article>`).join("")}</div>
        <form class="mystery-box reveal" id="mystery-form">
          <div class="mystery-copy"><p class="eyebrow">${escapeHTML(c.pistas.misterio.titulo)}</p><p>${escapeHTML(c.pistas.misterio.descripcion)}</p></div>
          <div class="mystery-controls"><label class="visually-hidden" for="mystery-answer">${escapeHTML(c.pistas.misterio.placeholder)}</label><input id="mystery-answer" name="respuesta" type="text" autocomplete="off" placeholder="${escapeHTML(c.pistas.misterio.placeholder)}" ${state.mysterySolved ? "disabled" : "required"}><button class="small-button" id="mystery-submit" type="submit" ${state.mysterySolved ? "disabled" : ""}>${escapeHTML(state.mysterySolved ? c.pistas.misterio.yaResuelto : c.pistas.misterio.boton)}</button></div>
          <p class="mystery-status" id="mystery-status" aria-live="polite">${state.mysterySolved ? escapeHTML(c.pistas.misterio.respuestaCorrecta) : ""}</p>
        </form>
      </section>

      <section class="rewards-section section" id="recompensas">
        <div class="section-heading section-heading--light reveal"><p class="eyebrow">${escapeHTML(c.recompensas.etiqueta)}</p><h2>${textWithLines(c.recompensas.titulo)}</h2><p>${escapeHTML(c.recompensas.descripcion)}</p></div>
        <div class="progress-panel reveal"><div class="progress-copy"><span id="progress-count">0 / 4 ${escapeHTML(c.interfaz.puntos)}</span><span id="progress-level">Nivel 0</span></div><div class="progress-track"><i id="progress-fill"></i></div></div>
        <div class="reward-grid">${c.recompensas.lista.map((reward, index) => `<article class="reward-card reveal" data-reward="${index}"><span class="reward-level">${escapeHTML(c.interfaz.nivelRecompensa)} ${escapeHTML(reward.nivel)}</span><span class="reward-lock" aria-hidden="true">♡</span><h3>${escapeHTML(reward.titulo)}</h3><p>${escapeHTML(reward.texto)}</p><button class="reward-button" type="button" data-claim="${index}" disabled>${escapeHTML(c.recompensas.botonBloqueado)}</button><p class="reward-message" id="reward-message-${index}" aria-live="polite"></p></article>`).join("")}</div>
      </section>

      <section class="song-section section">
        <div class="song-card reveal"><div class="song-details"><p class="eyebrow">La canción</p><h2 class="audiomack-desktop-heading">${escapeHTML(songTitle)}</h2>${songArtists ? `<p class="audiomack-desktop-artists">${escapeHTML(songArtists)}</p>` : ""}<h2 class="audiomack-mobile-heading">Una canción<br>para nosotros</h2>${audiomackEmbed}<article class="audiomack-mobile-card"><img src="https://i.audiomack.com/wemadaboutreggaeton/1e4e28cc2d.webp" alt="Portada de ${escapeHTML(songTitle)}" width="1600" height="1600" loading="lazy"><div class="audiomack-mobile-copy"><h3>${escapeHTML(songTitle)}</h3>${songArtists ? `<p>${escapeHTML(songArtists)}</p>` : ""}</div><a class="audiomack-mobile-button" href="${escapeHTML(c.cancion.url)}" target="_blank" rel="noopener noreferrer">Escuchar en Audiomack</a></article><a class="audiomack-fallback" href="${escapeHTML(c.cancion.url)}" target="_blank" rel="noopener noreferrer">Abrir la canción en Audiomack ↗</a></div></div>
      </section>

      <section class="letter-section section" id="carta">
        <div class="letter-wrap reveal"><p class="eyebrow">${escapeHTML(c.carta.etiqueta)}</p><p class="letter-pretitle">${escapeHTML(c.carta.pretexto)}</p><h2>${textWithLines(c.carta.titulo)}</h2><p class="letter-description">${escapeHTML(c.carta.descripcion)}</p><button class="button button--outline" id="letter-toggle" type="button" aria-expanded="false">${escapeHTML(c.carta.botonAbrir)} <span>♡</span></button><div class="letter-paper" id="letter-paper" hidden>${c.carta.parrafos.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}<p class="letter-signature">${escapeHTML(c.carta.firma)}</p></div><a class="back-top" href="#inicio">${escapeHTML(c.navegacion.inicio)} ↑</a></div>
      </section>
    </main>
    <footer class="footer"><span>${escapeHTML(c.pie.texto)} · ${escapeHTML(c.nombre)}</span><span>♡</span><span>${escapeHTML(c.pie.cierre)}</span></footer>
    <div class="photo-modal" id="photo-modal" hidden><button class="modal-close" id="modal-close" type="button" aria-label="${escapeHTML(c.interfaz.cerrar)}">×</button><img id="modal-image" alt=""><div id="modal-caption"></div></div>
  `;
  bindUI();
  renderPuzzle();
  updateProgress();
  observeReveals();
}

function bindUI() {
  document.querySelector("#menu-toggle").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    document.querySelector(".main-nav").classList.toggle("is-open", open);
  });
  document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("is-open");
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  }));
  document.querySelectorAll(".polaroid").forEach((button) => button.addEventListener("click", () => openPhoto(Number(button.dataset.photo))));
  document.querySelector("#modal-close").addEventListener("click", closePhoto);
  document.querySelector("#photo-modal").addEventListener("click", (event) => { if (event.target.id === "photo-modal") closePhoto(); });
  document.addEventListener("keydown", handleModalKeys, { once: true });
  document.querySelector("#letter-toggle").addEventListener("click", toggleLetter);
  document.querySelector("#memory-start").addEventListener("click", startMemory);
  document.querySelector("#quiz-start").addEventListener("click", startQuiz);
  document.querySelector("#catch-start").addEventListener("click", startCatch);
  document.querySelector("#puzzle-start").addEventListener("click", shufflePuzzle);
  document.querySelector("#mystery-form").addEventListener("submit", solveMystery);
  document.querySelectorAll("[data-claim]").forEach((button) => button.addEventListener("click", () => claimReward(Number(button.dataset.claim))));
}

function observeReveals() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); currentObserver.unobserve(entry.target); }
  }), { threshold: 0.08, rootMargin: "0px 0px -25px 0px" });
  elements.forEach((element, index) => { element.style.transitionDelay = `${Math.min(index % 5, 4) * 55}ms`; observer.observe(element); });
}

function updateProgress() {
  const total = 4;
  const completed = Math.min(state.completed.length, total);
  const percent = total ? completed / total * 100 : 0;
  const navText = document.querySelector("#nav-progress-text");
  if (!navText) return;
  navText.textContent = `${completed} / ${total}`;
  document.querySelector("#nav-progress-fill").style.width = `${percent}%`;
  document.querySelector("#progress-count").textContent = `${completed} / ${total} ${CONTENIDO.interfaz.puntos}`;
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  document.querySelector("#progress-level").textContent = `${CONTENIDO.interfaz.nivel} ${completed}`;
  CONTENIDO.recompensas.lista.forEach((reward, index) => {
    const card = document.querySelector(`[data-reward="${index}"]`);
    const button = document.querySelector(`[data-claim="${index}"]`);
    if (!card || !button) return;
    const unlocked = completed >= reward.nivel;
    const claimed = state.claimed.includes(index);
    card.classList.toggle("is-unlocked", unlocked);
    card.classList.toggle("is-claimed", claimed);
    button.disabled = !unlocked || claimed;
    button.textContent = claimed ? CONTENIDO.interfaz.reclamar : unlocked ? CONTENIDO.recompensas.botonAbrir : CONTENIDO.recompensas.botonBloqueado;
  });
  renderClues();
}

function completeGame(gameId, message, statusElement) {
  if (!GAME_IDS.includes(gameId)) return;
  if (!state.completed.includes(gameId)) state.completed.push(gameId);
  const clue = CONTENIDO.pistas.lista.find((item) => item.id === gameId);
  if (clue && !state.clues.includes(clue.id)) state.clues.push(clue.id);
  saveState();
  if (statusElement) statusElement.textContent = clue
    ? `${message} · ${CONTENIDO.pistas.mensajeConseguida}: ${clue.palabra}`
    : message;
}

function renderClues() {
  CONTENIDO.pistas.lista.forEach((clue, index) => {
    const card = document.querySelector(`[data-clue="${clue.id}"]`);
    if (!card) return;
    const found = state.clues.includes(clue.id);
    card.classList.toggle("is-found", found);
    card.classList.toggle("is-hidden", !found);
    card.querySelector(".clue-word").textContent = found ? clue.palabra : CONTENIDO.pistas.palabraBloqueada;
    card.querySelector(".clue-state").textContent = found ? CONTENIDO.pistas.palabraDesbloqueada : "♡";
  });
}

function solveMystery(event) {
  event.preventDefault();
  const status = document.querySelector("#mystery-status");
  const form = event.currentTarget;
  if (!GAME_IDS.every((gameId) => state.completed.includes(gameId))) {
    status.textContent = CONTENIDO.pistas.misterio.faltanPistas;
    return;
  }
  const finalClue = CONTENIDO.pistas.lista.find((clue) => clue.id === "misterio");
  const answer = document.querySelector("#mystery-answer").value.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleUpperCase("es");
  const expected = finalClue.palabra.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleUpperCase("es");
  if (answer !== expected) {
    status.textContent = CONTENIDO.pistas.misterio.respuestaIncorrecta;
    return;
  }
  state.mysterySolved = true;
  if (!state.clues.includes(finalClue.id)) state.clues.push(finalClue.id);
  saveState();
  status.textContent = CONTENIDO.pistas.misterio.respuestaCorrecta;
  document.querySelector("#mystery-answer").disabled = true;
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  button.textContent = CONTENIDO.pistas.misterio.yaResuelto;
}

function toggleLetter() {
  const button = document.querySelector("#letter-toggle");
  const paper = document.querySelector("#letter-paper");
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  paper.hidden = !open;
  button.innerHTML = `${escapeHTML(open ? CONTENIDO.carta.botonCerrar : CONTENIDO.carta.botonAbrir)} <span>${open ? "↑" : "♡"}</span>`;
  if (open) paper.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function openPhoto(index) {
  const photo = CONTENIDO.galeria.fotos[index];
  if (!photo) return;
  const modal = document.querySelector("#photo-modal");
  const image = document.querySelector("#modal-image");
  image.src = photo.imagen;
  image.alt = photo.alt;
  document.querySelector("#modal-caption").innerHTML = `<span>${escapeHTML(photo.fecha)}</span><p>${escapeHTML(photo.texto)}</p>`;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  document.querySelector("#modal-close").focus();
}
function closePhoto() { document.querySelector("#photo-modal").hidden = true; document.body.classList.remove("modal-open"); }
function handleModalKeys(event) { if (event.key === "Escape") closePhoto(); document.addEventListener("keydown", handleModalKeys, { once: true }); }

function startMemory() {
  const board = document.querySelector("#memory-board");
  const status = document.querySelector("#memory-status");
  const pairs = CONTENIDO.juegos.memoria.parejas;
  if (!pairs.length) return;
  let cards = pairs.flatMap((pair, pairId) => [{ pair, pairId }, { pair, pairId }]);
  // Fisher–Yates mezcla sin favorecer algunas posiciones.
  for (let index = cards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]];
  }
  let first = null; let lock = false; let matches = 0; let moves = 0;
  status.textContent = `${CONTENIDO.interfaz.parejas}: 0 / ${pairs.length} · ${CONTENIDO.interfaz.movimientos}: 0`;
  const columns = Math.min(5, Math.max(2, Math.ceil(Math.sqrt(cards.length))));
  board.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  board.innerHTML = cards.map((card, index) => {
    const face = card.pair.imagen
      ? `<img src="${safeURL(card.pair.imagen)}" alt="${escapeHTML(card.pair.descripcion)}" loading="lazy">`
      : `<span class="memory-emoji" aria-hidden="true">${escapeHTML(card.pair.simbolo || "♡")}</span>`;
    return `<button class="memory-card" type="button" data-card="${index}" data-pair="${card.pairId}" aria-label="${escapeHTML(CONTENIDO.interfaz.memoriaA11y)}"><span class="memory-cover">?</span><span class="memory-content" hidden>${face}<span class="memory-description">${escapeHTML(card.pair.descripcion)}</span></span></button>`;
  }).join("");
  board.querySelectorAll(".memory-card").forEach((button, index) => button.addEventListener("click", () => {
    if (lock || button.classList.contains("is-found") || button.classList.contains("is-open")) return;
    button.querySelector(".memory-cover").hidden = true;
    button.querySelector(".memory-content").hidden = false;
    button.setAttribute("aria-label", cards[index].pair.descripcion);
    button.classList.add("is-open");
    if (first === null) { first = { button, pairId: cards[index].pairId }; return; }
    moves += 1;
    if (first.pairId === cards[index].pairId) {
      first.button.classList.add("is-found"); button.classList.add("is-found");
      first.button.classList.remove("is-open"); button.classList.remove("is-open");
      matches += 1; first = null;
      status.textContent = `${CONTENIDO.interfaz.parejas}: ${matches} / ${pairs.length} · ${CONTENIDO.interfaz.movimientos}: ${moves}`;
      if (matches === pairs.length) completeGame("memory", CONTENIDO.juegos.memoria.victoria, status);
    } else {
      lock = true; const previous = first; first = null;
      status.textContent = `${CONTENIDO.interfaz.parejas}: ${matches} / ${pairs.length} · ${CONTENIDO.interfaz.movimientos}: ${moves}`;
      window.setTimeout(() => {
        [previous.button, button].forEach((cardButton) => {
          cardButton.querySelector(".memory-cover").hidden = false;
          cardButton.querySelector(".memory-content").hidden = true;
          cardButton.setAttribute("aria-label", CONTENIDO.interfaz.memoriaA11y);
          cardButton.classList.remove("is-open");
        });
        lock = false;
      }, 750);
    }
  }));
}

function startQuiz() {
  const questions = CONTENIDO.juegos.preguntas;
  const box = document.querySelector("#quiz-content");
  const start = document.querySelector("#quiz-start");
  if (!questions.length) { box.textContent = CONTENIDO.interfaz.sinPreguntas; return; }
  start.hidden = true;
  let index = 0; let score = 0;
  const required = Math.max(0, Math.min(questions.length, Number(CONTENIDO.juegos.quiz.aciertosNecesarios) || 0));
  function showQuestion() {
    const question = questions[index];
    let answered = false;
    box.innerHTML = `<p class="quiz-counter">${escapeHTML(CONTENIDO.interfaz.pregunta)} ${index + 1} / ${questions.length} · ${escapeHTML(CONTENIDO.interfaz.aciertos)}: ${score} / ${required}</p><h4>${escapeHTML(question.pregunta)}</h4><div class="quiz-options">${question.respuestas.map((answer, answerIndex) => `<button class="quiz-option" type="button" data-answer="${answerIndex}">${escapeHTML(answer)}</button>`).join("")}</div><p class="quiz-feedback" aria-live="polite"></p><button class="small-button quiz-next" type="button" disabled>${escapeHTML(CONTENIDO.juegos.quiz.comprobar)}</button>`;
    const options = [...box.querySelectorAll(".quiz-option")];
    const next = box.querySelector(".quiz-next");
    options.forEach((option) => option.addEventListener("click", () => {
      if (answered) return;
      options.forEach((item) => item.classList.remove("selected")); option.classList.add("selected"); next.disabled = false;
    }));
    next.addEventListener("click", () => {
      if (answered) {
        if (index + 1 < questions.length) { index += 1; showQuestion(); return; }
        const won = score >= required;
        box.innerHTML = `<p class="quiz-win">${escapeHTML(won ? CONTENIDO.juegos.quiz.victoria : CONTENIDO.juegos.quiz.resultadoInsuficiente)}</p><p class="quiz-counter">${escapeHTML(CONTENIDO.interfaz.aciertos)}: ${score} / ${questions.length} · ${escapeHTML(CONTENIDO.interfaz.necesarios)}: ${required}</p>`;
        if (won) completeGame("quiz", CONTENIDO.juegos.quiz.victoria, box.querySelector(".quiz-win"));
        start.textContent = CONTENIDO.interfaz.reiniciar;
        start.hidden = false;
        return;
      }
      const selected = box.querySelector(".quiz-option.selected");
      if (!selected) return;
      const correct = Number(selected.dataset.answer) === Number(question.correcta);
      box.querySelector(".quiz-feedback").textContent = correct ? CONTENIDO.juegos.quiz.acierto : CONTENIDO.juegos.quiz.error;
      if (correct) score += 1;
      else selected.classList.add("wrong");
      answered = true;
      options.forEach((option) => { option.disabled = true; });
      next.disabled = false;
      next.textContent = index + 1 === questions.length ? CONTENIDO.juegos.quiz.terminar : CONTENIDO.juegos.quiz.siguiente;
    });
  }
  showQuestion();
}

let catchTimer = null;
let catchMoveTimer = null;
function startCatch() {
  const arena = document.querySelector("#catch-arena");
  const status = document.querySelector("#catch-status");
  const button = document.querySelector("#catch-start");
  window.clearInterval(catchTimer);
  window.clearInterval(catchMoveTimer);
  const goal = Math.max(1, Number(CONTENIDO.juegos.corazones.puntuacionObjetivo) || 1);
  const duration = Math.max(1, Number(CONTENIDO.juegos.corazones.duracion) || 1);
  const speed = Math.max(120, Number(CONTENIDO.juegos.corazones.velocidad) || 700);
  let count = 0; let seconds = duration;
  status.textContent = `${CONTENIDO.interfaz.corazones}: 0 / ${goal} · ${CONTENIDO.interfaz.tiempo}: ${seconds}`;
  button.disabled = true;
  arena.innerHTML = `<button class="catch-heart" type="button" aria-label="${escapeHTML(CONTENIDO.interfaz.corazonA11y)}">♡</button>`;
  const heart = arena.querySelector(".catch-heart");
  const moveHeart = () => { heart.style.left = `${5 + Math.random() * 78}%`; heart.style.top = `${5 + Math.random() * 70}%`; };
  moveHeart();
  catchMoveTimer = window.setInterval(moveHeart, speed);
  heart.addEventListener("click", () => {
    count += 1;
    if (count >= goal) {
      window.clearInterval(catchTimer); window.clearInterval(catchMoveTimer);
      arena.innerHTML = `<span class="arena-won">♡</span>`; button.disabled = false;
      completeGame("catch", CONTENIDO.juegos.corazones.victoria, status); return;
    }
    moveHeart(); status.textContent = `${CONTENIDO.interfaz.corazones}: ${count} / ${goal} · ${CONTENIDO.interfaz.tiempo}: ${seconds}`;
  });
  catchTimer = window.setInterval(() => {
    seconds -= 1;
    status.textContent = `${CONTENIDO.interfaz.corazones}: ${count} / ${goal} · ${CONTENIDO.interfaz.tiempo}: ${seconds}`;
    if (seconds <= 0) {
      window.clearInterval(catchTimer); window.clearInterval(catchMoveTimer);
      arena.innerHTML = `<span class="arena-hint">♡</span>`; button.disabled = false;
      status.textContent = CONTENIDO.juegos.corazones.tiempoAgotado;
    }
  }, 1000);
}

let puzzlePieces = [];
let puzzlePlaced = new Set();
let selectedPuzzlePiece = null;
let activePuzzleDrag = null;
let suppressPuzzleClick = false;
let puzzleImageSource = "";
let puzzleImageAspect = 1;
let puzzleImageRequest = 0;

function getPuzzleDimensions() {
  const rows = Math.max(2, Math.min(6, Math.floor(Number(CONTENIDO.juegos.puzzle.filas) || 3)));
  const columns = Math.max(2, Math.min(6, Math.floor(Number(CONTENIDO.juegos.puzzle.columnas) || 3)));
  return { rows, columns, size: rows * columns };
}

function shuffledPuzzlePieces(size) {
  const pieces = [...Array(size).keys()];
  for (let index = pieces.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [pieces[index], pieces[swapIndex]] = [pieces[swapIndex], pieces[index]];
  }
  if (pieces.every((piece, index) => piece === index) && pieces.length > 1) [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
  return pieces;
}

function puzzlePieceStyle(pieceId) {
  const { rows, columns } = getPuzzleDimensions();
  const row = Math.floor(pieceId / columns);
  const column = pieceId % columns;
  const x = columns > 1 ? column / (columns - 1) * 100 : 0;
  const y = rows > 1 ? row / (rows - 1) * 100 : 0;
  const tileAspect = puzzleImageAspect * rows / columns;
  return `aspect-ratio:${tileAspect};background-image:url('${safeURL(CONTENIDO.juegos.puzzle.imagen)}');background-size:${columns * 100}% ${rows * 100}%;background-position:${x}% ${y}%`;
}

function loadPuzzleImageAspect() {
  const source = CONTENIDO.juegos.puzzle.imagen;
  if (!source || source === puzzleImageSource) return;
  puzzleImageSource = source;
  puzzleImageAspect = 1;
  const requestId = ++puzzleImageRequest;
  const image = new Image();
  image.onload = () => {
    if (requestId !== puzzleImageRequest || source !== CONTENIDO.juegos.puzzle.imagen || !image.naturalHeight) return;
    puzzleImageAspect = image.naturalWidth / image.naturalHeight;
    if (document.querySelector("#puzzle-board")) renderPuzzle();
  };
  image.src = source;
}

function renderPuzzle() {
  const config = CONTENIDO.juegos.puzzle;
  const { rows, columns, size } = getPuzzleDimensions();
  loadPuzzleImageAspect();
  const board = document.querySelector("#puzzle-board");
  const tray = document.querySelector("#puzzle-pieces");
  if (!puzzlePieces.length && puzzlePlaced.size === 0) {
    if (state.completed.includes("puzzle")) puzzlePlaced = new Set([...Array(size).keys()]);
    else puzzlePieces = shuffledPuzzlePieces(size);
  }
  if (puzzlePieces.length + puzzlePlaced.size !== size) {
    puzzlePlaced = new Set();
    puzzlePieces = shuffledPuzzlePieces(size);
  }

  board.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  board.style.aspectRatio = `${puzzleImageAspect}`;
  board.innerHTML = [...Array(size).keys()].map((slot) => {
    if (puzzlePlaced.has(slot)) {
      return `<div class="puzzle-slot is-filled" data-puzzle-slot="${slot}" role="img" aria-label="${escapeHTML(CONTENIDO.interfaz.piezaPuzzle)} ${slot + 1}: ${escapeHTML(config.descripcionImagen)}" style="${puzzlePieceStyle(slot)}"></div>`;
    }
    return `<button class="puzzle-slot" type="button" data-puzzle-slot="${slot}" aria-label="${escapeHTML(config.zonaTablero)}, posición ${slot + 1}"><span aria-hidden="true">✦</span></button>`;
  }).join("");

  tray.style.gridTemplateColumns = `repeat(auto-fill, minmax(62px, 1fr))`;
  tray.innerHTML = puzzlePieces.map((pieceId) => `<button class="puzzle-piece${selectedPuzzlePiece === pieceId ? " is-selected" : ""}" type="button" draggable="false" data-puzzle-piece="${pieceId}" aria-label="${escapeHTML(CONTENIDO.interfaz.piezaPuzzle)} ${pieceId + 1}: ${escapeHTML(config.descripcionImagen)}" style="${puzzlePieceStyle(pieceId)}"></button>`).join("");

  board.querySelectorAll("button[data-puzzle-slot]").forEach((slot) => slot.addEventListener("click", () => {
    if (selectedPuzzlePiece === null) {
      document.querySelector("#puzzle-status").textContent = config.eligeUnaPieza;
      return;
    }
    placePuzzlePiece(selectedPuzzlePiece, Number(slot.dataset.puzzleSlot));
  }));
  tray.querySelectorAll("button[data-puzzle-piece]").forEach((piece) => {
    const pieceId = Number(piece.dataset.puzzlePiece);
    piece.addEventListener("pointerdown", (event) => beginPuzzleDrag(event, piece, pieceId));
    piece.addEventListener("click", () => {
      if (suppressPuzzleClick) { suppressPuzzleClick = false; return; }
      selectedPuzzlePiece = pieceId;
      tray.querySelectorAll(".puzzle-piece").forEach((item) => item.classList.toggle("is-selected", Number(item.dataset.puzzlePiece) === pieceId));
      document.querySelector("#puzzle-status").textContent = config.piezaSeleccionada;
    });
  });
  if (state.completed.includes("puzzle") && puzzlePlaced.size === size) {
    document.querySelector("#puzzle-status").textContent = `${config.victoria} · ${CONTENIDO.pistas.mensajeConseguida}: ${CONTENIDO.pistas.lista.find((clue) => clue.id === "puzzle")?.palabra || ""}`;
  }
}

function beginPuzzleDrag(event, piece, pieceId) {
  if (event.button !== 0 || activePuzzleDrag) return;
  event.preventDefault();
  const rect = piece.getBoundingClientRect();
  activePuzzleDrag = { piece, pieceId, startX: event.clientX, startY: event.clientY, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top, started: false };
  const onMove = (moveEvent) => {
    if (!activePuzzleDrag || moveEvent.pointerId !== event.pointerId) return;
    const drag = activePuzzleDrag;
    if (!drag.started && Math.hypot(moveEvent.clientX - drag.startX, moveEvent.clientY - drag.startY) < 6) return;
    if (!drag.started) {
      drag.started = true;
      drag.piece.classList.add("is-dragging");
      drag.piece.style.position = "fixed";
      drag.piece.style.width = `${rect.width}px`;
      drag.piece.style.height = `${rect.height}px`;
      drag.piece.style.margin = "0";
      drag.piece.style.left = `${moveEvent.clientX - drag.offsetX}px`;
      drag.piece.style.top = `${moveEvent.clientY - drag.offsetY}px`;
      document.body.append(drag.piece);
    } else {
      drag.piece.style.left = `${moveEvent.clientX - drag.offsetX}px`;
      drag.piece.style.top = `${moveEvent.clientY - drag.offsetY}px`;
    }
  };
  const onUp = (upEvent) => {
    if (!activePuzzleDrag || upEvent.pointerId !== event.pointerId) return;
    const drag = activePuzzleDrag;
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerup", onUp);
    document.removeEventListener("pointercancel", onCancel);
    activePuzzleDrag = null;
    if (!drag.started) return;

    const hitElement = document.elementFromPoint(upEvent.clientX, upEvent.clientY);
    const destination = hitElement?.closest("[data-puzzle-slot]");
    const targetSlot = destination ? Number(destination.dataset.puzzleSlot) : -1;
    suppressPuzzleClick = true;
    window.setTimeout(() => { suppressPuzzleClick = false; }, 0);
    if (targetSlot >= 0 && targetSlot === drag.pieceId && !puzzlePlaced.has(targetSlot)) {
      placePuzzlePiece(drag.pieceId, targetSlot, drag.piece);
      return;
    }
    restorePuzzlePiece(drag.piece);
    if (targetSlot >= 0) document.querySelector("#puzzle-status").textContent = CONTENIDO.juegos.puzzle.colocacionIncorrecta;
  };
  const onCancel = () => {
    if (!activePuzzleDrag) return;
    document.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerup", onUp);
    document.removeEventListener("pointercancel", onCancel);
    const drag = activePuzzleDrag;
    activePuzzleDrag = null;
    if (drag.started) restorePuzzlePiece(drag.piece);
  };
  document.addEventListener("pointermove", onMove);
  document.addEventListener("pointerup", onUp);
  document.addEventListener("pointercancel", onCancel);
}

function restorePuzzlePiece(piece) {
  clearPuzzleDragStyles(piece);
  document.querySelector("#puzzle-pieces").append(piece);
}

function clearPuzzleDragStyles(piece) {
  piece.classList.remove("is-dragging");
  ["position", "width", "height", "margin", "left", "top"].forEach((property) => piece.style.removeProperty(property));
}

function placePuzzlePiece(pieceId, slot, draggedPiece = null) {
  const status = document.querySelector("#puzzle-status");
  if (pieceId !== slot || puzzlePlaced.has(slot)) {
    status.textContent = CONTENIDO.juegos.puzzle.colocacionIncorrecta;
    return false;
  }
  // La ficha se movió temporalmente al body durante el arrastre; retírala antes
  // de volver a pintar el tablero para que no quede flotando en las coordenadas del puntero.
  if (draggedPiece) {
    clearPuzzleDragStyles(draggedPiece);
    draggedPiece.remove();
  }
  puzzlePlaced.add(slot);
  puzzlePieces = puzzlePieces.filter((id) => id !== pieceId);
  selectedPuzzlePiece = null;
  status.textContent = "";
  renderPuzzle();
  if (puzzlePlaced.size === getPuzzleDimensions().size) completeGame("puzzle", CONTENIDO.juegos.puzzle.victoria, status);
  return true;
}

function shufflePuzzle() {
  const { size } = getPuzzleDimensions();
  puzzlePlaced = new Set();
  selectedPuzzlePiece = null;
  puzzlePieces = shuffledPuzzlePieces(size);
  document.querySelector("#puzzle-status").textContent = "";
  renderPuzzle();
}

function claimReward(index) {
  if (state.completed.length < CONTENIDO.recompensas.lista[index].nivel || state.claimed.includes(index)) return;
  state.claimed.push(index); saveState();
  document.querySelector(`#reward-message-${index}`).textContent = `${CONTENIDO.recompensas.abierto}: ${CONTENIDO.recompensas.lista[index].texto}`;
}

render();
