// Minimal JS for nav toggle and basic form handling
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');

  if(navToggle){
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
      // simple show/hide for small screens
      if(nav.classList.contains('open')){
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.gap = '0.5rem';
      } else {
        nav.style.display = '';
      }
    });
  }

  // Netlify forms: intercept submit for nicer UX and local validation
  const form = document.getElementById('booking-form');
  const status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Sending…';
      const data = new FormData(form);

      fetch('/', { method: 'POST', body: data })
        .then(() => {
          status.textContent = 'Thanks! Your request has been sent.';
          form.reset();
        })
        .catch((err) => {
          console.error(err);
          status.textContent = 'Sorry — there was a problem. Please try again or contact us by phone.';
        });
    });
  }
});