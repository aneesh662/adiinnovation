const form = document.getElementById('whatsappForm');
const whatsappNumber = '918589900277';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = data.get('name').trim();
  const phone = data.get('phone').trim() || 'Not provided';
  const service = data.get('service');
  const message = data.get('message').trim() || 'No additional message';

  const text = [
    'Hello AdiInnovation, I would like to make an enquiry.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Interested in: ${service}`,
    `Message: ${message}`
  ].join('\n');

  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = isOpen ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();


// Portfolio filters and project detail interaction
const projectFilters = document.querySelectorAll('.project-filter');
const projectCards = document.querySelectorAll('.project-card');
projectFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    projectFilters.forEach(item => item.classList.remove('active'));
    filter.classList.add('active');
    const category = filter.dataset.filter;
    projectCards.forEach(card => {
      card.hidden = category !== 'all' && !card.dataset.category.split(' ').includes(category);
    });
  });
});

// Project cards open a compact detail panel with a clear enquiry action.
document.querySelectorAll('.project-open').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.project-card');
    const projectName = card.dataset.project;
    const detail = card.dataset.detail;
    const message = `Hello AdiInnovation, I would like to know more about the ${projectName} project.`;
    const overlay = document.createElement('div');
    overlay.className = 'project-modal';
    overlay.innerHTML = `
      <div class="project-modal-card" role="dialog" aria-modal="true" aria-label="${projectName}">
        <button class="modal-close" aria-label="Close">×</button>
        <span class="project-type">ADIINNOVATION / PROJECT SHOWCASE</span>
        <h3>${projectName}</h3>
        <p>${detail}</p>
        <a class="modal-enquire" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">Enquire about a similar project ↗</a>
      </div>`;
    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('.modal-close').addEventListener('click', close);
    overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
    document.addEventListener('keydown', function esc(event) {
      if (event.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });
  });
});


// Close the mobile navigation when tapping outside it or pressing Escape.
document.addEventListener('click', (event) => {
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }
});


// Customer logo links currently use href="#" placeholders until destination URLs are supplied.
document.querySelectorAll('.customer-logo[href="#"]').forEach(link => {
  link.addEventListener('click', event => event.preventDefault());
});

// Keep mobile navigation state and accessibility labels synchronised.
function closeMobileNav(){
  if(!nav || !menuButton) return;
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
  menuButton.setAttribute('aria-label','Open navigation');
  menuButton.textContent='☰';
}
document.addEventListener('keydown',event=>{if(event.key==='Escape') closeMobileNav();});
document.addEventListener('click',event=>{
  if(nav && menuButton && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMobileNav();
});
