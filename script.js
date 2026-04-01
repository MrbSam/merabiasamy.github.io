// ===========================
// NAV SCROLL + BURGER
// ===========================
const navbar   = document.getElementById('navbar');
const burger   = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Fermer le menu mobile au clic sur un lien
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===========================
// TERMINAL ANIMATION HERO
// ===========================
const commands = [
  { cmd: 'ping 192.168.1.1',         output: 'Reply from 192.168.1.1: bytes=32 time=1ms TTL=64' },
  { cmd: 'systemctl status sshd',    output: '● sshd.service - OpenSSH server daemon [active (running)]' },
  { cmd: 'ip a | grep 192.168',      output: 'inet 192.168.10.20/24 brd 192.168.10.255 scope global eth0' },
  { cmd: 'Get-ADUser -Filter *',     output: 'Found 24 users in domain lab.local' },
  { cmd: 'cat /etc/hosts',           output: '127.0.0.1  localhost  srv01.lab.local' },
  { cmd: 'zabbix_agentd --version',  output: 'Zabbix Agent v6.4 (revision 123456)' },
];

let cmdIndex  = 0;
let charIndex = 0;
let typing    = true;
let waiting   = false;

const typedCmd    = document.getElementById('typed-cmd');
const typedOutput = document.getElementById('typed-output');

function typeLoop() {
  const current = commands[cmdIndex];

  if (waiting) return;

  if (typing) {
    if (charIndex < current.cmd.length) {
      typedCmd.textContent += current.cmd[charIndex++];
      setTimeout(typeLoop, 55 + Math.random() * 40);
    } else {
      // Pause après avoir tapé la commande
      waiting = true;
      setTimeout(() => {
        typedOutput.textContent = current.output;
        waiting = false;
        typing = false;
        setTimeout(typeLoop, 2200); // lire le résultat
      }, 350);
    }
  } else {
    // Effacer
    if (typedCmd.textContent.length > 0) {
      typedCmd.textContent = typedCmd.textContent.slice(0, -1);
      setTimeout(typeLoop, 30);
    } else {
      typedOutput.textContent = '';
      cmdIndex = (cmdIndex + 1) % commands.length;
      charIndex = 0;
      typing = true;
      setTimeout(typeLoop, 400);
    }
  }
}

// Démarrer l'animation après un court délai
setTimeout(typeLoop, 1200);

// ===========================
// INTERSECTION OBSERVER — REVEAL
// ===========================
const revealEls = document.querySelectorAll('[data-reveal]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Délai décalé pour les éléments en grille
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, idx * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ===========================
// NAV ACTIVE LINK (scroll spy)
// ===========================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--cyan)';
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => spyObserver.observe(s));

// ===========================
// SMOOTH SCROLL for nav links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
