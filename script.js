const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      const counters = entry.target.querySelectorAll('.counter');
      counters.forEach((counter) => {
        if (counter.dataset.done) return;
        counter.dataset.done = '1';
        const target = +counter.dataset.target;
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = current;
          }
        }, 24);
      });
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => revealObserver.observe(el));

const sections = document.querySelectorAll('section.sec');
const railLinks = document.querySelectorAll('.rail-link');
const floatingBtn = document.getElementById('floatingDownload');

window.addEventListener('scroll', () => {
  let currentId = 'home';
  sections.forEach((sec) => {
    const top = sec.offsetTop - 260;
    if (window.scrollY >= top) {
      currentId = sec.getAttribute('id');
    }
  });

  railLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.sec === currentId);
  });

  if (floatingBtn) {
    floatingBtn.style.opacity = currentId === 'home' ? '0' : '1';
    floatingBtn.style.pointerEvents = currentId === 'home' ? 'none' : 'auto';
  }
});

const screenTabs = document.querySelectorAll('.stab');
const activeScreenImg = document.getElementById('activeScreenImg');

screenTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    screenTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    const nextSrc = tab.dataset.img;
    activeScreenImg.style.opacity = '0.2';
    activeScreenImg.style.transform = 'scale(0.985)';

    setTimeout(() => {
      activeScreenImg.src = nextSrc;
      activeScreenImg.style.opacity = '1';
      activeScreenImg.style.transform = 'scale(1)';
    }, 150);
  });
});
