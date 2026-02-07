const heartsContainer = document.querySelector('.hearts');

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '❤️';

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 3) + 's';

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);
function openLightbox(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  lightboxImg.src = img.src;
  lightbox.style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
let noInterval;

function openPopup() {
  const overlay = document.getElementById("popup-overlay");
  overlay.style.display = "flex";

  startNoRun();
}

function startNoRun() {
  const noBtn = document.querySelector('.no-btn');

  noInterval = setInterval(() => {
    const padding = 80; // keeps it from going off-screen

    const x = Math.random() * (window.innerWidth - padding);
    const y = Math.random() * (window.innerHeight - padding);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  }, 120); // EXTREMELY FAST
}

function celebrateYes() {
  // Stop the No button from moving
  clearInterval(noInterval);

  // Confetti burst
  for (let i = 0; i < 80; i++) {
    createConfetti();
  }

  // Optional: change popup text
  document.querySelector('.popup-question').innerText =
    "Obviouslyy💙";
}

function createConfetti() {
  const confetti = document.createElement("div");
  confetti.classList.add("confetti");

  const colors = ["#f9f7f7", "#3f72af", "#ff6b81", "#ffd166"];
  confetti.style.backgroundColor =
    colors[Math.floor(Math.random() * colors.length)];

  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.animationDuration = 2 + Math.random() * 2 + "s";

  document.body.appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
  }, 4000);
}

