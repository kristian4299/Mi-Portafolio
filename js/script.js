// Loader
window.addEventListener('load', () => {
  document.getElementById('loader').style.display = 'none';

  // Animar barras de skills al cargar
  const skillBars = document.querySelectorAll('.skill-bar');
  skillBars.forEach(bar => {
    const percent = bar.getAttribute('data-percent');
    const fill = bar.querySelector('.bar-fill');
    fill.style.width = percent;
  });
});

// Inicializar AOS
AOS.init({
  duration: 600,
  once: true,
  easing: 'ease-in-out',
});

// Tilt para tarjeta ID
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
  max: 25,
  speed: 400,
  glare: true,
  "max-glare": 0.4,
});

// Efecto parallax en imágenes flotantes
const images = document.querySelectorAll('.floating-image.parallax');
new simpleParallax(images, {
  scale: 3.2,
  delay: 0.6,
  transition: 'cubic-bezier(0,0,0,1)',
});

// Efecto escritura para texto HERO
const heroText = document.getElementById('hero-text');

const typewriter = new Typewriter(heroText, {
  loop: true,
  delay: 50,
  deleteSpeed: 30,
});

typewriter
  .typeString('HOLA BIENVENIDO A MI PORTAFOLIO')
  .pauseFor(2000)
  .deleteAll()
  .typeString('Analista y Diseñador de Software')
  .pauseFor(2000)
  .deleteAll()
  .typeString('Apasionado por la tecnología 💻')
  .pauseFor(2000)
  .start();

function loadParticles() {
  let configFile = 'particles.json';
  if(window.innerWidth < 768) {

    configFile = 'particles.json';
  }
  particlesJS.load('particles-js', configFile, function() {
    console.log('particles.js cargado con configuración:', configFile);
  });
}

window.addEventListener('load', loadParticles);


window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if(window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});
