// Theme toggle and reveal-on-scroll interactions
(function(){
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const icon = themeToggle ? themeToggle.querySelector('i') : null;
  const preferred = localStorage.getItem('site-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function applyTheme(t){
    if(t === 'dark'){
      document.documentElement.setAttribute('data-theme','dark');
      if(icon) icon.className = 'fa-solid fa-sun';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if(icon) icon.className = 'fa-regular fa-moon';
    }
  }
  applyTheme(preferred);

  if(themeToggle){
    themeToggle.addEventListener('click', ()=>{
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('site-theme', next);
    });
  }

  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  document.querySelectorAll('section, .service-card, .price-card, .about-card, .contact-card').forEach(el=>el.classList.add('reveal'));

  const reveals = document.querySelectorAll('.reveal, .service-card, .price-card, .about-card, .contact-card');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
      }
    });
  },{threshold:0.12});
  reveals.forEach(r=>obs.observe(r));

  const hero = document.querySelector('.hero');
  if(hero){
    hero.addEventListener('mousemove', (e)=>{
      const w = hero.clientWidth; const h = hero.clientHeight;
      const x = (e.clientX - w/2) / w; const y = (e.clientY - h/2) / h;
      document.querySelectorAll('.carousel-caption').forEach(c=>{
        c.style.transform = `translate3d(${x*10}px, ${y*8}px, 0)`;
      });
    });
  }

  const carouselEl = document.getElementById('serviceCarousel');
  if(carouselEl){
    carouselEl.addEventListener('mouseenter', ()=>{
      const bs = bootstrap.Carousel.getInstance(carouselEl);
      if(bs) bs.pause();
    });
    carouselEl.addEventListener('mouseleave', ()=>{
      const bs = bootstrap.Carousel.getInstance(carouselEl);
      if(bs) bs.cycle();
    });
  }
})();