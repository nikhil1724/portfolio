// ========================
// INITIALIZATION
// ========================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollProgress();
  initNavigation();
  initBackToTop();
  initScrollAnimations();
});

// ========================
// DARK/LIGHT MODE TOGGLE
// ========================
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  
  // Check for saved theme preference or default to 'dark'
  const currentTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);
  
  themeToggle.addEventListener('click', () => {
    const theme = htmlElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (theme === 'dark') {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

// ========================
// SCROLL PROGRESS BAR
// ========================
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress');
  
  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

// ========================
// NAVIGATION
// ========================
function initNavigation() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('[id^="home"], [id^="about"], [id^="skills"], [id^="internships"], [id^="projects"], [id^="education"], [id^="contact"]'));
  
  // Add smooth scrolling
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // Update active link on scroll (throttled with requestAnimationFrame for performance)
  let isScrolling = false;
  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        updateActiveNavLink();
        isScrolling = false;
      });
      isScrolling = true;
    }
  });
  updateActiveNavLink();
}

function updateActiveNavLink() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const scrollPosition = window.scrollY + 120;
  
  let currentSection = '#home';
  
  const sections = [
    { id: 'home', element: document.getElementById('home') },
    { id: 'about', element: document.getElementById('about') },
    { id: 'skills', element: document.getElementById('skills') },
    { id: 'internships', element: document.getElementById('internships') },
    { id: 'projects', element: document.getElementById('projects') },
    { id: 'education', element: document.getElementById('education') },
    { id: 'contact', element: document.getElementById('contact') }
  ];
  
  for (const section of sections) {
    if (section.element && section.element.offsetTop <= scrollPosition) {
      currentSection = '#' + section.id;
    }
  }
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentSection) {
      link.classList.add('active');
    }
  });
}

// ========================
// BACK TO TOP BUTTON
// ========================
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ========================
// SCROLL ANIMATIONS
// ========================
function initScrollAnimations() {
  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'slideUp 0.8s ease-out forwards';
        entry.target.style.opacity = '1';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe skill cards and project cards
  document.querySelectorAll('.skill-category, .project-card, .cert-card, .hackathon-card, .timeline-item, .stat-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// ========================
// YEAR IN FOOTER
// ========================
document.getElementById('year').textContent = new Date().getFullYear();

// ========================
// SMOOTH SCROLL BEHAVIOR
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
