const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const heading = document.getElementById('heading');
const card = document.getElementById('proposalCard');
const customMsg = document.getElementById('customMessage');
const maybeMsg = document.getElementById('maybeMessage');

// YES Button
yesBtn.addEventListener('click', () => {
  heading.textContent = 'She Said Yes! 💍';
  card.style.background = 'linear-gradient(180deg,#fff4f6,#fffefc)';
  customMsg.style.display = 'block';
  maybeMsg.style.display = 'none';

  // Hide Maybe button smoothly
  noBtn.style.opacity = '0';
  yesBtn.style.opacity = '0';
  setTimeout(() => {
    noBtn.style.display = 'none';
    yesBtn.style.display = 'none';
  }, 400);

  createConfetti();
});

// MAYBE Button
noBtn.addEventListener('click', () => {
  heading.textContent = 'Maybe...? 🤔';
  card.style.background = 'linear-gradient(180deg,#fef9e7,#fffefc)';
  customMsg.style.display = 'none';
  maybeMsg.style.display = 'block';

  // Hide Yes button smoothly
  yesBtn.style.opacity = '0';
  noBtn.style.opacity = '0';
  setTimeout(() => {
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
  }, 400);
});

// Confetti function
function createConfetti() {
  const confetti = document.getElementById('confetti');
  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    piece.style.left = Math.random() * 100 + '%';
    piece.style.top = '-10px';
    piece.style.background = ['#ff6b81', '#ffb86b', '#8ea8ff', '#7be3c7', '#ffd66b'][Math.floor(Math.random() * 5)];
    confetti.appendChild(piece);

    const dx = (Math.random() - 0.5) * 300;
    const dy = 500 + Math.random() * 300;
    const rot = (Math.random() - 0.5) * 720;

    piece.animate(
      [
        { opacity: 1, transform: `translate(0,0) rotate(0deg)` },
        { opacity: 0, transform: `translate(${dx}px,${dy}px) rotate(${rot}deg)` }
      ],
      { duration: 1500 + Math.random() * 1000, easing: 'cubic-bezier(.2,.7,.2,1)' }
    ).onfinish = () => piece.remove();
  }
}
