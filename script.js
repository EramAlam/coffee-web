document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector('.coffee-carousel');
  const track = container.querySelector('.coffee-carousel-track');
  const btnPrev = container.querySelector('.coffee-left');
  const btnNext = container.querySelector('.coffee-right');

  let current = 0;
  const gap = 20; // must match CSS gap

  function getCardWidth() {
    const card = track.querySelector('.coffee-card');
    return card ? card.getBoundingClientRect().width + gap : 0;
  }

  function getMaxIndex() {
    const visibleWidth = container.clientWidth;
    const totalWidth = track.scrollWidth;
    const step = getCardWidth();
    const max = Math.ceil((totalWidth - visibleWidth) / step);
    return Math.max(0, max);
  }

  function update() {
  const step = getCardWidth();
  const maxIndex = getMaxIndex();
  if (current < 0) current = 0;
  if (current > maxIndex) current = maxIndex;

  // add fade effect
  track.classList.add("fade");
  setTimeout(() => {
    track.style.transform = `translateX(-${current * step}px)`;
    track.classList.remove("fade");
  }, 200);

  btnPrev.disabled = current === 0;
  btnNext.disabled = current === maxIndex;
}

  btnPrev.addEventListener('click', () => {
    current--;
    update();
  });

  btnNext.addEventListener('click', () => {
    current++;
    update();
  });

  window.addEventListener('resize', () => {
    update();
  });

  update(); // initial call
});
let startX = 0;
let isDown = false;

track.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX;
});

track.addEventListener('mouseup', (e) => {
  if (!isDown) return;
  const diff = e.pageX - startX;
  if (diff > 50) current--;      // swipe right → previous
  else if (diff < -50) current++; // swipe left → next
  update();
  isDown = false;
});

track.addEventListener('mouseleave', () => (isDown = false));

// touch events for mobile
track.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

track.addEventListener('touchend', (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = endX - startX;
  if (diff > 50) current--;
  else if (diff < -50) current++;
  update();
});