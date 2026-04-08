// Animate dragon
const dragon = document.querySelector('.dragon');
dragon.style.animation = "dragonFly 20s linear infinite";

// Animate flame periodically
const flame = document.querySelector('.flame');

function flickerFlame() {
    // random scale and opacity to simulate flicker
    const scaleX = 0.8 + Math.random() * 0.4; // 0.8 → 1.2
    const scaleY = 0.8 + Math.random() * 0.6; // 0.8 → 1.4
    const opacity = 0.6 + Math.random() * 0.4;

    flame.style.transform = `scale(${scaleX}, ${scaleY})`;
    flame.style.opacity = opacity;

    requestAnimationFrame(flickerFlame);
}

flickerFlame();

function openProject(link) {
  window.open(link, "_blank");
}

