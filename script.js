// 1. Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// 2. Show alert when contact form is clicked
const contactBtn = document.querySelector('#contact a.btn');
if (contactBtn) {
  contactBtn.addEventListener('click', function(e) {
    e.preventDefault();
    alert("Email: youremail@gmail.com\nWhatsApp: Add your number here");
  });
}

// 3. Add current year to footer automatically
const yearSpan = document.querySelector('footer p');
if (yearSpan) {
  const year = new Date().getFullYear();
  yearSpan.textContent = yearSpan.textContent.replace('2026', year);
}

// 4. Simple fade-in effect when sections come into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'all 0.6s ease-out';
  observer.observe(section);
});
