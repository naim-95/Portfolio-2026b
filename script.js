document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const txt1 = document.querySelector('.txt1');
  const txt2 = document.querySelector('.txt2');
  const txt3 = document.querySelector('.txt3');
  const txt3a = document.querySelector('.txt3a');

  const lines = [
    { el: txt1, text: "Hi, I'm", speed: 60 },
    { el: txt2, text: 'Naim.', speed: 80 },
    { el: txt3, text: 'Foundational Knowledge:', speed: 35 },
    {
      el: txt3a,
      text: 'Android App Development • Front-End Development • Full-Stack IoT Development',
      speed: 25,
    },
  ];

  function showAllHeroTextImmediately() {
    lines.forEach(({ el, text }) => {
      if (el) {
        el.textContent = text;
        el.classList.remove('typing-cursor');
      }
    });
  }

  function typeText(element, text, speed, callback) {
    if (!element) {
      if (callback) callback();
      return;
    }

    element.textContent = '';
    element.classList.add('typing-cursor');

    let index = 0;

    function typeNextChar() {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index += 1;
        setTimeout(typeNextChar, speed);
      } else {
        element.classList.remove('typing-cursor');
        if (callback) callback();
      }
    }

    typeNextChar();
  }

  if (txt1 && txt2 && txt3 && txt3a) {
    if (prefersReducedMotion) {
      showAllHeroTextImmediately();
    } else {
      lines.forEach(({ el }) => {
        el.textContent = '';
      });

      let currentLineIndex = 0;

      function runNextLine() {
        if (currentLineIndex < lines.length) {
          const current = lines[currentLineIndex];
          currentLineIndex += 1;
          typeText(current.el, current.text, current.speed, runNextLine);
        }
      }

      setTimeout(runNextLine, 250);
    }
  }

  // Smooth scrolling for in-page anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
  });

  // Scroll reveal for sections
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // Active navigation link highlighting on scroll
  const sections = document.querySelectorAll('body[id], section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  function updateActiveNavLink() {
    if (!sections.length || !navLinks.length) return;

    const scrollPosition = window.scrollY + 120;
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    let currentId = 'home';

    if (nearBottom) {
      const lastSection = sections[sections.length - 1];
      if (lastSection && lastSection.id) {
        currentId = lastSection.id;
      }
    } else {
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentId = section.id;
        }
      });
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${currentId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();
});