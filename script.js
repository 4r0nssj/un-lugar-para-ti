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


// Minijuego: una cajita guarda la sorpresa especial.
const giftChoices = document.querySelectorAll(".gift-choice");
const giftFeedback = document.querySelector("#gift-feedback");
const winningGift = 1; // La cajita del centro contiene la sorpresa.
const giftMessages = [
  "JAJAJA, aquí no había nada... bueno, solo una pequeña trampa. 🤭 Prueba con otra.",
  "Encontraste tu regalo. ❤️ Quiero que recuerdes que, entre tantas posibilidades, siempre volvería a elegirte.",
  "Mmm... parece que esta cajita estaba vacía. No te rindas, todavía queda otra. 🤭"
];

giftChoices.forEach((gift) => {
  gift.addEventListener("click", () => {
    if (gift.classList.contains("opened") || document.querySelector(".gift-choice.winner")) return;
    const choice = Number(gift.dataset.gift);
    gift.classList.add("opened");
    gift.querySelector(".gift-emoji").textContent = choice === winningGift ? "💝" : "📦";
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
      dateOptions.forEach((item) => { item.disabled = true; });
      quizFeedback.textContent = "¡Correcto! Sabía que no olvidarías ese día. ❤️";
      continueButton.classList.remove("hidden");
      launchHeartConfetti(42);
    } else {
      quizFeedback.textContent = "Mmm... naonao esa fecha no me suena, inténtalo otra vez 🤭";
    }
  });
});

continueButton.addEventListener("click", () => {
  document.querySelector("#cartas").scrollIntoView({ behavior: "smooth" });
});

function launchHeartConfetti(amount) {
  const hearts = ["❤️", "💕", "💗", "💖", "♡"];
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-confetti";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.setProperty("--fall-time", `${2.2 + Math.random() * 2.2}s`);
    heart.style.setProperty("--heart-size", `${14 + Math.random() * 17}px`);
    heart.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 4800);
  }
}


