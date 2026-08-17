// Jeeva Ponnuchamy Portfolio Interactive JavaScript & Component Loader

document.addEventListener('DOMContentLoaded', () => {
  // 0. Dynamic Modular Component Loader (Header & Footer)
  const headerPlaceholder = document.getElementById('header-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  if (headerPlaceholder) {
    fetch('components/header.html')
      .then(res => res.text())
      .then(html => {
        headerPlaceholder.innerHTML = html;
        initNavbar();
      })
      .catch(err => console.error('Error loading header component:', err));
  } else {
    initNavbar();
  }

  if (footerPlaceholder) {
    fetch('components/footer.html')
      .then(res => res.text())
      .then(html => {
        footerPlaceholder.innerHTML = html;
      })
      .catch(err => console.error('Error loading footer component:', err));
  }

  // 1. Sticky Navbar Blur, Active Page Highlight & Scroll Tracking
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Highlight current page link
    navLinks.forEach(link => {
      const linkHref = link.getAttribute('href');
      if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
        link.classList.add('active');
      }
    });

    if (navbar) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        // ScrollSpy for single-page sections
        if (sections.length > 0) {
          let current = '';
          sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
              current = section.getAttribute('id');
            }
          });

          if (current) {
            navLinks.forEach(link => {
              if (link.getAttribute('href') === `#${current}`) {
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
              }
            });
          }
        }
      });
    }

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksList = document.querySelector('.nav-links');

    if (mobileToggle && navLinksList) {
      mobileToggle.addEventListener('click', () => {
        if (navLinksList.style.display === 'flex') {
          navLinksList.style.display = 'none';
        } else {
          navLinksList.style.display = 'flex';
          navLinksList.style.flexDirection = 'column';
          navLinksList.style.position = 'absolute';
          navLinksList.style.top = '100%';
          navLinksList.style.left = '0';
          navLinksList.style.right = '0';
          navLinksList.style.background = 'rgba(10, 10, 9, 0.95)';
          navLinksList.style.padding = '1.5rem';
          navLinksList.style.borderBottom = '1px solid var(--border)';
        }
      });
    }
  }

  // 2. Subtitle Typewriter / Cycler Effect
  const subtitleEl = document.getElementById('typingSubtitle');
  if (subtitleEl) {
    const roles = ['Author', 'Storyteller', 'Screenwriter', 'Creative Thinker'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        subtitleEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        subtitleEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
      }

      setTimeout(typeEffect, speed);
    }

    typeEffect();
  }

  // 3. Category Filter Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const categoryCards = document.querySelectorAll('.category-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      categoryCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });

  // 4. Scroll-Triggered Stat Counter Animation
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function animateCounters() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      const suffix = stat.getAttribute('data-suffix') || '';
      let count = 0;
      const speed = Math.ceil(target / 40);

      const updateCount = () => {
        count += speed;
        if (count < target) {
          stat.textContent = count + suffix;
          setTimeout(updateCount, 30);
        } else {
          stat.textContent = target + suffix;
        }
      };

      updateCount();
    });
  }

  const statsSection = document.querySelector('.achievements-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !animatedStats) {
        animateCounters();
        animatedStats = true;
      }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  // 5. Modal Windows (Work Details, Video Player & Contact)
  const modals = document.querySelectorAll('.modal-overlay');
  const closeBtns = document.querySelectorAll('.modal-close');

  window.openModal = function(modalId, title, details) {
    const modal = document.getElementById(modalId);
    if (modal) {
      if (modalId === 'videoModal') {
        if (title && document.getElementById('videoTitle')) {
          document.getElementById('videoTitle').textContent = title;
        }
        if (details && document.getElementById('videoIframe')) {
          document.getElementById('videoIframe').src = details;
        }
      } else {
        if (title && document.getElementById('modalTitle')) {
          document.getElementById('modalTitle').textContent = title;
        }
        if (details && document.getElementById('modalDetails')) {
          document.getElementById('modalDetails').innerHTML = details;
        }
      }
      modal.classList.add('active');
    }
  };

  function closeModal(m) {
    m.classList.remove('active');
    const iframe = m.querySelector('iframe');
    if (iframe) {
      iframe.src = '';
    }
  }

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modals.forEach(m => closeModal(m));
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });
});
