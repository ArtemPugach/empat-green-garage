document.addEventListener('DOMContentLoaded', () => {

  const is820 = () => window.matchMedia('(max-width: 820px)').matches;
  const is950 = () => window.matchMedia('(max-width: 950px)').matches;

  const setups = [
    { selector: '.popular-drinks__scroller', enable: () => true },
    { selector: '.menu__tabs',               enable: () => is820() },
    { selector: '.reviews__grid',            enable: () => is820() },
    { selector: '.events__filters',          enable: () => is950() },
  ];

  setups.forEach(({ selector, enable }) => {
    const scroller = document.querySelector(selector);
    if (!scroller) return;

    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    scroller.addEventListener('mousedown', (e) => {
      if (!enable()) return;

      isDown = true;
      scroller.classList.add('is-dragging');
      startX = e.clientX;
      startScrollLeft = scroller.scrollLeft;
      e.preventDefault();
    });

    document.addEventListener('mouseup', () => {
      if (!isDown) return;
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

});