// Cierre galáctico: las fotografías convergen, explotan en estrellas y forman un ramo.
const finaleButton = document.querySelector("#start-finale");
const cosmosOverlay = document.querySelector("#cosmos-overlay");
const cosmosCanvas = document.querySelector("#cosmos-canvas");
const cosmosCaption = document.querySelector("#cosmos-caption");
const cosmosClose = document.querySelector("#cosmos-close");
const cosmosCtx = cosmosCanvas.getContext("2d");
let cosmosFrame = 0;
let cosmosRunning = false;
let cosmosResizeHandler;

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
  const w = () => window.innerWidth, h = () => window.innerHeight;
  const cx = () => w()/2, cy = () => h()/2;
  const photos = [...document.querySelectorAll(".gallery img")].filter(img => img.getAttribute("src"));
  const stars = Array.from({length: Math.min(850, Math.max(420, Math.floor(w()*h()/1500)))}, () => ({
    x:Math.random()*w(), y:Math.random()*h(), r:Math.random()*1.5+.25, a:Math.random()*.65+.15, tw:Math.random()*6
  }));
  const photoBits = photos.map((img,i) => ({img, angle:(Math.PI*2*i/Math.max(photos.length,1)), spin:Math.random()*2-1}));
  const burst = [];
  const bouquet = [];
  const flowers = [
    {x:-.23,y:-.12,z:0,size:1.0,petals:7},
    {x:.02,y:-.25,z:.1,size:1.12,petals:8},
    {x:.25,y:-.10,z:-.04,size:.94,petals:7},
    {x:-.08,y:.02,z:.12,size:.72,petals:6}
  ];
  const rand=(a,b)=>a+Math.random()*(b-a);
  // Tallos como nubes de puntos.
  for(let stem=0;stem<5;stem++){
    const baseX=(stem-2)*.075;
    for(let i=0;i<95;i++){
      const t=i/94;
      bouquet.push({kind:"stem",x:baseX*(1-t)+(.02*Math.sin(t*3+stem)) ,y:.42-t*.52,z:rand(-.12,.12),size:rand(.7,1.6),phase:rand(0,6.28)});
    }
  }
  // Pétalos, centros y polvo estelar de cada flor en coordenadas 3D.
  flowers.forEach((f,fi)=>{
    for(let petal=0;petal<f.petals;petal++){
      const angle=petal/f.petals*Math.PI*2;
      for(let i=0;i<190;i++){
        const t=Math.random(), across=rand(-.14,.14);
        const radius=(.035+t*.17)*f.size;
        const x=f.x+Math.cos(angle)*radius+Math.cos(angle+Math.PI/2)*across;
        const y=f.y+Math.sin(angle)*radius*.78+Math.sin(angle+Math.PI/2)*across*.7;
        bouquet.push({kind:"petal",x,y,z:f.z+rand(-.13,.13),size:rand(.65,1.75),hue:fi%2?278+rand(-16,18):318+rand(-13,16),phase:rand(0,6.28)});
      }
    }
    for(let i=0;i<130;i++){
      const a=Math.random()*Math.PI*2, r=Math.sqrt(Math.random())*.045*f.size;
      bouquet.push({kind:"center",x:f.x+Math.cos(a)*r,y:f.y+Math.sin(a)*r,z:f.z+rand(-.025,.025),size:rand(1,2.2),phase:rand(0,6.28)});
    }
  });
  // Lazo y pequeñas hojas.
  for(let i=0;i<240;i++){
    const t=Math.random(), side=Math.random()<.5?-1:1;
    bouquet.push({kind:"leaf",x:side*(.04+t*.18),y:.12+t*.23,z:rand(-.1,.1),size:rand(.7,1.5),phase:rand(0,6.28)});
  }
  const start=performance.now();
  const duration=14500;
  function draw(now){
    if(!cosmosRunning)return;
    const elapsed=now-start, phase=Math.min(elapsed/duration,1);
    cosmosCtx.clearRect(0,0,w(),h());
    // Cielo profundo y estrellas de fondo.
    stars.forEach(s=>{cosmosCtx.globalAlpha=s.a*(.65+.35*Math.sin(now*.001+s.tw));cosmosCtx.fillStyle="#d9d7ff";cosmosCtx.beginPath();cosmosCtx.arc(s.x,s.y,s.r,0,Math.PI*2);cosmosCtx.fill()});
    cosmosCtx.globalAlpha=1;
    const centerX=cx(), centerY=cy();
    // Fotos reales: orbitan y son absorbidas por el horizonte.
    if(phase<.38){
      const t=phase/.38;
      photoBits.forEach((p,i)=>{
        const angle=p.angle+now*.00055*p.spin*3;
        const radius=(Math.max(w(),h())*.43)*(1-t)+Math.min(w(),h())*.035;
        const x=centerX+Math.cos(angle)*radius*(1-t*.55);
        const y=centerY+Math.sin(angle)*radius*.55*(1-t*.55);
        const size=Math.max(5,Math.min(75,w()*.17)*(1-t*.72));
        cosmosCtx.save();cosmosCtx.translate(x,y);cosmosCtx.rotate(angle*.22);
        cosmosCtx.shadowColor="#b78cff";cosmosCtx.shadowBlur=18;
        cosmosCtx.beginPath();cosmosCtx.arc(0,0,size*.52,0,Math.PI*2);cosmosCtx.clip();
        try{cosmosCtx.drawImage(p.img,-size/2,-size/2,size,size)}catch(e){}
        cosmosCtx.restore();
      });
      // Disco de acreción y agujero negro.
      cosmosCtx.save();cosmosCtx.translate(centerX,centerY);cosmosCtx.rotate(now*.0005);
      cosmosCtx.strokeStyle=`rgba(172,126,255,${.3+.4*(1-t)})`;cosmosCtx.lineWidth=2;
      for(let j=0;j<7;j++){cosmosCtx.beginPath();cosmosCtx.ellipse(0,0,28+j*11,10+j*4,0,0,Math.PI*2);cosmosCtx.stroke()}
      cosmosCtx.restore();
      const glow=cosmosCtx.createRadialGradient(centerX,centerY,3,centerX,centerY,58);
      glow.addColorStop(0,"#000");glow.addColorStop(.55,"#02020a");glow.addColorStop(.78,"#583d86");glow.addColorStop(1,"rgba(110,75,170,0)");
      cosmosCtx.fillStyle=glow;cosmosCtx.beginPath();cosmosCtx.arc(centerX,centerY,60,0,Math.PI*2);cosmosCtx.fill();
    }
    // Explosión de polvo luminoso que da paso al ramo.
    if(phase>=.34 && burst.length===0){
      for(let i=0;i<900;i++){const a=Math.random()*Math.PI*2, v=rand(1.2,8);burst.push({x:centerX,y:centerY,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(.55,1),r:rand(.7,2.2),h:rand(260,335)})}
    }
    if(phase>=.34 && phase<.72){
      const t=(phase-.34)/.38;
      burst.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vx*=.985;b.vy*=.985;cosmosCtx.globalAlpha=Math.max(0,(1-t)*b.life);cosmosCtx.fillStyle=`hsl(${b.h} 100% 78%)`;cosmosCtx.beginPath();cosmosCtx.arc(b.x,b.y,b.r,0,Math.PI*2);cosmosCtx.fill()});
      cosmosCtx.globalAlpha=1;
    }
    // El ramo aparece desde el centro, con perspectiva y brillo de galaxia.
    if(phase>=.56){
      const reveal=Math.min((phase-.56)/.24,1);
      const scale=Math.min(w()/650,h()/760,1.15);
      const rot=Math.sin(now*.00025)*.06;
      bouquet.forEach(pt=>{
        const x=pt.x*scale* Math.min(w(),h())*1.55;
        const y=pt.y*scale* Math.min(w(),h())*1.55;
        const z=pt.z*scale*180;
        const xr=x*Math.cos(rot)-z*Math.sin(rot), zr=x*Math.sin(rot)+z*Math.cos(rot);
        const perspective=420/(420+zr);
        const px=centerX+xr*perspective, py=centerY+y*perspective;
        const appear=Math.min(1,reveal*1.5);
        const twinkle=.65+.35*Math.sin(now*.003+pt.phase);
        cosmosCtx.globalAlpha=appear*twinkle;
        let color="#b8ffe8";
        if(pt.kind==="petal")color=`hsl(${pt.hue} 100% 78%)`;
        if(pt.kind==="center")color="#fff2a6";
        if(pt.kind==="stem"||pt.kind==="leaf")color=pt.kind==="leaf"?"#8effd0":"#8debd0";
        cosmosCtx.shadowColor=color;cosmosCtx.shadowBlur=pt.kind==="center"?13:7;
        cosmosCtx.fillStyle=color;cosmosCtx.beginPath();cosmosCtx.arc(px,py,pt.size*perspective*(.6+appear*.4),0,Math.PI*2);cosmosCtx.fill();
      });
      cosmosCtx.globalAlpha=1;cosmosCtx.shadowBlur=0;
      if(phase>.76){
        cosmosCaption.classList.add("visible");
        // Fuegos artificiales alrededor del ramo.
        if(Math.random()<.075){
          const fx=rand(w()*.12,w()*.88), fy=rand(h()*.12,h()*.65);
          for(let i=0;i<38;i++){const a=i/38*Math.PI*2,v=rand(1,4.2);burst.push({x:fx,y:fy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,r:rand(.8,2),h:rand(175,320),fire:true})}
        }
        for(let i=burst.length-1;i>=0;i--){const b=burst[i];if(!b.fire)continue;b.x+=b.vx;b.y+=b.vy;b.vx*=.97;b.vy*=.97;b.life-=.012;cosmosCtx.globalAlpha=Math.max(0,b.life);cosmosCtx.fillStyle=`hsl(${b.h} 100% 78%)`;cosmosCtx.beginPath();cosmosCtx.arc(b.x,b.y,b.r,0,Math.PI*2);cosmosCtx.fill();if(b.life<=0)burst.splice(i,1)}
        cosmosCtx.globalAlpha=1;
      }
    }
    if(phase>=1)cosmosClose.classList.add("visible");
    cosmosFrame=requestAnimationFrame(draw);
  }
  cosmosFrame=requestAnimationFrame(draw);
}
function closeCosmicFinale(){
  cosmosRunning=false;cancelAnimationFrame(cosmosFrame);
  if(cosmosResizeHandler)window.removeEventListener("resize",cosmosResizeHandler);
  cosmosOverlay.classList.add("hidden");cosmosOverlay.setAttribute("aria-hidden","true");
  cosmosCaption.classList.remove("visible");cosmosClose.classList.remove("visible");
  document.body.style.overflow="";
}
finaleButton.addEventListener("click",startCosmicFinale);
cosmosClose.addEventListener("click",closeCosmicFinale);
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&cosmosRunning)closeCosmicFinale()});
