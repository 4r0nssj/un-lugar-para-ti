
// CAMBIA estos datos por los tuyos antes de publicar.
const PASSWORD = "Lio";

const letters = [
  {
    title: "Cuando necesites una sonrisa",
    body: "Ojalá esta cartita te recuerde lo importante que eres para mí. Incluso en los días más normales, hay algo bonito en saber que estás en mi vida. Espero que hoy encuentres un motivo para sonreír. ♡"
  },
  {
    title: "Lo que me gusta de ti",
    body: "Me gustan muchas cosas de ti, incluso esas que quizá tú no notas. Me gusta tu forma de ser, los pequeños detalles y cómo puedes hacer especial un momento sencillo. No quiero que se te olvide lo mucho que te valoro."
  },
  {
    title: "Para nuestro futuro",
    body: "No necesito que todo sea perfecto. Me gustaría que sigamos compartiendo momentos, aprendiendo y construyendo recuerdos a nuestra manera. Ojalá nos queden muchísimas historias por vivir."
  }
];

const gate = document.querySelector("#gate");
const site = document.querySelector("#site");
const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#password");
const passwordError = document.querySelector("#password-error");

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value === PASSWORD) {
    gate.classList.add("hidden");
    site.classList.remove("hidden");
    window.scrollTo(0, 0);
  } else {
    passwordError.textContent = "Mmm… esa no es. Inténtalo otra vez ♡";
    passwordInput.select();
  }
});

// Cartas existentes.
const modal = document.querySelector("#letter-modal");

document.querySelectorAll(".letter-card").forEach((card) => {
  card.addEventListener("click", () => {
    const letter = letters[Number(card.dataset.letter)];
    document.querySelector("#modal-title").textContent = letter.title;
    document.querySelector("#modal-body").textContent = letter.body;
    modal.classList.remove("hidden");
  });
});

function closeModal() {
  modal.classList.add("hidden");
}

