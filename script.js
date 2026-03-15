/* Scroll reveal */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target); // one time only 
      }
    });
  },
  { threshold: 0.12 } // trigger at 12%
);

document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});


/* Skill bars */

const skillBarsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {

        const fills = entry.target.querySelectorAll('.skill-fill');

        fills.forEach((fill, index) => {
          setTimeout(() => {
            fill.style.width = fill.dataset.width + '%';
          }, index * 100); // 100ms delay for each bar
        });

        skillBarsObserver.unobserve(entry.target); // one time only
      }
    });
  },
  { threshold: 0.3 } // trigger at 30%
);

const skillBarsEl = document.getElementById('skill-bars');
if (skillBarsEl) {
  skillBarsObserver.observe(skillBarsEl);
}


/* NAVIGATION ACTIVE */

const sections     = document.querySelectorAll('section[id]');
const navLinks     = document.querySelectorAll('.s-link');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;

        navLinks.forEach((link) => {
          // true if the href of the link match the displayed section
          const isActive = link.getAttribute('href') === '#' + currentId;
          link.classList.toggle('active', isActive);
        });
      }
    });
  },
  { threshold: 0.4 } // trigger at 40%
);

sections.forEach((section) => {
  navObserver.observe(section);
});


const stackCards = document.querySelectorAll('.stack-card');

stackCards.forEach((card) => {
  const header = card.querySelector('.stack-card-header');

  header.addEventListener('click', () => {
    const isAlreadyOpen = card.classList.contains('open');

    // closes all cards 
    stackCards.forEach((c) => c.classList.remove('open'));

    // Open the one clicked only if it wasn't already open
    if (!isAlreadyOpen) {
      card.classList.add('open');
    }
  });
});