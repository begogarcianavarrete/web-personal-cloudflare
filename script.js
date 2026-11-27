document.addEventListener('DOMContentLoaded', () => {
  // 1. Año actual en el footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menú móvil
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const toggleMenu = (forceClose = false) => {
      const isOpen = forceClose ? false : !mobileMenu.classList.contains('is-open');
      mobileMenu.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    };

    menuToggle.addEventListener('click', () => toggleMenu());
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        toggleMenu(true);
      }
    });
  }

  // 3. Copiar correo electrónico real
  const copyBtn = document.getElementById('copy-email-btn');
  const emailAddress = 'bego.navarrete@gmail.com';

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailAddress);
        const original = copyBtn.textContent;
        copyBtn.textContent = '¡Copiado!';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${emailAddress}`;
      }
    });
  }

  // 4. Enlaces de certificados (listos para recibir las URLs reales)
  document.querySelectorAll('.cert-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#certificado-')) {
        e.preventDefault();
        const original = link.textContent;
        link.textContent = 'Enlace pendiente';
        setTimeout(() => {
          link.textContent = original;
        }, 1800);
      }
    });
  });

  // 5. Formulario de contacto
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      formFeedback.className = 'form-feedback';

      if (!name || !email || !message) {
        formFeedback.textContent = 'Por favor, completa todos los campos antes de enviar.';
        formFeedback.classList.add('is-error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = 'Parece que el correo electrónico no es válido.';
        formFeedback.classList.add('is-error');
        return;
      }

      formFeedback.textContent = `¡Gracias, ${name}! Tu mensaje está listo. También puedes escribirme directamente a bego.navarrete@gmail.com.`;
      formFeedback.classList.add('is-success');
      contactForm.reset();
    });
  }

  // 6. Efectos de aparición en títulos y bloques al hacer scroll
  const animatedEls = document.querySelectorAll('.title-reveal, .reveal');
  if ('IntersectionObserver' in window && animatedEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${Math.min(idx * 45, 180)}ms`;
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    animatedEls.forEach((el) => observer.observe(el));
  } else {
    animatedEls.forEach((el) => el.classList.add('is-visible'));
  }
});
