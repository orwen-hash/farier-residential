
(() => {
  const menuBtn = document.querySelector('.menu-button');
  const nav = document.querySelector('.main-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('.nav-toggle').forEach(btn => {
    btn.addEventListener('click', (event) => {
      if (window.innerWidth <= 1020) {
        event.preventDefault();
        const item = btn.closest('.nav-item');
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      }
    });
  });
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.querySelectorAll('[data-mail-form]').forEach(form => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const type = form.dataset.mailForm || 'Website Enquiry';
      const name = data.get('name') || 'Website visitor';
      const subject = encodeURIComponent(`${type}: ${name}`);
      const lines = [];
      data.forEach((value, key) => {
        if (value) lines.push(`${key.replaceAll('_', ' ')}: ${value}`);
      });
      const body = encodeURIComponent(lines.join('\n'));
      window.location.href = `mailto:info@farierresidentialmanagement.com?subject=${subject}&body=${body}`;
    });
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
