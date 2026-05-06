
// ── Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// ── Active nav highlight
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navAs.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current
            ? 'var(--accent)' : '';
    });
}, { passive: true });

// ── Contact form (mailto fallback)
function handleFormSubmit(btn) {
    const inputs = btn.closest('.contact-form').querySelectorAll('input, textarea');
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const subject = inputs[2].value.trim();
    const message = inputs[3].value.trim();
    if (!name || !email || !message) {
        btn.textContent = 'Please fill all fields.';
        setTimeout(() => btn.textContent = 'Send Message →', 2000);
        return;
    }
    const mailto = `mailto:your.email@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}`;
    window.location.href = mailto;
    btn.textContent = 'Opening mail client...';
    setTimeout(() => btn.textContent = 'Send Message →', 3000);
}
