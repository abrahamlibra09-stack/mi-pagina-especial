(() => {
  // ==========================================
  // 1. CONFIGURACIÓN
  // ==========================================
  const FRASES_ORBITA = [
    "Un detalle para ti",
    "Eres única",
    "A + K",
    "Contigo hasta lo simple brilla",
    "Eres mi persona favorita",
    "Gracias por sumar tanto",
    "Te quiero mucho",
    "Apareces cuando más hace falta",
    "Siempre tienes la sonrisa perfecta",
    "Quiero que sepas cuánto vales"
  ];

  // Coloca aquí las rutas de tus fotos (por ejemplo: "fotos/foto1.jpg", "fotos/foto2.png")
  const FOTOS_ORBITA = [
    "fotos/foto5.jpg",
    "fotos/foto6.jpg",
    "fotos/foto8.png",
    "fotos/foto9.jpeg",
    "fotos/foto10.jpeg"
  ];

  const COLOR_NIEBLA_FONDO = 0x051326;

  // --- SINCRONÍA CON LA MÚSICA ---------------------------------------------
  // Segundos en los que EMPIEZA cada escena del GUION (una cifra por escena,
  // en el mismo orden). Si lo dejas vacío, las escenas se reparten solas a lo
  // largo de la canción.
  // Para sacar los segundos exactos: abre la página con "?calibrar" al final
  // de la dirección (ej. index.html?calibrar), toca INICIAR y pulsa ESPACIO
  // cada vez que cambie la frase. Al terminar te da la lista para pegar aquí.
  const TIEMPOS_AUDIO = [];

  // La escena cambia un poco ANTES de la marca, para que la transformación
  // de las partículas llegue justo cuando suena la frase.
  const ADELANTO_SEG = 0;

  // Cuánto tarda una escena en transformarse en la siguiente (segundos).
  const DURACION_TRANSICION = 1.5;

  // Duración de cada escena cuando NO suena la música (segundos).
  const DURACION_ESCENA_DEFECTO = 6.5;

  const CFG = {
    particulasFigura: 2400,
    estrellas: 1800,
    lluvia: 1400,
    terrenoX: 90,
    terrenoZ: 50,
    retrasoMax: 0.45, // qué tan escalonada es la transformación (0 = todas a la vez)
    sueloY: -1.8
  };

  // [color base, color de luz] de las partículas según el ánimo de la escena
  const PALETAS = {
    frio: [0x8fb8e8, 0xc3d3ea],
    esperanza: [0x7dd3fc, 0xfde68a],
    amor: [0x8fdcff, 0xffc4dc],
    juntos: [0x9fe0ff, 0xfff0b8]
  };

  // ------------------------------------------------------------------------
  // ESCENAS (se definen una sola vez; el GUION dice en qué orden suenan)
  //   duracion : segundos si no hay música
  //   paleta   : color de las partículas
  //   clima    : { brillo 0-1 (cielo y suelo), lluvia, cometa: {desde, hasta, dur} }
  //   mov      : movimiento suave de la figura. Cada valor es [velocidad, cantidad]
  //              pulso (latido), giroX/giroY/giroZ, flotar
  //   actualizar(elapsed, dt, app): opcional, para efectos propios de una escena
  // ------------------------------------------------------------------------
  const ESCENAS = {
    1: {
      duracion: 15,
      name: "SOLEDAD Y CORAZÓN ROTO",
      lyric: "¿Sabes? Nunca había creído en los planes",
      sub: "Pensando en silencio, con un corazón roto sobre su mente.",
      art: "thinkingBrokenHeart",
      paleta: "frio",
      clima: { brillo: 0.35 },
      mov: { flotar: [1.2, 0.14], giroY: [0.55, 0.07], giroZ: [1.8, 0.015] }
    },
    2: {
      duracion: 4,
      name: "EL ENCUENTRO Y CORAZÓN SANO",
      lyric: "Pero te conocí",
      sub: "De la mano contigo y el corazón roto ya reparado.",
      art: "coupleHoldingHeart",
      paleta: "amor",
      clima: { brillo: 0.8 },
      mov: { pulso: [3.0, 0.025], giroY: [0.65, 0.07] }
    },
    3: {
      duracion: 3,
      name: "CORAZÓN EN LAS MANOS",
      lyric: "¿Sabes? Nunca había sentido por nadie",
      sub: "Sosteniendo un corazón en las manos con calma.",
      art: "boyHoldingHeart",
      paleta: "amor",
      clima: { brillo: 0.8 },
      mov: { pulso: [3.2, 0.03], giroY: [0.6, 0.06] }
    },
    4: {
      duracion: 2,
      name: "DARLE MI CORAZÓN",
      lyric: "Lo que por ti sentí",
      sub: "Él le entrega su corazón mientras se acercan.",
      art: "boyGivingHeartToGirl",
      paleta: "amor",
      clima: { brillo: 0.9 },
      mov: { pulso: [2.9, 0.028], giroY: [0.75, 0.08] }
    },
    5: {
      duracion: 2,
      name: "NUDO DE PROBLEMAS",
      lyric: "Creía que nada saldría bien al final",
      sub: "Sentado con un nudo de problemas en la cabeza.",
      art: "sittingTangleHead",
      paleta: "frio",
      clima: { brillo: 0.3, lluvia: true },
      mov: { giroZ: [2.4, 0.02], giroY: [0.45, 0.05] }
    },
    6: {
      duration: 2,
      name: "CORAZÓN ROTO",
      lyric: "Estaba tan roto y ya nadie me iba a curar",
      sub: "El nudo se vuelve un corazón roto sobre su cabeza.",
      art: "sittingBrokenHeartHead",
      paleta: "frio",
      clima: { brillo: 0.3, lluvia: true },
      mov: { pulso: [2.2, 0.022], giroZ: [1.4, 0.025], giroY: [0.45, 0.05] }
    },
    7: {
      duracion: 2,
      name: "SOLEDAD MIRANDO AL CIELO",
      lyric: "Creía que tal vez lo mío era quedarme así, solo",
      sub: "En soledad, mirando al cielo con el corazón roto.",
      art: "lonelyLookingUpBrokenHeart",
      paleta: "frio",
      clima: { brillo: 0.4 },
      mov: { giroX: [0.5, 0.03, -0.04], giroY: [0.35, 0.05] }
    },
    8: {
      name: "ESTRELLA FUGAZ HACIA MÍ",
      lyric: "Y de pronto como estrella justo en medio de este mar",
      sub: "Una estrella fugaz aparece en el cielo y se acerca a él.",
      art: "shootingStarToBoy",
      paleta: "esperanza",
      clima: {
        brillo: 0.6,
        cometa: { desde: [36, 26, -22], hasta: [-1.8, 5.4, -0.5], dur: 1.6 }
      },
      mov: { pulso: [2.8, 0.032], giroX: [0.5, 0.03, -0.04], giroY: [0.45, 0.06] }
    },
    9: {
      name: "SANAR EL CORAZÓN",
      lyric: "Me curaste el corazón, me enamoraste",
      sub: "La estrella fugaz sana el corazón roto con su luz.",
      art: "starHealingHeart",
      paleta: "esperanza",
      clima: { brillo: 1 },
      mov: { pulso: [3.5, 0.038], giroY: [0.6, 0.07] }
    },
    10: {
      name: "LLEGASTE ASÍ",
      lyric: "Sin explicación llegaste así",
      sub: "La estrella se transforma en una chica junto a él.",
      art: "starBecomesGirlWithHeart",
      paleta: "amor",
      clima: { brillo: 1 },
      mov: { pulso: [2.8, 0.025], giroY: [0.65, 0.08] }
    },
    11: {
      name: "AHORA JUNTOS",
      lyric: "Cuando el amor ya no sería para mí",
      sub: "Ya sin el corazón arriba, ahora están juntos.",
      art: "coupleTogetherNoHeart",
      paleta: "juntos",
      clima: { brillo: 0.9 },
      mov: { giroY: [0.55, 0.07] }
    },
    12: {
      
      name: "EL ENCUENTRO",
      lyric: "Pero te conocí",
      sub: "El encuentro vuelve a brillar.",
      art: "coupleHoldingHeart",
      paleta: "amor",
      clima: { brillo: 0.9 },
      mov: { pulso: [3.0, 0.025], giroY: [0.65, 0.07] }
    },
    13: {
      name: "LA ESTRELLA CAE",
      lyric: "Porque es cierto que una estrella no se estrella por azar",
      sub: "Una estrella cae del cielo, justo a su lado.",
      art: "fallingStarBesideBoy",
      paleta: "esperanza",
      clima: {
        brillo: 0.75,
        cometa: { desde: [38, 28, -20], hasta: [-3.4, 2.0, -0.5], dur: 1.7 }
      },
      mov: { pulso: [4.2, 0.03], giroY: [0.5, 0.06] }
    },
    14: {
      name: "EL DESTINO TOMA FORMA",
      lyric: "Y el destino supo hablar y yo escucharte",
      sub: "La estrella se vuelve ella y se sienta a su lado.",
      art: "starBecomesWomanBesideBoy",
      paleta: "juntos",
      clima: { brillo: 0.95 },
      mov: { pulso: [3.0, 0.028], giroY: [0.6, 0.07] }
    },
    15: {
      name: "LLEGASTE",
      lyric: "Sin explicación, llegaste así",
      sub: "El recuerdo de aquel primer instante.",
      art: "starBecomesGirlWithHeart",
      paleta: "amor",
      clima: { brillo: 1 },
      mov: { pulso: [2.8, 0.025], giroY: [0.65, 0.08] }
    },
    16: {
      name: "VOLVER A CREER",
      lyric: "Cuando el amor ya no sería para mí",
      sub: "Ya no mira el cielo con tristeza.",
      art: "coupleTogetherNoHeart",
      paleta: "juntos",
      clima: { brillo: 0.95 },
      mov: { giroY: [0.55, 0.07] }
    },
    17: {
      name: "FINAL",
      lyric: "Pero te conocí",
      sub: "Y todas las luces se reúnen en un corazón.",
      art: "coupleHoldingHeart",
      paleta: "juntos",
      clima: { brillo: 1 },
      mov: { pulso: [3.0, 0.03], giroY: [0.65, 0.07] }
    }
  };

  // Orden en que suenan las escenas. Si una se repite (segunda vuelta),
  // solo escribe su número otra vez.
  const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const GUION = [...rango(1, 12), ...rango(1, 17)];

  // ==========================================
  // 2. ESCENA THREE.JS
  // ==========================================
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const suave = (a, b, x) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const container = document.getElementById("canvas-container");
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(COLOR_NIEBLA_FONDO, 0.011);

  const FOV_BASE = 60;
  const camera = new THREE.PerspectiveCamera(
    FOV_BASE,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(-2, 4.5, 24);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  if (THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 12;
  controls.maxDistance = 75;
  controls.autoRotate = false;
  controls.target.set(0, 1.5, 0);

  // ==========================================
  // 3. TEXTURAS Y SPRITES (FRASES Y FOTOS)
  // ==========================================
  function crearTexturaParticula() {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.35, "rgba(125, 211, 252, 0.9)");
    grad.addColorStop(1, "rgba(56, 189, 248, 0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    const tex = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function crearSpriteFrase(texto) {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 160;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 34px Poppins, sans-serif";
    ctx.shadowColor = "#7dd3fc";
    ctx.shadowBlur = 16;
    ctx.fillStyle = "#e0f2fe";
    ctx.fillText(texto.trim(), canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false
    });

    const sprite = new THREE.Sprite(material);
    sprite.scale.set(12.5, 2.6, 1);
    return sprite;
  }

  function trazarRectanguloRedondeado(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function dibujarFotoConBordeDelicado(ctx, fuenteImagen, size, radioEsquina = 28) {
    const margen = 14;
    const boxSize = size - margen * 2;

    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.shadowColor = "rgba(125, 211, 252, 0.45)";
    ctx.shadowBlur = 12;
    trazarRectanguloRedondeado(ctx, margen, margen, boxSize, boxSize, radioEsquina);
    ctx.clip();

    if (fuenteImagen) {
      const iw = fuenteImagen.width;
      const ih = fuenteImagen.height;
      const escala = Math.max(boxSize / iw, boxSize / ih);
      const dw = iw * escala;
      const dh = ih * escala;
      const dx = margen + (boxSize - dw) / 2;
      const dy = margen + (boxSize - dh) / 2;
      ctx.drawImage(fuenteImagen, dx, dy, dw, dh);
    } else {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, "rgba(14, 42, 74, 0.85)");
      grad.addColorStop(1, "rgba(7, 25, 47, 0.9)");
      ctx.fillStyle = grad;
      ctx.fillRect(margen, margen, boxSize, boxSize);
    }
    ctx.restore();

    ctx.save();
    trazarRectanguloRedondeado(ctx, margen, margen, boxSize, boxSize, radioEsquina);
    ctx.strokeStyle = "rgba(224, 242, 254, 0.78)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function dibujarPlaceholderFoto(ctx, size, indice, estado = "A + K") {
    dibujarFotoConBordeDelicado(ctx, null, size, 28);
    ctx.fillStyle = "#bae6fd";
    ctx.font = "500 20px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Foto ${indice + 1}`, size / 2, size / 2 - 6);
    ctx.font = "400 15px Poppins, sans-serif";
    ctx.fillStyle = "rgba(224, 242, 254, 0.75)";
    ctx.fillText(estado, size / 2, size / 2 + 20);
  }

  function crearSpriteFoto(rutaFoto, indice) {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    dibujarPlaceholderFoto(ctx, size, indice, "Cargando...");

    const textura = new THREE.CanvasTexture(canvas);
    if (THREE.SRGBColorSpace) textura.colorSpace = THREE.SRGBColorSpace;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      dibujarFotoConBordeDelicado(ctx, img, size, 28);
      textura.needsUpdate = true;
    };
    img.onerror = () => {
      dibujarPlaceholderFoto(ctx, size, indice, "A + K");
      textura.needsUpdate = true;
    };
    img.src = rutaFoto;

    const material = new THREE.SpriteMaterial({
      map: textura,
      transparent: true,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(4.8, 4.8, 1);
    return sprite;
  }

  const texturaParticula = crearTexturaParticula();

  // ==========================================
  // 4. GENERADOR DE FORMAS 2D -> 3D
  // ==========================================
  const offArt = document.createElement("canvas");
  const oArt = offArt.getContext("2d", { willReadFrequently: true });

  function drawPerson2D(x, y, s, pose = "stand", female = false) {
    oArt.save();
    oArt.translate(x, y);
    oArt.scale(s, s);
    oArt.lineWidth = 3.3;
    oArt.lineCap = "round";
    oArt.lineJoin = "round";
    oArt.strokeStyle = "#fff";
    oArt.fillStyle = "#fff";

    oArt.beginPath();
    oArt.ellipse(0, -65, female ? 15 : 14, 18, 0, 0, Math.PI * 2);
    oArt.fill();

    if (female) {
      oArt.beginPath();
      oArt.arc(0, -69, 18, Math.PI, Math.PI * 2);
      oArt.lineTo(17, -35);
      oArt.quadraticCurveTo(5, -42, -16, -35);
      oArt.closePath();
      oArt.fill();
    }

    oArt.beginPath();
    if (pose === "sit") {
      oArt.moveTo(-4, -45);
      oArt.lineTo(-15, -8);
      oArt.lineTo(18, -8);
      oArt.lineTo(5, -44);
      oArt.moveTo(-12, -10);
      oArt.lineTo(-35, 12);
      oArt.moveTo(10, -10);
      oArt.lineTo(35, 12);
      oArt.moveTo(-35, 12);
      oArt.lineTo(35, 12);
    } else {
      oArt.moveTo(-5, -45);
      oArt.lineTo(-12, 5);
      oArt.lineTo(12, 5);
      oArt.lineTo(5, -45);
      oArt.moveTo(-10, -35);
      oArt.lineTo(-25, -5);
      oArt.moveTo(10, -35);
      oArt.lineTo(25, -5);
      oArt.moveTo(-7, 5);
      oArt.lineTo(-12, 42);
      oArt.moveTo(7, 5);
      oArt.lineTo(12, 42);
    }

    oArt.stroke();
    oArt.restore();
  }

  function drawHeart2D(x, y, size, broken = false) {
    oArt.save();
    oArt.translate(x, y);
    oArt.scale(size / 100, size / 100);
    oArt.lineWidth = 4;
    oArt.strokeStyle = "#fff";
    oArt.fillStyle = "#fff";
    oArt.beginPath();
    oArt.moveTo(0, 35);
    oArt.bezierCurveTo(-95, -20, -55, -75, 0, -35);
    oArt.bezierCurveTo(55, -75, 95, -20, 0, 35);
    oArt.closePath();

    if (!broken) {
      oArt.fill();
    } else {
      oArt.stroke();
      oArt.beginPath();
      oArt.moveTo(-5, -55);
      oArt.lineTo(8, -20);
      oArt.lineTo(-8, 0);
      oArt.lineTo(8, 20);
      oArt.stroke();
    }
    oArt.restore();
  }

  function drawProblemKnot2D(cx, cy, radius = 34) {
    oArt.save();
    oArt.translate(cx, cy);
    oArt.strokeStyle = "#fff";
    oArt.lineWidth = 2.6;
    oArt.lineCap = "round";
    oArt.lineJoin = "round";

    oArt.beginPath();
    const vueltas = 7;
    const pasos = 140;
    for (let i = 0; i <= pasos; i++) {
      const t = (i / pasos) * Math.PI * 2 * vueltas;
      const rMod = radius * (0.42 + 0.52 * Math.sin(t * 2.3 + 0.6));
      const px = Math.cos(t * 1.15) * rMod;
      const py = Math.sin(t * 1.65) * rMod * 0.72;
      if (i === 0) oArt.moveTo(px, py);
      else oArt.lineTo(px, py);
    }
    oArt.stroke();

    oArt.beginPath();
    oArt.moveTo(-12, radius * 0.75);
    oArt.quadraticCurveTo(-24, radius * 1.15, -14, radius * 1.48);
    oArt.quadraticCurveTo(-8, radius * 1.75, -18, radius * 2.02);
    oArt.stroke();

    oArt.restore();
  }

  function drawStar2D(x, y, r) {
    oArt.save();
    oArt.translate(x, y);
    oArt.fillStyle = "#fff";
    oArt.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.42 : r;
      oArt.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    oArt.closePath();
    oArt.fill();
    oArt.restore();
  }

  // Estrella de 4 puntas con rayos largos (la del boceto)
  function drawSparkle2D(x, y, r) {
    oArt.save();
    oArt.translate(x, y);
    oArt.fillStyle = "#fff";
    oArt.beginPath();
    oArt.moveTo(0, -r * 1.6);
    oArt.quadraticCurveTo(r * 0.18, -r * 0.18, r * 1.6, 0);
    oArt.quadraticCurveTo(r * 0.18, r * 0.18, 0, r * 1.6);
    oArt.quadraticCurveTo(-r * 0.18, r * 0.18, -r * 1.6, 0);
    oArt.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r * 1.6);
    oArt.closePath();
    oArt.fill();
    oArt.restore();
  }

  // Colina suave donde se sientan en las escenas 13 y 14
  function drawHill2D() {
    oArt.save();
    oArt.strokeStyle = "#fff";
    oArt.lineWidth = 3;
    oArt.beginPath();
    oArt.moveTo(0, 292);
    oArt.quadraticCurveTo(120, 262, 250, 280);
    oArt.quadraticCurveTo(380, 296, 500, 270);
    oArt.stroke();
    oArt.restore();
  }

  function drawLonelyBoyLookingUpBase() {
    oArt.save();
    oArt.translate(250, 252);
    oArt.scale(1.32, 1.32);
    oArt.lineWidth = 3.3;
    oArt.lineCap = "round";
    oArt.lineJoin = "round";
    oArt.strokeStyle = "#fff";
    oArt.fillStyle = "#fff";

    oArt.beginPath();
    oArt.ellipse(2, -70, 14, 18, -0.35, 0, Math.PI * 2);
    oArt.fill();

    oArt.beginPath();
    oArt.moveTo(-4, -46);
    oArt.lineTo(-15, -8);
    oArt.lineTo(18, -8);
    oArt.lineTo(5, -45);
    oArt.moveTo(-12, -10);
    oArt.lineTo(-34, 12);
    oArt.moveTo(10, -10);
    oArt.lineTo(34, 12);
    oArt.moveTo(-34, 12);
    oArt.lineTo(34, 12);
    oArt.stroke();
    oArt.restore();

    drawHeart2D(268, 72, 68, true);

    drawStar2D(150, 62, 4);
    drawStar2D(365, 52, 5);
    drawStar2D(185, 112, 3.5);
  }

  function paintArt2D(type) {
    offArt.width = 500;
    offArt.height = 320;
    oArt.clearRect(0, 0, 500, 320);
    oArt.strokeStyle = "#fff";
    oArt.fillStyle = "#fff";
    oArt.lineWidth = 3;
    oArt.lineCap = "round";
    oArt.lineJoin = "round";

    if (type === "thinkingBrokenHeart") {
      drawPerson2D(195, 245, 1.35, "sit");
      oArt.beginPath();
      oArt.arc(235, 145, 4, 0, Math.PI * 2);
      oArt.arc(250, 128, 7, 0, Math.PI * 2);
      oArt.stroke();

      oArt.beginPath();
      oArt.arc(285, 82, 24, Math.PI * 0.7, Math.PI * 1.85);
      oArt.arc(315, 70, 28, Math.PI * 1.0, Math.PI * 0.15);
      oArt.arc(345, 86, 22, Math.PI * 1.4, Math.PI * 0.65);
      oArt.arc(315, 102, 26, Math.PI * 0.15, Math.PI * 0.95);
      oArt.closePath();
      oArt.stroke();

      drawHeart2D(315, 84, 62, true);
    }

    if (type === "coupleHoldingHeart") {
      drawPerson2D(195, 245, 1.3, "stand", false);
      drawPerson2D(305, 245, 1.3, "stand", true);

      oArt.beginPath();
      oArt.moveTo(212, 205);
      oArt.quadraticCurveTo(250, 215, 288, 205);
      oArt.stroke();

      oArt.beginPath();
      oArt.moveTo(250, 140); oArt.lineTo(250, 154);
      oArt.moveTo(238, 148); oArt.lineTo(245, 158);
      oArt.moveTo(262, 148); oArt.lineTo(255, 158);
      oArt.stroke();

      drawHeart2D(250, 66, 78, false);
    }

    if (type === "boyHoldingHeart") {
      oArt.save();
      oArt.translate(250, 245);
      oArt.scale(1.4, 1.4);
      oArt.lineWidth = 3.4;
      oArt.lineCap = "round";
      oArt.lineJoin = "round";
      oArt.strokeStyle = "#fff";
      oArt.fillStyle = "#fff";

      oArt.beginPath();
      oArt.ellipse(0, -68, 15, 18, 0, 0, Math.PI * 2);
      oArt.fill();

      oArt.beginPath();
      oArt.moveTo(-14, -46);
      oArt.lineTo(14, -46);
      oArt.lineTo(11, 6);
      oArt.lineTo(-11, 6);
      oArt.closePath();
      oArt.stroke();

      oArt.beginPath();
      oArt.moveTo(-7, 6);
      oArt.lineTo(-10, 44);
      oArt.moveTo(7, 6);
      oArt.lineTo(10, 44);

      oArt.moveTo(-13, -38);
      oArt.quadraticCurveTo(-24, -22, -12, -16);
      oArt.moveTo(13, -38);
      oArt.quadraticCurveTo(24, -22, 12, -16);
      oArt.stroke();
      oArt.restore();

      drawHeart2D(250, 206, 56, false);
    }

    if (type === "boyGivingHeartToGirl") {
      drawPerson2D(185, 248, 1.32, "stand", false);
      drawPerson2D(312, 248, 1.32, "stand", true);

      oArt.beginPath();
      oArt.moveTo(198, 202);
      oArt.quadraticCurveTo(232, 210, 258, 198);
      oArt.stroke();

      drawHeart2D(268, 192, 54, false);
      drawHeart2D(250, 86, 40, false);
    }

    if (type === "sittingTangleHead") {
      drawPerson2D(245, 246, 1.38, "sit", false);
      drawProblemKnot2D(272, 82, 34);
    }

    if (type === "sittingBrokenHeartHead") {
      drawPerson2D(245, 246, 1.38, "sit", false);
      drawHeart2D(272, 82, 68, true);
    }

    if (type === "lonelyLookingUpBrokenHeart") {
      drawLonelyBoyLookingUpBase();
    }

    if (type === "shootingStarToBoy") {
      drawLonelyBoyLookingUpBase();

      drawStar2D(335, 92, 18);

      oArt.save();
      oArt.strokeStyle = "#fff";
      oArt.lineWidth = 3.2;
      oArt.beginPath();
      oArt.moveTo(430, 32);
      oArt.lineTo(335, 92);
      oArt.lineTo(278, 134);
      oArt.stroke();

      oArt.lineWidth = 1.6;
      oArt.beginPath();
      oArt.moveTo(410, 52);
      oArt.lineTo(315, 114);
      oArt.moveTo(445, 18);
      oArt.lineTo(355, 76);
      oArt.stroke();
      oArt.restore();
    }

    if (type === "starHealingHeart") {
      drawPerson2D(210, 252, 1.3, "sit", false);
      drawHeart2D(286, 86, 74, false);

      drawStar2D(336, 62, 18);
      oArt.save();
      oArt.strokeStyle = "#fff";
      oArt.lineWidth = 2.6;
      oArt.beginPath();
      oArt.moveTo(415, 22);
      oArt.lineTo(336, 62);
      oArt.moveTo(232, 60); oArt.lineTo(216, 48);
      oArt.moveTo(226, 88); oArt.lineTo(208, 88);
      oArt.moveTo(234, 114); oArt.lineTo(218, 126);
      oArt.moveTo(340, 112); oArt.lineTo(356, 124);
      oArt.stroke();
      oArt.restore();
    }

    if (type === "starBecomesGirlWithHeart") {
      drawPerson2D(205, 250, 1.3, "stand", false);
      drawPerson2D(292, 250, 1.3, "stand", true);

      drawStar2D(336, 145, 7);
      drawStar2D(348, 185, 5);
      drawStar2D(326, 115, 6);

      drawHeart2D(248, 72, 68, false);
    }

    if (type === "coupleTogetherNoHeart") {
      drawPerson2D(222, 248, 1.34, "stand", false);
      drawPerson2D(276, 248, 1.34, "stand", true);

      oArt.save();
      oArt.strokeStyle = "#fff";
      oArt.lineWidth = 3.2;
      oArt.beginPath();
      oArt.moveTo(235, 206);
      oArt.quadraticCurveTo(249, 214, 263, 206);
      oArt.stroke();
      oArt.restore();
    }

    if (type === "fallingStarBesideBoy") {
      drawHill2D();
      drawPerson2D(170, 252, 1.3, "sit", false);

      drawStar2D(60, 50, 3);   drawStar2D(120, 95, 2.5);
      drawStar2D(210, 40, 3);  drawStar2D(380, 60, 3);
      drawStar2D(455, 110, 2.5); drawStar2D(330, 30, 2.5);

      oArt.save();
      oArt.strokeStyle = "#fff";
      oArt.lineWidth = 3.2;
      oArt.beginPath();
      oArt.moveTo(470, 10);
      oArt.lineTo(290, 190);
      oArt.stroke();
      oArt.lineWidth = 1.6;
      oArt.beginPath();
      oArt.moveTo(440, 8);  oArt.lineTo(278, 176);
      oArt.moveTo(485, 40); oArt.lineTo(305, 205);
      oArt.stroke();
      oArt.restore();

      drawSparkle2D(285, 198, 13);
    }

    if (type === "starBecomesWomanBesideBoy") {
      drawHill2D();
      drawPerson2D(190, 254, 1.3, "sit", false);
      drawPerson2D(282, 264, 1.3, "sit", true);

      oArt.save();
      oArt.strokeStyle = "#fff";
      oArt.lineWidth = 4;
      oArt.beginPath();
      oArt.moveTo(228, 268);
      oArt.quadraticCurveTo(240, 277, 252, 270);
      oArt.stroke();
      oArt.restore();

      drawSparkle2D(345, 120, 8);
      drawSparkle2D(215, 105, 6);
      drawSparkle2D(395, 190, 5);
      drawStar2D(130, 60, 3);  drawStar2D(440, 70, 3);
      drawStar2D(300, 45, 2.5);
    }
  }

  function generarObjetivosArt3D(type, totalPuntos, centro, escala3D = 0.032) {
    paintArt2D(type);
    const data = oArt.getImageData(0, 0, offArt.width, offArt.height).data;
    const pts = [];
    for (let y = 0; y < offArt.height; y += 3) {
      for (let x = 0; x < offArt.width; x += 3) {
        if (data[(y * offArt.width + x) * 4 + 3] > 80) {
          pts.push({
            x: (x - offArt.width / 2) * escala3D,
            y: (offArt.height / 2 - y) * escala3D
          });
        }
      }
    }
    const posObj = new Float32Array(totalPuntos * 3);
    for (let i = 0; i < totalPuntos; i++) {
      // Muestreo repartido por todo el dibujo
      const p = pts.length > 0
        ? pts[Math.floor((i / totalPuntos) * pts.length)]
        : { x: 0, y: 0 };
      posObj[i * 3] = centro.x + p.x + (Math.random() - 0.5) * 0.14;
      posObj[i * 3 + 1] = centro.y + p.y + (Math.random() - 0.5) * 0.14;
      posObj[i * 3 + 2] = centro.z + (Math.random() - 0.5) * 1.3;
    }
    return posObj;
  }

  // ==========================================
  // 5. FONDO: CIELO, COLINAS, LLUVIA, COMETAS
  // ==========================================
  const grupoBase = new THREE.Group();
  scene.add(grupoBase);
  const centroFigura = new THREE.Vector3(-4.5, 3.2, 0);

  // Colores vivos que cambian suavemente con la escena
  const colA = new THREE.Color(PALETAS.frio[0]);
  const colB = new THREE.Color(PALETAS.frio[1]);
  const colAObj = new THREE.Color(PALETAS.frio[0]);
  const colBObj = new THREE.Color(PALETAS.frio[1]);

  // Estado de ánimo del fondo (0 = triste y apagado, 1 = pleno)
  let ambienteActual = 0.35;
  let ambienteObjetivo = 0.35;
  let lluviaObjetivo = 0;
  let tiempoGlobal = 0;

  // ---- 5.1 Cielo estrellado (dos capas que titilan a contrafase) ----
  const grupoCielo = new THREE.Group();
  scene.add(grupoCielo);

  function crearCapaEstrellas(cantidad, tamano) {
    const pos = new Float32Array(cantidad * 3);
    const col = new Float32Array(cantidad * 3);
    const cBlanca = new THREE.Color(0xdbeafe);
    const cCeleste = new THREE.Color(0xbae6fd);
    const cDorada = new THREE.Color(0xfef3c7);
    const tmp = new THREE.Color();
    for (let i = 0; i < cantidad; i++) {
      const th = Math.random() * Math.PI * 2;
      const cy = -0.08 + Math.random() * 1.08;
      const rr = Math.sqrt(1 - cy * cy);
      const R = 105 + Math.random() * 55;
      pos[i * 3] = Math.cos(th) * rr * R;
      pos[i * 3 + 1] = cy * R;
      pos[i * 3 + 2] = Math.sin(th) * rr * R;
      const q = Math.random();
      tmp.copy(q < 0.6 ? cBlanca : q < 0.85 ? cCeleste : cDorada)
        .multiplyScalar(0.55 + Math.random() * 0.45);
      col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const puntos = new THREE.Points(geo, new THREE.PointsMaterial({
      size: tamano, map: texturaParticula, vertexColors: true, transparent: true,
      opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false
    }));
    puntos.frustumCulled = false;
    grupoCielo.add(puntos);
    return puntos;
  }
  const capaEstA = crearCapaEstrellas(Math.round(CFG.estrellas * 0.6), 1.3);
  const capaEstB = crearCapaEstrellas(Math.round(CFG.estrellas * 0.4), 1.9);

  // ---- 5.2 Colinas de puntos (reemplazan al acantilado y al mar) ----
  const TX = CFG.terrenoX;
  const TZ = CFG.terrenoZ;
  const nTerreno = TX * TZ;
  const terrenoXZ = new Float32Array(nTerreno * 2);
  const terrenoH0 = new Float32Array(nTerreno);
  const terrenoTono = new Float32Array(nTerreno);
  const posTerreno = new Float32Array(nTerreno * 3);
  const colTerreno = new Float32Array(nTerreno * 3);
  const cSuelo = new THREE.Color(0x2f6fb0);

  function alturaTerreno(x, z) {
    // cerca de la figura el suelo es casi plano; al fondo se levantan colinas
    const lejos = suave(-4, -48, z);
    const colinas =
      Math.sin(x * 0.06 + 1.1) * 3.2 +
      Math.sin(x * 0.13 - 0.7) * 1.6 +
      Math.cos(z * 0.11 + x * 0.03) * 1.2;
    return colinas * lejos + Math.sin(x * 0.2 + z * 0.15) * 0.22 * (1 - lejos);
  }

  for (let iz = 0; iz < TZ; iz++) {
    for (let ix = 0; ix < TX; ix++) {
      const k = iz * TX + ix;
      const x = -75 + (ix + Math.random()) * (150 / TX);
      const z = -75 + (iz + Math.random()) * (89 / TZ);
      terrenoXZ[k * 2] = x;
      terrenoXZ[k * 2 + 1] = z;
      terrenoH0[k] = alturaTerreno(x, z);
      terrenoTono[k] = 0.45 + Math.random() * 0.55;
      posTerreno[k * 3] = x;
      posTerreno[k * 3 + 1] = CFG.sueloY + terrenoH0[k];
      posTerreno[k * 3 + 2] = z;
    }
  }
  const geoTerreno = new THREE.BufferGeometry();
  geoTerreno.setAttribute("position", new THREE.BufferAttribute(posTerreno, 3));
  geoTerreno.setAttribute("color", new THREE.BufferAttribute(colTerreno, 3));
  const matTerreno = new THREE.PointsMaterial({
    size: 0.34, map: texturaParticula, vertexColors: true, transparent: true,
    opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const puntosTerreno = new THREE.Points(geoTerreno, matTerreno);
  puntosTerreno.frustumCulled = false;
  grupoBase.add(puntosTerreno);

  // Ondas de luz que salen de la figura en cada cambio de escena
  const ondas = [];
  let terrenoSucio = true;

  function actualizarTerreno(elapsed) {
    for (let i = ondas.length - 1; i >= 0; i--) {
      if (elapsed - ondas[i].t0 > 7) ondas.splice(i, 1);
    }
    const hayOndas = ondas.length > 0;
    if (!hayOndas && !terrenoSucio) return;

    const cr = colB.r, cg = colB.g, cb = colB.b;
    for (let k = 0; k < nTerreno; k++) {
      const x = terrenoXZ[k * 2];
      const z = terrenoXZ[k * 2 + 1];
      let h = terrenoH0[k];
      let g = 0;
      if (hayOndas) {
        const dx = x - centroFigura.x;
        const d = Math.sqrt(dx * dx + z * z);
        for (let j = 0; j < ondas.length; j++) {
          const o = ondas[j];
          const edad = elapsed - o.t0;
          const q = (d - edad * 15) / 2.8;
          g += Math.exp(-edad * 0.5) * o.fuerza * Math.exp(-q * q);
        }
        h += g * 1.2;
      }
      posTerreno[k * 3 + 1] = CFG.sueloY + h;
      const base = terrenoTono[k] * 0.55;
      colTerreno[k * 3] = cSuelo.r * base + cr * g * 1.3;
      colTerreno[k * 3 + 1] = cSuelo.g * base + cg * g * 1.3;
      colTerreno[k * 3 + 2] = cSuelo.b * base + cb * g * 1.3;
    }
    geoTerreno.attributes.position.needsUpdate = true;
    geoTerreno.attributes.color.needsUpdate = true;
    terrenoSucio = hayOndas;
  }

  // ---- 5.3 Lluvia (solo en las escenas tristes) ----
  const posLluvia = new Float32Array(CFG.lluvia * 3);
  for (let i = 0; i < CFG.lluvia; i++) {
    posLluvia[i * 3] = (Math.random() - 0.5) * 58;
    posLluvia[i * 3 + 1] = CFG.sueloY + Math.random() * 24;
    posLluvia[i * 3 + 2] = (Math.random() - 0.5) * 34;
  }
  const geoLluvia = new THREE.BufferGeometry();
  geoLluvia.setAttribute("position", new THREE.BufferAttribute(posLluvia, 3));
  const matLluvia = new THREE.PointsMaterial({
    size: 0.22, color: 0x93c5fd, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const puntosLluvia = new THREE.Points(geoLluvia, matLluvia);
  puntosLluvia.frustumCulled = false;
  puntosLluvia.visible = false;
  grupoBase.add(puntosLluvia);

  function actualizarLluvia(dt) {
    matLluvia.opacity += (lluviaObjetivo - matLluvia.opacity) * (1 - Math.exp(-dt * 2.5));
    puntosLluvia.visible = matLluvia.opacity > 0.01;
    if (!puntosLluvia.visible) return;
    const pL = geoLluvia.attributes.position.array;
    for (let i = 0; i < CFG.lluvia; i++) {
      pL[i * 3] += 3.2 * dt;
      pL[i * 3 + 1] -= 15.5 * dt;
      if (pL[i * 3 + 1] < CFG.sueloY) {
        pL[i * 3] = (Math.random() - 0.5) * 58;
        pL[i * 3 + 1] = 19 + Math.random() * 4;
      }
    }
    geoLluvia.attributes.position.needsUpdate = true;
  }

  // ---- 5.4 Estrellas fugaces del fondo ----
  const MAX_COMETAS = 3;
  const LARGO_COLA = 38;
  const posCometas = new Float32Array(MAX_COMETAS * LARGO_COLA * 3);
  const colCometas = new Float32Array(MAX_COMETAS * LARGO_COLA * 3);
  const geoCometas = new THREE.BufferGeometry();
  geoCometas.setAttribute("position", new THREE.BufferAttribute(posCometas, 3));
  geoCometas.setAttribute("color", new THREE.BufferAttribute(colCometas, 3));
  const puntosCometas = new THREE.Points(geoCometas, new THREE.PointsMaterial({
    size: 0.9, map: texturaParticula, vertexColors: true, transparent: true,
    opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  puntosCometas.frustumCulled = false;
  scene.add(puntosCometas);

  const cometas = Array.from({ length: MAX_COMETAS }, () => ({
    activo: false, t0: 0, dur: 1.5, desde: new THREE.Vector3(), hasta: new THREE.Vector3()
  }));
  const cCabeza = new THREE.Color(0xfff3c4);
  const cCola = new THREE.Color(0x7dd3fc);
  let cometaProgramado = null;
  let proximoCometaAmbiente = 8;

  function lanzarCometa(desde, hasta, dur) {
    const c = cometas.find((x) => !x.activo) || cometas[0];
    c.activo = true;
    c.t0 = tiempoGlobal;
    c.dur = dur || 1.5;
    c.desde.set(desde[0], desde[1], desde[2]);
    c.hasta.set(hasta[0], hasta[1], hasta[2]);
  }

  function lanzarCometaAleatorio() {
    const lado = Math.random() < 0.5 ? -1 : 1;
    const desde = [lado * (30 + Math.random() * 30), 26 + Math.random() * 14, -45 - Math.random() * 25];
    const hasta = [
      desde[0] - lado * (50 + Math.random() * 30),
      desde[1] - (16 + Math.random() * 10),
      desde[2] + Math.random() * 8
    ];
    lanzarCometa(desde, hasta, 1.3 + Math.random() * 0.6);
  }

  function actualizarCometas(elapsed) {
    if (cometaProgramado && elapsed >= cometaProgramado.t) {
      const d = cometaProgramado.def;
      lanzarCometa(d.desde, d.hasta, d.dur);
      cometaProgramado = null;
    }
    let cambio = false;
    for (let ci = 0; ci < MAX_COMETAS; ci++) {
      const c = cometas[ci];
      if (!c.activo) continue;
      cambio = true;
      const base = ci * LARGO_COLA;
      const s = (elapsed - c.t0) / c.dur;
      if (s >= 1) {
        c.activo = false;
        for (let k = 0; k < LARGO_COLA; k++) {
          const idx = (base + k) * 3;
          colCometas[idx] = 0; colCometas[idx + 1] = 0; colCometas[idx + 2] = 0;
        }
        continue;
      }
      const fade = s < 0.8 ? 1 : (1 - s) / 0.2;
      for (let k = 0; k < LARGO_COLA; k++) {
        const sk = Math.max(0, s - k * 0.011);
        const e = Math.pow(sk, 1.6);
        const idx = (base + k) * 3;
        posCometas[idx] = c.desde.x + (c.hasta.x - c.desde.x) * e;
        posCometas[idx + 1] = c.desde.y + (c.hasta.y - c.desde.y) * e;
        posCometas[idx + 2] = c.desde.z + (c.hasta.z - c.desde.z) * e;
        const m = k / LARGO_COLA;
        const f = Math.pow(1 - m, 1.7) * fade * (sk > 0 ? 1 : 0);
        colCometas[idx] = (cCabeza.r + (cCola.r - cCabeza.r) * m) * f;
        colCometas[idx + 1] = (cCabeza.g + (cCola.g - cCabeza.g) * m) * f;
        colCometas[idx + 2] = (cCabeza.b + (cCola.b - cCabeza.b) * m) * f;
      }
    }
    if (cambio) {
      geoCometas.attributes.position.needsUpdate = true;
      geoCometas.attributes.color.needsUpdate = true;
    }
  }

  // ---- 5.5 Figura de partículas (la que se transforma) ----
  const N = CFG.particulasFigura;
  const TAM_FIGURA = 0.36;
  const posBase = new Float32Array(N * 3);   // posición limpia (sin vibración)
  const posInicio = new Float32Array(N * 3);
  const posActual = new Float32Array(N * 3); // lo que realmente se dibuja
  const colFigura = new Float32Array(N * 3);
  const retraso = new Float32Array(N);
  const desvio = new Float32Array(N * 3);
  const fase = new Float32Array(N);
  const mezcla = new Float32Array(N);
  let posObjetivo = generarObjetivosArt3D("thinkingBrokenHeart", N, centroFigura, 0.032);
  for (let i = 0; i < N; i++) {
    posBase[i * 3] = posObjetivo[i * 3] + (Math.random() - 0.5) * 2.5;
    posBase[i * 3 + 1] = posObjetivo[i * 3 + 1] + (Math.random() - 0.5) * 2.5;
    posBase[i * 3 + 2] = posObjetivo[i * 3 + 2] + (Math.random() - 0.5) * 2.5;
    fase[i] = Math.random() * Math.PI * 2;
    mezcla[i] = i % 7 === 0 ? 0.7 : Math.random() * 0.35;
  }
  posActual.set(posBase);

  const geoFigura = new THREE.BufferGeometry();
  geoFigura.setAttribute("position", new THREE.BufferAttribute(posActual, 3));
  geoFigura.setAttribute("color", new THREE.BufferAttribute(colFigura, 3));
  const matFigura = new THREE.PointsMaterial({
    size: TAM_FIGURA, map: texturaParticula, vertexColors: true, transparent: true,
    opacity: 0.96, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const figuraPoints = new THREE.Points(geoFigura, matFigura);
  figuraPoints.frustumCulled = false;
  grupoBase.add(figuraPoints);

  let progresoMorf = 1;
  let dirGiro = 1;

  // Cada partícula sale en un momento distinto y viaja en arco (no en línea recta)
  function prepararTransicion() {
    for (let i = 0; i < N; i++) {
      const barrido = clamp01((posObjetivo[i * 3] - centroFigura.x + 8) / 16);
      retraso[i] = CFG.retrasoMax * (0.55 * Math.random() + 0.45 * barrido);
      desvio[i * 3] = (Math.random() - 0.5) * 4.4;
      desvio[i * 3 + 1] = (Math.random() - 0.2) * 4.0;
      desvio[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
    }
  }

  // Devuelve pulsoT: 0 -> 1 -> 0 mientras dura la transformación
  function actualizarFigura(elapsed, dt) {
    if (progresoMorf < 1) {
      progresoMorf = Math.min(1, progresoMorf + dt / DURACION_TRANSICION);
    }
    const T = progresoMorf;
    const pulsoT = Math.sin(Math.PI * T);
    const denom = 1 - CFG.retrasoMax;
    const amp = 0.05 + 0.07 * pulsoT;

    // color: viaja suavemente hacia la paleta de la escena + titileo + destello
    const kc = 1 - Math.exp(-dt * 2.2);
    colA.lerp(colAObj, kc);
    colB.lerp(colBObj, kc);
    const flash = 1 + 0.5 * pulsoT;

    for (let i = 0; i < N; i++) {
      const i3 = i * 3;
      let x, y, z;
      if (T < 1) {
        const u = clamp01((T - retraso[i]) / denom);
        const e = easeInOutCubic(u);
        const arco = Math.sin(Math.PI * u);
        x = posInicio[i3] + (posObjetivo[i3] - posInicio[i3]) * e + desvio[i3] * arco;
        y = posInicio[i3 + 1] + (posObjetivo[i3 + 1] - posInicio[i3 + 1]) * e + desvio[i3 + 1] * arco;
        z = posInicio[i3 + 2] + (posObjetivo[i3 + 2] - posInicio[i3 + 2]) * e + desvio[i3 + 2] * arco;
      } else {
        x = posObjetivo[i3];
        y = posObjetivo[i3 + 1];
        z = posObjetivo[i3 + 2];
      }
      posBase[i3] = x;
      posBase[i3 + 1] = y;
      posBase[i3 + 2] = z;

      const f = fase[i];
      posActual[i3] = x + Math.sin(elapsed * 0.9 + f) * amp;
      posActual[i3 + 1] = y + Math.cos(elapsed * 1.1 + f * 1.7) * amp;
      posActual[i3 + 2] = z + Math.sin(elapsed * 0.7 + f * 2.3) * amp * 0.6;

      const m = mezcla[i];
      const tw = (0.74 + 0.26 * Math.sin(elapsed * (1.4 + (i % 5) * 0.35) + f)) * flash;
      colFigura[i3] = (colA.r + (colB.r - colA.r) * m) * tw;
      colFigura[i3 + 1] = (colA.g + (colB.g - colA.g) * m) * tw;
      colFigura[i3 + 2] = (colA.b + (colB.b - colA.b) * m) * tw;
    }
    geoFigura.attributes.position.needsUpdate = true;
    geoFigura.attributes.color.needsUpdate = true;
    matFigura.size = TAM_FIGURA * (1 + 0.5 * pulsoT);

    // un pequeño "zoom" de cámara al transformarse
    const fov = FOV_BASE + 2.5 * pulsoT;
    if (Math.abs(camera.fov - fov) > 0.001) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    return pulsoT;
  }

  function actualizarCielo(elapsed, dt) {
    ambienteActual += (ambienteObjetivo - ambienteActual) * (1 - Math.exp(-dt * 1.6));
    const brilloCielo = 0.35 + 0.55 * ambienteActual;
    capaEstA.material.opacity = brilloCielo * (0.78 + 0.22 * Math.sin(elapsed * 1.3));
    capaEstB.material.opacity = brilloCielo * (0.78 + 0.22 * Math.sin(elapsed * 1.3 + Math.PI));
    matTerreno.opacity = 0.25 + 0.55 * ambienteActual;
    grupoCielo.rotation.y += 0.004 * dt;

    if (experienciaIniciada && !calib.activo && ambienteActual > 0.6 && elapsed > proximoCometaAmbiente) {
      lanzarCometaAleatorio();
      proximoCometaAmbiente = elapsed + 7 + Math.random() * 8;
    }
  }

  // ---- 5.6 Órbita de frases y fotos ----
  const grupoOrbita = new THREE.Group();
  grupoOrbita.position.y = 3.2;
  scene.add(grupoOrbita);

  // Las frases esperan a que cargue la fuente Poppins
  const fuenteLista = (document.fonts && document.fonts.load)
    ? document.fonts.load("600 34px Poppins", "Aáéíóúñ").catch(() => {})
    : Promise.resolve();

  fuenteLista.then(() => {
    FRASES_ORBITA.forEach((frase, idx) => {
      const sprite = crearSpriteFrase(frase);
      const angulo = (idx / FRASES_ORBITA.length) * Math.PI * 2 + idx * 0.35;
      const radio = 17 + (idx % 3) * 4.5;
      sprite.position.set(Math.cos(angulo) * radio, ((idx % 5) - 2) * 3.6, Math.sin(angulo) * radio);
      grupoOrbita.add(sprite);
    });
  });

  if (FOTOS_ORBITA.length > 0) {
    const totalFotos = Math.max(FOTOS_ORBITA.length * 2, 10);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < totalFotos; i++) {
      const idxFoto = i % FOTOS_ORBITA.length;
      const spriteFoto = crearSpriteFoto(FOTOS_ORBITA[idxFoto], idxFoto);
      const angulo = i * goldenAngle;
      const radio = 14.5 + (i % 3) * 4.2;
      spriteFoto.position.set(
        Math.cos(angulo) * radio,
        ((i / (totalFotos - 1)) - 0.5) * 14,
        Math.sin(angulo) * radio
      );
      grupoOrbita.add(spriteFoto);
    }
  }

  // ==========================================
  // 6. ESCENAS, SINCRONÍA Y ANIMACIÓN
  // ==========================================
  let indiceActivo = 0;
  let escenaActual = ESCENAS[GUION[0]];
  let tiempoEnEscena = 0;
  let experienciaIniciada = false;

  const sceneLabelEl = document.getElementById("scene-title");
  const lyricLabelEl = document.getElementById("scene-lyric");
  const bgMusic = document.getElementById("bg-music");

  const calib = { activo: false, marcas: [], panel: null, estado: null, salida: null };
  const CALIBRACION_HABILITADA = /[?&]calibrar/.test(window.location.search || "");

  function activarEscena(idx, esPrimera) {
    const n = GUION.length;
    indiceActivo = ((idx % n) + n) % n;
    escenaActual = ESCENAS[GUION[indiceActivo]];
    const esc = escenaActual;

    posInicio.set(posBase);
    posObjetivo = generarObjetivosArt3D(esc.art, N, centroFigura, 0.032);
    prepararTransicion();
    progresoMorf = 0;
    tiempoEnEscena = 0;
    dirGiro = indiceActivo % 2 ? 1 : -1;

    const pal = PALETAS[esc.paleta] || PALETAS.esperanza;
    colAObj.setHex(pal[0]);
    colBObj.setHex(pal[1]);

    const clima = esc.clima || {};
    ambienteObjetivo = clima.brillo != null ? clima.brillo : 0.7;
    lluviaObjetivo = clima.lluvia ? 0.5 : 0;
    ondas.push({ t0: tiempoGlobal, fuerza: 0.6 + ambienteObjetivo });
    terrenoSucio = true;
    if (clima.cometa && !esPrimera) {
      cometaProgramado = { t: tiempoGlobal + 0.5, def: clima.cometa };
    }

    if (sceneLabelEl) {
      sceneLabelEl.textContent = `Escena ${String(indiceActivo + 1).padStart(2, "0")}/${n} · ${esc.name}`;
    }
    if (lyricLabelEl) {
      lyricLabelEl.textContent = `${esc.lyric} — ${esc.sub}`;
    }
  }

  window.HistoriaApp = {
    scene, camera, renderer, controls, grupoBase, figuraPoints, ESCENAS, GUION,
    irAEscena: (i) => activarEscena(i, false),
    get indice() { return indiceActivo; }
  };

  // --- Sincronía con el audio ---
  function audioSonando() {
    return !!bgMusic && !bgMusic.paused && !bgMusic.ended &&
      Number.isFinite(bgMusic.duration) && bgMusic.duration > 0;
  }

  let tiemposCache = null;
  let duracionCache = 0;
  function obtenerTiempos() {
    if (TIEMPOS_AUDIO.length === GUION.length) return TIEMPOS_AUDIO;
    const dur = bgMusic.duration;
    if (!tiemposCache || duracionCache !== dur) {
      // reparto automático, proporcional a la duración de cada escena
      const pesos = GUION.map((k) => ESCENAS[k].duracion || DURACION_ESCENA_DEFECTO);
      const total = pesos.reduce((a, b) => a + b, 0);
      let acc = 0;
      tiemposCache = pesos.map((p) => {
        const t = (acc / total) * dur;
        acc += p;
        return t;
      });
      duracionCache = dur;
    }
    return tiemposCache;
  }

  function avanzarEscenas(dt) {
    if (!experienciaIniciada || calib.activo) return;
    let nuevo = indiceActivo;
    if (audioSonando()) {
      const t = bgMusic.currentTime + ADELANTO_SEG;
      const tiempos = obtenerTiempos();
      nuevo = 0;
      for (let i = 0; i < tiempos.length; i++) {
        if (t >= tiempos[i]) nuevo = i;
      }
    } else {
      tiempoEnEscena += dt;
      if (tiempoEnEscena >= (escenaActual.duracion || DURACION_ESCENA_DEFECTO)) {
        nuevo = (indiceActivo + 1) % GUION.length;
      }
    }
    if (nuevo !== indiceActivo) activarEscena(nuevo, false);
  }

  // --- Movimiento suave de la figura (según "mov" de cada escena) ---
  const osc = (p, t) => (p ? Math.sin(t * p[0]) * p[1] + (p[2] || 0) : 0);
  function aplicarMovimiento(elapsed, dt, pulsoT) {
    const esc = escenaActual;
    const m = esc.mov || {};
    figuraPoints.scale.setScalar(1 + osc(m.pulso, elapsed));
    figuraPoints.rotation.set(
      osc(m.giroX, elapsed),
      osc(m.giroY, elapsed) + pulsoT * 0.35 * dirGiro,
      osc(m.giroZ, elapsed)
    );
    figuraPoints.position.y = osc(m.flotar || [1.5, 0.16], elapsed);
    if (typeof esc.actualizar === "function") {
      esc.actualizar(elapsed, dt, window.HistoriaApp);
    }
  }

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    tiempoGlobal = elapsed;

    avanzarEscenas(dt);
    const pulsoT = actualizarFigura(elapsed, dt);
    actualizarCielo(elapsed, dt);
    actualizarTerreno(elapsed);
    actualizarLluvia(dt);
    actualizarCometas(elapsed);
    aplicarMovimiento(elapsed, dt, pulsoT);
    grupoOrbita.rotation.y += 0.09 * dt;

    controls.update();
    renderer.render(scene, camera);
  }

  activarEscena(0, true);
  animate();

  // ==========================================
  // 7. CALIBRACIÓN DE TIEMPOS (solo con ?calibrar en la dirección)
  // ==========================================
  function crearBoton(texto, onClick) {
    const b = document.createElement("button");
    b.textContent = texto;
    b.style.cssText =
      "margin:4px 6px 0 0;padding:8px 12px;border-radius:10px;border:1px solid rgba(125,211,252,.6);" +
      "background:rgba(125,211,252,.15);color:#e0f2fe;font:600 12px Poppins,sans-serif;cursor:pointer";
    b.addEventListener("click", () => {
      b.blur();
      onClick();
    });
    return b;
  }

  function obtenerPanelCalib() {
    if (calib.panel) return calib.panel;
    const panel = document.createElement("div");
    panel.style.cssText =
      "position:fixed;top:12px;left:12px;z-index:60;max-width:min(92vw,380px);padding:12px 14px;" +
      "border-radius:12px;background:rgba(5,19,38,.9);border:1px solid rgba(125,211,252,.5);" +
      "color:#e0f2fe;font:13px/1.45 Poppins,sans-serif";
    const titulo = document.createElement("b");
    titulo.textContent = "Modo calibración";
    const estado = document.createElement("div");
    estado.style.cssText = "margin:8px 0";
    const salida = document.createElement("textarea");
    salida.readOnly = true;
    salida.rows = 4;
    salida.style.cssText =
      "width:100%;margin-top:8px;box-sizing:border-box;background:#0b2036;color:#bae6fd;" +
      "border:1px solid rgba(125,211,252,.4);border-radius:8px;font:11px monospace;display:none";
    panel.appendChild(titulo);
    panel.appendChild(estado);
    panel.appendChild(crearBoton("MARCAR CAMBIO (espacio)", marcarEscena));
    panel.appendChild(crearBoton("Deshacer (←)", deshacerMarca));
    panel.appendChild(crearBoton("Reiniciar", iniciarCalibracion));
    panel.appendChild(salida);
    document.body.appendChild(panel);
    calib.panel = panel;
    calib.estado = estado;
    calib.salida = salida;
    return panel;
  }

  function actualizarPanelCalib() {
    const total = GUION.length;
    const hechas = calib.marcas.length;
    if (hechas >= total) {
      calib.estado.textContent = "¡Listo! Copia esta línea y pégala en TIEMPOS_AUDIO:";
      return;
    }
    const sig = ESCENAS[GUION[hechas]];
    calib.estado.textContent =
      `Marcadas ${hechas}/${total}. Pulsa ESPACIO cuando suene: «${sig.lyric}»`;
  }

  function iniciarCalibracion() {
    obtenerPanelCalib();
    calib.activo = true;
    calib.marcas = [0];
    calib.salida.style.display = "none";
    calib.salida.value = "";
    if (bgMusic) {
      bgMusic.currentTime = 0;
      const p = bgMusic.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    activarEscena(0, true);
    actualizarPanelCalib();
  }

  function marcarEscena() {
    if (!calib.activo || !bgMusic) return;
    if (calib.marcas.length >= GUION.length) return;
    calib.marcas.push(Math.round(bgMusic.currentTime * 100) / 100);
    activarEscena(calib.marcas.length - 1, false);
    if (calib.marcas.length >= GUION.length) {
      const texto = `const TIEMPOS_AUDIO = [${calib.marcas.join(", ")}];`;
      calib.salida.value = texto;
      calib.salida.style.display = "block";
      console.log(texto);
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).catch(() => {});
      }
    }
    actualizarPanelCalib();
  }

  function deshacerMarca() {
    if (!calib.activo || calib.marcas.length <= 1) return;
    calib.marcas.pop();
    calib.salida.style.display = "none";
    activarEscena(calib.marcas.length - 1, true);
    actualizarPanelCalib();
  }

  if (CALIBRACION_HABILITADA) {
    document.addEventListener("keydown", (e) => {
      if (!calib.activo) return;
      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        marcarEscena();
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        deshacerMarca();
      }
    });
  }

  // ==========================================
  // 8. INTERFAZ, MÚSICA Y MODAL
  // ==========================================
  const startScreen = document.getElementById("start-screen");
  const startBtn = document.getElementById("start-btn");
  const modal = document.getElementById("letter-modal");
  const openModalBtn = document.getElementById("open-modal-btn");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const toggleMusicBtn = document.getElementById("toggle-music-btn");

  function actualizarEstadoMusica() {
    if (!bgMusic || !toggleMusicBtn) return;
    toggleMusicBtn.classList.toggle("muted", bgMusic.paused);
    toggleMusicBtn.textContent = bgMusic.paused ? "🔇" : "🎵";
  }

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      experienciaIniciada = true;
      tiempoEnEscena = 0;
      if (startScreen) startScreen.classList.add("fade-out");
      if (bgMusic) {
        bgMusic.volume = 0.45;
        const p = bgMusic.play();
        if (p && typeof p.then === "function") {
          p.then(actualizarEstadoMusica).catch(actualizarEstadoMusica);
        } else {
          actualizarEstadoMusica();
        }
      }
      if (CALIBRACION_HABILITADA) iniciarCalibracion();
    });
  }

  // pause() no devuelve una promesa, por eso se usa async/await
  if (toggleMusicBtn) {
    toggleMusicBtn.addEventListener("click", async () => {
      if (!bgMusic) return;
      try {
        if (bgMusic.paused) await bgMusic.play();
        else bgMusic.pause();
      } catch (e) {
        /* el navegador pudo bloquear la reproducción */
      }
      actualizarEstadoMusica();
    });
  }

  if (openModalBtn && modal) {
    openModalBtn.addEventListener("click", () => modal.classList.remove("hidden"));
  }
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
})();