// Afriscape – site scripts

// Mobile menu
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
   navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
   });
}

// Activities page: highlight the category currently in view
const categoryLinks = document.querySelectorAll('.activity-nav a');

if (categoryLinks.length && 'IntersectionObserver' in window) {
   const linkFor = {};
   categoryLinks.forEach((link) => { linkFor[link.getAttribute('href').slice(1)] = link; });

   const categoryObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
         if (!entry.isIntersecting) return;
         categoryLinks.forEach((link) => link.classList.remove('is-active'));
         const active = linkFor[entry.target.id];
         active.classList.add('is-active');
         // On small screens the category list scrolls sideways
         const nav = active.parentElement;
         if (nav.scrollWidth > nav.clientWidth) {
            nav.scrollTo({ left: active.offsetLeft - 24, behavior: 'smooth' });
         }
      });
   }, { rootMargin: '-25% 0px -65% 0px' });

   document.querySelectorAll('.activity-group').forEach((group) => categoryObserver.observe(group));
}

// Contact form: there is no server behind this site, so the enquiry is
// handed to the visitor's own email app, addressed to Afriscape.
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
   contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const data = new FormData(contactForm);
      const lines = [
         `Name: ${data.get('first_name')} ${data.get('last_name')}`,
         `Email: ${data.get('email')}`,
         `Phone: ${data.get('phone') || '-'}`,
         `Travel dates: ${data.get('dates') || '-'}`,
         `Travellers: ${data.get('travellers') || '-'}`,
         '',
         data.get('message')
      ];

      const subject = encodeURIComponent('Safari enquiry from ' + data.get('first_name') + ' ' + data.get('last_name'));
      const body = encodeURIComponent(lines.join('\n'));
      window.location.href = `mailto:${contactForm.dataset.email}?subject=${subject}&body=${body}`;

      const status = contactForm.querySelector('.form-status');
      if (status) {
         status.textContent = 'Your email app should now open with your enquiry ready to send. If it does not, please email us directly.';
      }
   });
}
