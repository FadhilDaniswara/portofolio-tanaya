try {
      const windows = document.querySelectorAll('.window');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      windows.forEach(w => observer.observe(w));
    } catch (e) {
      // fallback
      document.querySelectorAll('.window').forEach(w => w.classList.add('is-visible'));
    }

    // Active section highlight di navbar
    try {
      const navLinks = document.querySelectorAll('.navbar a');
      const sections = Array.from(document.querySelectorAll('.window[id]'));

      function updateActiveNav() {
        const viewportCenter = window.innerHeight / 2;
        let currentId = sections[0] ? sections[0].id : null;
        let closestDist = Infinity;

        sections.forEach(sec => {
          const rect = sec.getBoundingClientRect();
          const sectionCenter = rect.top + rect.height / 2;
          const dist = Math.abs(sectionCenter - viewportCenter);
          if (dist < closestDist) {
            closestDist = dist;
            currentId = sec.id;
          }
        });

        navLinks.forEach(l => {
          l.classList.toggle('active', l.dataset.nav === currentId);
        });
      }

      // Klik navbar
      navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('data-nav');
          const target = document.getElementById(targetId);
          if (!target) return;
          const targetRect = target.getBoundingClientRect();
          const targetCenter = targetRect.top + window.scrollY + targetRect.height / 2;
          const scrollTo = targetCenter - window.innerHeight / 2;
          window.scrollTo({ top: scrollTo, behavior: 'smooth' });
        });
      });

      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(() => { updateActiveNav(); ticking = false; });
          ticking = true;
        }
      }, { passive: true });

      updateActiveNav(); // set awal saat page load
    } catch (e) {
    }

    // Typing effect
    try {
      const el = document.getElementById('typingTarget');
      const fullText = el.dataset.full;
      let i = 0;
      el.textContent = '';
      const cursor = document.createElement('span');
      cursor.className = 'type-cursor';
      function typeStep(){
        if (i <= fullText.length){
          el.textContent = fullText.slice(0, i);
          el.appendChild(cursor);
          i++;
          setTimeout(typeStep, 18);
        } else {
          cursor.remove();
        }
      }
      typeStep();
    } catch (e) {
      // kalau gagal, tampilkan teks lengkap langsung
      const el = document.getElementById('typingTarget');
      if (el) el.textContent = el.dataset.full;
    }

    // Tilt effect ringan
    try {
      document.querySelectorAll('#experience .proj-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(500px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    } catch (e) { /* tilt optional*/ }

    // Minimize window
    try {
      document.querySelectorAll('.titlebar').forEach(bar => {
        bar.addEventListener('click', () => {
          const win = bar.closest('.window');
          if (win) win.classList.toggle('minimized');
        });
      });
    } catch (e) { /* minimize optional */ }
