// CAMBIA estos datos por los tuyos antes de publicar.
const PASSWORD = "cambia-esta-clave"; // Reemplázala por una palabra o fecha que solo ella conozca.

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

const modal = document.querySelector("#letter-modal");
document.querySelectorAll(".letter-card").forEach((card) => {
  card.addEventListener("click", () => {
    const letter = letters[Number(card.dataset.letter)];
    document.querySelector("#modal-title").textContent = letter.title;
    document.querySelector("#modal-body").textContent = letter.body;
    modal.classList.remove("hidden");
  });
});
function closeModal() { modal.classList.add("hidden"); }
document.querySelector("#close-modal").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

document.querySelector("#surprise-button").addEventListener("click", () => {
  const message = document.querySelector("#surprise-message");
  message.classList.toggle("hidden");
  document.querySelector("#surprise-button").textContent =
    message.classList.contains("hidden") ? "Descubrir sorpresa ♡" : "Volver a esconder ♡";
});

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
    alert("Agrega tu archivo MP3 en assets/musica y llámalo nuestra-cancion.mp3");
  }
});