document.querySelector("#close-modal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

// Sorpresa.
document.querySelector("#surprise-button").addEventListener("click", () => {
  const message = document.querySelector("#surprise-message");
  message.classList.toggle("hidden");

  document.querySelector("#surprise-button").textContent =
    message.classList.contains("hidden")
      ? "Descubrir sorpresa ♡"
      : "Volver a esconder ♡";
});

// Música.
const song = document.querySelector("#song");
const musicButton = document.querySelector("#music-button");
const musicLabel = document.querySelector("#music-label");

musicButton.addEventListener("click", async () => {
  try {
    if (song.paused) {
      await song.play();
      musicLabel.textContent = "Pausar canción";
    } else {
      song.pause();
      musicLabel.textContent = "Nuestra canción";
    }
  } catch {
    musicLabel.textContent = "Agrega tu canción";
    alert("Revisa que tu archivo MP3 esté en assets/musica.");
  }
});

// Minijuego de las cajitas.
const giftChoices = document.querySelectorAll(".gift-choice");
const giftFeedback = document.querySelector("#gift-feedback");
const winningGift = 1;

const giftMessages = [
  "JAJAJA, aquí no había nada... bueno, solo una pequeña trampa. 🤭 Prueba con otra.",
  "Encontraste tu regalo. ❤️ Quiero que recuerdes que, entre tantas posibilidades, siempre volvería a elegirte.",
  "Mmm... parece que esta cajita estaba vacía. No te rindas, todavía queda otra. 🤭"
];

giftChoices.forEach((gift) => {
  gift.addEventListener("click", () => {
    if (
      gift.classList.contains("opened") ||
      document.querySelector(".gift-choice.winner")
    ) return;

    const choice = Number(gift.dataset.gift);
    gift.classList.add("opened");

    gift.querySelector(".gift-emoji").textContent =
      choice === winningGift ? "💝" : "📦";

    giftFeedback.textContent = giftMessages[choice];

    if (choice === winningGift) {
      gift.classList.add("winner");
      launchHeartConfetti(24);
    }
  });
});

// Pregunta sobre el día en que comenzó la relación.
const dateOptions = document.querySelectorAll(".date-option");
const quizFeedback = document.querySelector("#quiz-feedback");
const continueButton = document.querySelector("#quiz-continue");

let quizSolved = false;

dateOptions.forEach((option) => {
  option.addEventListener("click", () => {
    if (quizSolved) return;

    if (option.dataset.answer === "true") {
      quizSolved = true;
      option.classList.add("correct");

      dateOptions.forEach((item) => {
        item.disabled = true;
      });

      quizFeedback.textContent =
        "¡Correcto! Sabía que no olvidarías ese día. ❤️";

      continueButton.classList.remove("hidden");
      launchHeartConfetti(42);
    } else {
      quizFeedback.textContent =
        "Mmm... naonao esa fecha no me suena, inténtalo otra vez 🤭";
    }
  });
});

continueButton.addEventListener("click", () => {
  document.querySelector("#cartas").scrollIntoView({
    behavior: "smooth"
  });
});

// Confeti de corazones.
function launchHeartConfetti(amount) {
  const hearts = ["❤️", "💕", "💗", "💖", "♡"];

  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");

    heart.className = "heart-confetti";
    heart.textContent = hearts[
      Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.setProperty(
      "--fall-time",
      `${2.2 + Math.random() * 2.2}s`
    );
    heart.style.setProperty(
      "--heart-size",
      `${14 + Math.random() * 17}px`
    );
    heart.style.setProperty(
      "--drift",
      `${-90 + Math.random() * 180}px`
    );

    document.body.appendChild(heart);

    window.setTimeout(() => heart.remove(), 4800);
  }
}


// ======================================================
// FINAL GALÁCTICO: AGUJERO NEGRO + CORAZÓN 3D DE ESTRELLAS
// ======================================================

const finaleButton = document.querySelector("#start-finale");
const cosmosOverlay = document.querySelector("#cosmos-overlay");
const cosmosCanvas = document.querySelector("#cosmos-canvas");
const cosmosCaption = document.querySelector("#cosmos-caption");
const cosmosClose = document.querySelector("#cosmos-close");
const cosmosCtx = cosmosCanvas.getContext("2d");

let cosmosFrame = 0;
let cosmosRunning = false;
let cosmosResizeHandler;

// Número moderado de partículas para mantener fluidez.
const HEART_PARTICLE_COUNT = 850;

// Genera puntos distribuidos dentro de una forma matemática de corazón.
function createHeartParticles() {
  const particles = [];
  let attempts = 0;

  while (
    particles.length < HEART_PARTICLE_COUNT &&
    attempts < 100000
  ) {
    attempts++;

    const x = Math.random() * 2.5 - 1.25;
    const y = Math.random() * 2.3 - 1.15;

    const equation = Math.pow(
      x * x + y * y - 1,
      3
    ) - x * x * Math.pow(y, 3);

    if (equation <= 0) {
      particles.push({
        x,
        y,
        z: (Math.random() - 0.5) * 0.62,
        size: 0.8 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.12
          ? 42 + Math.random() * 15
          : 320 + Math.random() * 35,
        sparkle: Math.random() < 0.12
      });
    }
  }

  return particles;
}

// Dibuja una pequeña estrella de cuatro puntas.
function drawSparkle(x, y, size, color, alpha) {
  cosmosCtx.save();

  cosmosCtx.globalAlpha = alpha;
  cosmosCtx.fillStyle = color;
  cosmosCtx.shadowColor = color;
  cosmosCtx.shadowBlur = 10;

  cosmosCtx.beginPath();
  cosmosCtx.moveTo(x, y - size);
  cosmosCtx.lineTo(x + size * 0.24, y - size * 0.24);
  cosmosCtx.lineTo(x + size, y);
  cosmosCtx.lineTo(x + size * 0.24, y + size * 0.24);
  cosmosCtx.lineTo(x, y + size);
  cosmosCtx.lineTo(x - size * 0.24, y + size * 0.24);
  cosmosCtx.lineTo(x - size, y);
  cosmosCtx.lineTo(x - size * 0.24, y - size * 0.24);
  cosmosCtx.closePath();
  cosmosCtx.fill();

  cosmosCtx.restore();
}

// Proyecta y dibuja el corazón giratorio en 3D.
function drawHeart3D(particles, centerX, centerY, now, reveal, width, height) {
  const scale = Math.min(width, height) * 0.235;

  // Rotación continua sobre el eje vertical.
  const rotationY = now * 0.00055;

  // Movimiento suave de inclinación para reforzar el volumen.
  const rotationX = Math.sin(now * 0.00045) * 0.12;

  const sinY = Math.sin(rotationY);
  const cosY = Math.cos(rotationY);
  const sinX = Math.sin(rotationX);
  const cosX = Math.cos(rotationX);

  const appear = Math.min(1, reveal * 1.7);
  const easedReveal = 1 - Math.pow(1 - appear, 3);

  const projected = [];

  particles.forEach((p) => {
    // Escala progresiva: el corazón se construye desde el centro.
    const originalX = p.x * easedReveal;
    const originalY = p.y * easedReveal;
    const originalZ = p.z * easedReveal;

    // Rotación horizontal.
    const rotatedX = originalX * cosY + originalZ * sinY;
    const rotatedZ = -originalX * sinY + originalZ * cosY;

    // Rotación vertical.
    const rotatedY = originalY * cosX - rotatedZ * sinX;
    const finalZ = originalY * sinX + rotatedZ * cosX;

    const worldX = rotatedX * scale;
    const worldY = -rotatedY * scale;
    const worldZ = finalZ * scale;

    // Perspectiva: los puntos cercanos se ven ligeramente mayores.
    const perspective = 520 / (520 + worldZ);

    projected.push({
      x: centerX + worldX * perspective,
      y: centerY + worldY * perspective,
      z: worldZ,
      size: p.size * perspective,
      hue: p.hue,
      phase: p.phase,
      sparkle: p.sparkle
    });
  });

  // Pintar primero los puntos más alejados.
  projected.sort((a, b) => a.z - b.z);

  projected.forEach((p) => {
    const twinkle =
      0.65 + 0.35 * Math.sin(now * 0.003 + p.phase);

    const alpha = easedReveal * twinkle;
    const color = `hsl(${p.hue} 100% 82%)`;

    if (p.sparkle) {
      drawSparkle(
        p.x,
        p.y,
        p.size * 2.1,
        color,
        alpha
      );
    } else {
      cosmosCtx.globalAlpha = alpha;
      cosmosCtx.fillStyle = color;
      cosmosCtx.shadowColor = color;
      cosmosCtx.shadowBlur = 7;

      cosmosCtx.beginPath();
      cosmosCtx.arc(
        p.x,
        p.y,
        Math.max(0.5, p.size),
        0,
        Math.PI * 2
      );
      cosmosCtx.fill();
    }
  });

  cosmosCtx.globalAlpha = 1;
  cosmosCtx.shadowBlur = 0;
}

function startCosmicFinale() {
  if (cosmosRunning) return;

  cosmosRunning = true;

  cosmosOverlay.classList.remove("hidden");
  cosmosOverlay.setAttribute("aria-hidden", "false");

  cosmosCaption.classList.remove("visible");
  cosmosClose.classList.remove("visible");

  document.body.style.overflow = "hidden";

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    cosmosCanvas.width = Math.floor(window.innerWidth * dpr);
    cosmosCanvas.height = Math.floor(window.innerHeight * dpr);

    cosmosCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  resize();

  cosmosResizeHandler = resize;
  window.addEventListener("resize", resize);

  const w = () => window.innerWidth;
  const h = () => window.innerHeight;
  const cx = () => w() / 2;
  const cy = () => h() / 2;

  // Fotografías de la galería.
  const photos = [
    ...document.querySelectorAll(".gallery img")
  ].filter((img) => img.getAttribute("src"));

  const photoBits = photos.map((img, i) => ({
    img,
    angle: Math.PI * 2 * i / Math.max(photos.length, 1),
    spin: Math.random() * 2 - 1
  }));

  // Estrellas del fondo.
  const stars = Array.from({
    length: Math.min(
      850,
      Math.max(420, Math.floor(w() * h() / 1500))
    )
  }, () => ({
    x: Math.random() * w(),
    y: Math.random() * h(),
    r: Math.random() * 1.5 + 0.25,
    a: Math.random() * 0.65 + 0.15,
    tw: Math.random() * 6
  }));

  const rand = (a, b) => a + Math.random() * (b - a);

  // Partículas de la explosión inicial.
  const burst = [];

  // Corazón tridimensional.
  const heartParticles = createHeartParticles();

  const start = performance.now();
  const duration = 14500;

  function draw(now) {
    if (!cosmosRunning) return;

    const elapsed = now - start;
    const phase = Math.min(elapsed / duration, 1);

    cosmosCtx.clearRect(0, 0, w(), h());

    // Fondo estrellado.
    stars.forEach((s) => {
      cosmosCtx.globalAlpha =
        s.a * (0.65 + 0.35 * Math.sin(now * 0.001 + s.tw));

      cosmosCtx.fillStyle = "#d9d7ff";
      cosmosCtx.beginPath();
      cosmosCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      cosmosCtx.fill();
    });

    cosmosCtx.globalAlpha = 1;

    const centerX = cx();
    const centerY = cy();

    // Las fotografías orbitan y se acercan al agujero negro.
    if (phase < 0.38) {
      const t = phase / 0.38;

      photoBits.forEach((p) => {
        const angle = p.angle + now * 0.00055 * p.spin * 3;

        const radius =
          Math.max(w(), h()) * 0.43 * (1 - t) +
          Math.min(w(), h()) * 0.035;

        const x =
          centerX + Math.cos(angle) * radius * (1 - t * 0.55);

        const y =
          centerY + Math.sin(angle) * radius * 0.55 * (1 - t * 0.55);

        const size = Math.max(
          5,
          Math.min(75, w() * 0.17) * (1 - t * 0.72)
        );

        cosmosCtx.save();
        cosmosCtx.translate(x, y);
        cosmosCtx.rotate(angle * 0.22);

        cosmosCtx.shadowColor = "#b78cff";
        cosmosCtx.shadowBlur = 18;

        cosmosCtx.beginPath();
        cosmosCtx.arc(0, 0, size * 0.52, 0, Math.PI * 2);
        cosmosCtx.clip();

        try {
          cosmosCtx.drawImage(
            p.img,
            -size / 2,
            -size / 2,
            size,
            size
          );
        } catch (e) {}

        cosmosCtx.restore();
      });

      // Disco de acreción.
      cosmosCtx.save();
      cosmosCtx.translate(centerX, centerY);
      cosmosCtx.rotate(now * 0.0005);

      cosmosCtx.strokeStyle =
        `rgba(172,126,255,${0.3 + 0.4 * (1 - t)})`;

      cosmosCtx.lineWidth = 2;

      for (let j = 0; j < 7; j++) {
        cosmosCtx.beginPath();
        cosmosCtx.ellipse(
          0,
          0,
          28 + j * 11,
          10 + j * 4,
          0,
          0,
          Math.PI * 2
        );
        cosmosCtx.stroke();
      }

      cosmosCtx.restore();

      // Agujero negro.
      const glow = cosmosCtx.createRadialGradient(
        centerX,
        centerY,
        3,
        centerX,
        centerY,
        58
      );

      glow.addColorStop(0, "#000");
      glow.addColorStop(0.55, "#02020a");
      glow.addColorStop(0.78, "#583d86");
      glow.addColorStop(1, "rgba(110,75,170,0)");

      cosmosCtx.fillStyle = glow;
      cosmosCtx.beginPath();
      cosmosCtx.arc(centerX, centerY, 60, 0, Math.PI * 2);
      cosmosCtx.fill();
    }

    // Explosión de partículas luminosas.
    if (phase >= 0.34 && burst.length === 0) {
      for (let i = 0; i < 900; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = rand(1.2, 8);

        burst.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: rand(0.55, 1),
          r: rand(0.7, 2.2),
          hue: rand(260, 335)
        });
      }
    }

    if (phase >= 0.34 && phase < 0.72) {
      const t = (phase - 0.34) / 0.38;

      burst.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;

        b.vx *= 0.985;
        b.vy *= 0.985;

        cosmosCtx.globalAlpha = Math.max(0, (1 - t) * b.life);
        cosmosCtx.fillStyle = `hsl(${b.hue} 100% 78%)`;

        cosmosCtx.beginPath();
        cosmosCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        cosmosCtx.fill();
      });

      cosmosCtx.globalAlpha = 1;
    }

    // El corazón aparece y comienza a girar.
    if (phase >= 0.56) {
      const reveal = Math.min((phase - 0.56) / 0.24, 1);

      drawHeart3D(
        heartParticles,
        centerX,
        centerY,
        now,
        reveal,
        w(),
        h()
      );

      if (phase > 0.76) {
        cosmosCaption.classList.add("visible");

        // Fuegos artificiales alrededor del corazón.
        if (Math.random() < 0.075) {
          const fx = rand(w() * 0.12, w() * 0.88);
          const fy = rand(h() * 0.12, h() * 0.65);

          for (let i = 0; i < 38; i++) {
            const a = i / 38 * Math.PI * 2;
            const v = rand(1, 4.2);

            burst.push({
              x: fx,
              y: fy,
              vx: Math.cos(a) * v,
              vy: Math.sin(a) * v,
              life: 1,
              r: rand(0.8, 2),
              hue: rand(175, 320),
              fire: true
            });
          }
        }

        // Actualizar y dibujar los fuegos artificiales.
        for (let i = burst.length - 1; i >= 0; i--) {
          const b = burst[i];

          if (!b.fire) continue;

          b.x += b.vx;
          b.y += b.vy;

          b.vx *= 0.97;
          b.vy *= 0.97;
          b.life -= 0.012;

          cosmosCtx.globalAlpha = Math.max(0, b.life);
          cosmosCtx.fillStyle = `hsl(${b.hue} 100% 78%)`;

          cosmosCtx.beginPath();
          cosmosCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          cosmosCtx.fill();

          if (b.life <= 0) {
            burst.splice(i, 1);
          }
        }

        cosmosCtx.globalAlpha = 1;
      }
    }

    if (phase >= 1) {
      cosmosClose.classList.add("visible");
    }

    cosmosFrame = requestAnimationFrame(draw);
  }

  cosmosFrame = requestAnimationFrame(draw);
}

function closeCosmicFinale() {
  cosmosRunning = false;

  cancelAnimationFrame(cosmosFrame);

  if (cosmosResizeHandler) {
    window.removeEventListener("resize", cosmosResizeHandler);
  }

  cosmosOverlay.classList.add("hidden");
  cosmosOverlay.setAttribute("aria-hidden", "true");

  cosmosCaption.classList.remove("visible");
  cosmosClose.classList.remove("visible");

  document.body.style.overflow = "";
}

finaleButton.addEventListener("click", startCosmicFinale);
cosmosClose.addEventListener("click", closeCosmicFinale);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cosmosRunning) {
    closeCosmicFinale();
  }
});
