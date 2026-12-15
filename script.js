// Scroll Reveal Animation
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealEls.forEach((el) => revealObserver.observe(el));

// Side Rail Active ScrollSpy
const sections = document.querySelectorAll('section.sec');
const railLinks = document.querySelectorAll('.rail-link');
const floatingBtn = document.getElementById('floatingDownload');

window.addEventListener('scroll', () => {
  let currentId = 'home';
  sections.forEach((sec) => {
    const top = sec.offsetTop - 240;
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

// Interactive Screen Switcher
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

// Open-source Licenses Modal
const openLicensesBtn = document.getElementById('openLicensesBtn');
const closeLicensesBtn = document.getElementById('closeLicensesBtn');
const licensesModal = document.getElementById('licensesModal');

if (openLicensesBtn && licensesModal) {
  openLicensesBtn.addEventListener('click', () => {
    licensesModal.classList.add('open');
    licensesModal.setAttribute('aria-hidden', 'false');
  });
  closeLicensesBtn.addEventListener('click', () => {
    licensesModal.classList.remove('open');
    licensesModal.setAttribute('aria-hidden', 'true');
  });
  licensesModal.addEventListener('click', (e) => {
    if (e.target === licensesModal) {
      licensesModal.classList.remove('open');
      licensesModal.setAttribute('aria-hidden', 'true');
    }
  });
}
