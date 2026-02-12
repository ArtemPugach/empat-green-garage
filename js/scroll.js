document.addEventListener('DOMContentLoaded', () => {
  const scroller = document.querySelector('.popular-drinks__scroller');
  if (!scroller) return;

  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  scroller.addEventListener('mousedown', (e) => {
    isDown = true;
    scroller.classList.add('is-dragging');
    startX = e.clientX;
    startScrollLeft = scroller.scrollLeft;
    e.preventDefault();
  });

  document.addEventListener('mouseup', () => {
    isDown = false;
    scroller.classList.remove('is-dragging');
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    scroller.scrollLeft = startScrollLeft - dx;
  });

  scroller.addEventListener('dragstart', (e) => e.preventDefault());
});
