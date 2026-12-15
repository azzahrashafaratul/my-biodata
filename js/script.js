// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
const hamburger = document.querySelector('#hamburger-menu');

// Ketika hamburger menu diklik
hamburger.onclick = (e) => {
  navbarNav.classList.toggle('active');
  e.preventDefault(); 
};

// Klik di luar sidebar untuk menghilangkan nav
document.addEventListener('click', function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }
});

// Form kirim pesan cepat lewat email client default
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.querySelector('#senderName').value.trim();
    const message = document.querySelector('#senderMessage').value.trim();
    const recipient = 'sriindahhh2104@gmail.com'; 

    const subject = encodeURIComponent(`Portfolio Note from ${name}`);
    const body = encodeURIComponent(`Hi Sri,\n\n${message}\n\nBest,\n${name}`);

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}