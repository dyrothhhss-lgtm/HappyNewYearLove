
const scenes = document.querySelectorAll(".scene");

const music = document.getElementById("music");
const soundBtn = document.getElementById("soundBtn");

const fireworksVideo =
  document.getElementById("fireworksVideo");

let videoTimer;

function go(id) {
  clearInterval(videoTimer);
  
  scenes.forEach(scene => {
    scene.classList.remove("active");
  });
  
  const target = document.getElementById(id);
  
  if (target) {
    target.classList.add("active");
  }
  
  // Play fireworks only when its scene opens
  if (id === "fireworks") {
    fireworksVideo.play().catch(() => {});
  } else {
    fireworksVideo.pause();
  }
}

/* OPENING */

function begin() {
  music.play().catch(() => {});
  go("choice");
}

/* SOUND */

soundBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    soundBtn.textContent = "♫ SOUND ON";
  } else {
    music.pause();
    soundBtn.textContent = "♫ SOUND OFF";
  }
});

/* ENVELOPE */

function openLetter() {
  document
    .querySelector(".envelope")
    .classList.add("open");
  
  document
    .getElementById("letterContent")
    .classList.add("show");
}

/* VIDEO MODE */

function startVideo() {
  music.play().catch(() => {});
  
  const sequence = [
    "letter",
    "memories",
    "corner",
    "wishlist",
    "game",
    "questions",
    "photobooth",
    "fireworks",
    "thanks"
  ];
  
  let index = 0;
  
  go(sequence[index]);
  
  videoTimer = setInterval(() => {
    index++;
    
    if (index >= sequence.length) {
      clearInterval(videoTimer);
      return;
    }
    
    go(sequence[index]);
    
  }, 8000);
}

/* GAME */

function answer(message) {
  document.getElementById("gameAnswer")
    .textContent = message;
}