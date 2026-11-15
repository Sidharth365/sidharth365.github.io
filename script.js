/**
 * Sidharth S Nair - Portfolio Interactive Scripts
 */

// Typewriter Effect
const words = [
  "Full-Stack Web Applications",
  "Multimodal Vision AI Solutions",
  "Django & Python Marketplaces",
  "React & Node.js Ecosystems",
  "MCA Computing Architectures",
  "Responsive Modern Interfaces"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const delayBetweenWords = 1800;

function typeEffect() {
  const typedTextSpan = document.getElementById("typed-text");
  if (!typedTextSpan) return;

  const currentWord = words[wordIndex];

  if (isDeleting) {
    typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? deletingSpeed : typingSpeed;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = delayBetweenWords;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

// Mobile Menu Toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    if (menuIcon) {
      menuIcon.className = isHidden ? 'fas fa-bars text-xl' : 'fas fa-xmark text-xl';
    }
  });

  // Close mobile drawer on link click
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      if (menuIcon) {
        menuIcon.className = 'fas fa-bars text-xl';
      }
    });
  });
}

// Active Nav Link on Scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('header nav a');
  
  let currentSection = '';
  const scrollPosition = window.scrollY + 200;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('text-sky-400', 'bg-slate-800/60');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('text-sky-400', 'bg-slate-800/60');
    }
  });
});

// Resume Modal Handlers
function openResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

// Certificate Lightbox Modal Handlers
function openCertModal(imgSrc, title, issuer, details) {
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('cert-modal-img');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalIssuer = document.getElementById('cert-modal-issuer');
  const modalDetails = document.getElementById('cert-modal-details');
  const modalDownload = document.getElementById('cert-modal-download');

  if (modal && modalImg) {
    modalImg.src = imgSrc;
    if (modalTitle) modalTitle.textContent = title;
    if (modalIssuer) modalIssuer.textContent = issuer;
    if (modalDetails) modalDetails.textContent = details;
    if (modalDownload) modalDownload.href = imgSrc;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeCertModal() {
  const modal = document.getElementById('cert-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

const certModal = document.getElementById('cert-modal');
if (certModal) {
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) closeCertModal();
  });
}

// Close modals when pressing Escape
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeResumeModal();
    closeCertModal();
  }
});

const resumeModal = document.getElementById('resume-modal');
if (resumeModal) {
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });
}

// Toast Notification
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('flex');

  setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3500);
}

// Copy Email to Clipboard
function copyEmailToClipboard() {
  const email = 'sidhusnair1234@gmail.com';
  navigator.clipboard.writeText(email).then(() => {
    showToast(`Copied ${email} to clipboard!`);
    const copyIcon = document.getElementById('copy-icon');
    if (copyIcon) {
      copyIcon.className = 'fas fa-check text-emerald-400';
      setTimeout(() => {
        copyIcon.className = 'fas fa-copy';
      }, 2000);
    }
  }).catch(() => {
    showToast(`Email: ${email}`);
  });
}

// Contact Form Handler
function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  const mailtoLink = `mailto:sidhusnair1234@gmail.com?subject=${encodeURIComponent(subject + ' - via Portfolio from ' + name)}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}`;

  window.location.href = mailtoLink;
  showToast('Opening your email client to send message...');
  document.getElementById('contact-form').reset();
}

// Initialize on Load
document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
});
