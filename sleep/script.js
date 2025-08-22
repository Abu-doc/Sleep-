// Function to create floating stars
function createStar() {
  const star = document.createElement("div");
  star.classList.add("float");
  star.textContent = "✨";
  star.style.left = Math.random() * 100 + "vw";
  star.style.fontSize = 14 + Math.random() * 14 + "px";
  star.style.animationDuration = 3 + Math.random() * 4 + "s";
  document.body.appendChild(star);

  setTimeout(() => star.remove(), 8000);
}

// Function to create floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("float");
  heart.textContent = "💜";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 18 + Math.random() * 18 + "px";
  heart.style.animationDuration = 3 + Math.random() * 4 + "s";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 8000);
}

// Detect which page we are on
if (document.body.classList.contains("night")) {
  setInterval(createStar, 500); // falling stars
}

if (document.body.classList.contains("warm")) {
  setInterval(createHeart, 600); // falling hearts
}

// ---- SONG CONTROLS ----
const song = document.getElementById("song");
const playBtn = document.getElementById("playBtn");
const replayBtn = document.getElementById("replayBtn");
const lines = document.querySelectorAll("#lines p");

if (playBtn && song) {
  playBtn.addEventListener("click", () => {
    if (song.paused) {
      song.play();
      playBtn.textContent = "pause song ⏸️";
    } else {
      song.pause();
      playBtn.textContent = "play song 🎵";
    }
  });
}

if (replayBtn && song) {
  replayBtn.addEventListener("click", () => {
    // restart song
    song.currentTime = 0;
    song.play();
    playBtn.textContent = "pause song ⏸️";

    // restart text reveal
    lines.forEach((line) => {
      line.style.opacity = 0;
      line.style.transition = "opacity 0.8s";
    });

    let i = 0;
    function showLine() {
      if (i < lines.length) {
        lines[i].style.opacity = 1;
        i++;
        setTimeout(showLine, 1400); // same delay as warm.html
      }
    }
    showLine();
  });
}

// ---- SEND HUG BUTTON (big heart popup) ----
const hugBtn = document.getElementById("hugBtn");
if (hugBtn) {
  hugBtn.addEventListener("click", () => {
    const bigHeart = document.createElement("div");
    bigHeart.classList.add("big-heart");
    bigHeart.textContent = "💖";
    document.body.appendChild(bigHeart);

    // play song when hug is sent (extra magic ✨)
    if (song) {
      song.currentTime = 0;
      song.play();
      playBtn.textContent = "pause song ⏸️";
    }

    setTimeout(() => bigHeart.remove(), 3000);
  });
}
