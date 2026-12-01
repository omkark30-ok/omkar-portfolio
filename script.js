const body = document.body;
const header = document.querySelector('.header');
const themeToggle = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

if (localStorage.getItem('omkar-theme') === 'dark') body.classList.add('dark');
themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('omkar-theme', body.classList.contains('dark') ? 'dark' : 'light');
  themeToggle.textContent = body.classList.contains('dark') ? '◐' : '☼';
});
themeToggle.textContent = body.classList.contains('dark') ? '◐' : '☼';

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 25), { passive: true });

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

document.querySelectorAll('.filter').forEach(filter => filter.addEventListener('click', () => {
  document.querySelector('.filter.active').classList.remove('active');
  filter.classList.add('active');
  const type = filter.dataset.filter;
  document.querySelectorAll('.project').forEach(project => project.style.display = type === 'all' || project.dataset.type === type ? '' : 'none');
}));

document.querySelector('.contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const status = event.currentTarget.querySelector('.form-status');
  const button = event.currentTarget.querySelector('button');
  button.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 400 });
  status.textContent = 'Thanks — your message is ready to send.';
  event.currentTarget.reset();
});
document.querySelectorAll('.candidate-row').forEach((row, index) => {
  const name = row.querySelector('b');
  const avatar = row.querySelector('.candidate-avatar');
  if (name) name.textContent = `Candidate 0${index + 1}`;
  if (avatar) avatar.textContent = `0${index + 1}`;
});
const resumeGrid = document.querySelector('.resume-grid');
if (resumeGrid) {
  resumeGrid.innerHTML = `<div class="resume-column reveal visible"><p class="resume-label">Education flow</p><article class="resume-item"><span>SSC · Secondary School</span><h3>Building the foundation</h3><p>Completed secondary education with a growing interest in computers, problem solving, and technology.</p></article><article class="resume-item"><span>HSC · Higher Secondary</span><h3>Choosing the technology path</h3><p>Strengthened analytical thinking and decided to pursue software development and computer science.</p></article><article class="resume-item"><span>Degree · Computer Science</span><h3>Learning to build software</h3><p>Studied programming, databases, web development, and software engineering through coursework and projects.</p></article></div><div class="resume-column reveal visible"><p class="resume-label">Certifications</p><article class="resume-item"><span>01 / Add certification</span><h3>Your certification name</h3><p>Add your certification provider, course title, or completion year here.</p></article><article class="resume-item"><span>02 / Add certification</span><h3>Your next certification</h3><p>Replace this placeholder with another relevant certification or completed course.</p></article><article class="resume-item"><span>03 / Learning in progress</span><h3>Always developing</h3><p>Continuously learning new tools and strengthening practical software engineering skills.</p></article></div>`;
}
const heroTech = document.querySelector('.hero-footer>span:first-child');
if (heroTech) heroTech.innerHTML = ['HTML','CSS','JS','PYTHON','JAVA'].map(skill => `<span class="hero-tech">${skill}</span>`).join('');
const floatingCode = document.querySelector('.floating-code');
if (floatingCode) floatingCode.innerHTML = `<span># hello, world</span><strong>def omkar():<br />&nbsp;&nbsp;&nbsp;&nbsp;return "developer"</strong><small>Open to work · internships<br />and software opportunities.</small>`;
const updatedAvailability = document.querySelector('.floating-code');
if (updatedAvailability) updatedAvailability.innerHTML = `<span># hello, world</span><strong>def omkar():<br />&nbsp;&nbsp;&nbsp;&nbsp;return "developer"</strong><small>Open to work · internship<br />and software development opportunities.</small>`;
const heroIntro = document.querySelector('.hero-text');
if (heroIntro && heroIntro.textContent.includes('Omkar Mahadev Kamble')) heroIntro.innerHTML = heroIntro.innerHTML.replace('Omkar Mahadev Kamble', '<span class="hero-name-highlight">Omkar Mahadev Kamble</span>');
document.querySelectorAll('.skill').forEach(card => card.addEventListener('pointermove', event => { const rect = card.getBoundingClientRect(); card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`); card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`); }));
const educationColumn = document.querySelector('.resume-grid .resume-column');
if (educationColumn) educationColumn.innerHTML = `<p class="resume-label">Education flow</p><article class="resume-item"><span>SSC · 2020</span><h3>Bhai Madhavraoji Bagal Highschool</h3><p>Completed secondary education and built a strong foundation in learning and problem solving.</p></article><article class="resume-item"><span>HSC · 2022</span><h3>Rajaram College, Kolhapur</h3><p>Completed higher secondary education while developing an interest in technology and software.</p></article><article class="resume-item"><span>2024–2026 · Bachelor of Computer Applications</span><h3>D Y Patil Agriculture and Technical University</h3><p>Pursuing a Bachelor of Computer Applications with a focus on practical software development skills.</p></article>`;
