// ── Floating Hearts ──
function createHearts() {
    const container = document.getElementById('heartsBg');
    const hearts = ['❤', '💕', '💗', '♥', '💖', '🤍', '💘'];

    setInterval(() => {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 18 + 12) + 'px';
        heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(heart);

        // Remove after animation
        setTimeout(() => heart.remove(), 14000);
    }, 500);
}

// ── Open Letter ──
function openLetter() {
    const envelopeSection = document.getElementById('envelopeSection');
    const letterSection = document.getElementById('letterSection');

    envelopeSection.classList.add('hide');

    setTimeout(() => {
        envelopeSection.style.display = 'none';
        letterSection.classList.add('show');
    }, 900);
}

// ── Music Toggle ──
let isPlaying = false;
function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const btn = document.getElementById('musicBtn');

    if (isPlaying) {
        music.pause();
        btn.textContent = '🎵';
        btn.classList.remove('playing');
    } else {
        music.play().catch(() => {});
        btn.textContent = '🔇';
        btn.classList.add('playing');
    }
    isPlaying = !isPlaying;
}

// ── Init ──
document.addEventListener('DOMContentLoaded', createHearts);
