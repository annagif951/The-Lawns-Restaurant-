// ===== HAMBURGER MENU TOGGLE - FIXED =====
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });

    // Close menu when clicking outside (on mobile)
    document.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        const isClickInside = navMenu.contains(e.target) || hamburger.contains(e.target);
        if (!isClickInside && navMenu.classList.contains('active')) {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
        }
      }
    });

    // Close menu on window resize (if going from mobile to desktop)
    window.addEventListener('resize', function() {
      if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = document.querySelector('.header').offsetHeight + 20;
        const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ===== GALLERY CLICK =====
  document.querySelectorAll('.gallery-item').forEach(function(item) {
    item.addEventListener('click', function() {
      const label = this.getAttribute('data-label') || 'Photo';
      showToast('📸 ' + label + ' — opening gallery...');
    });
  });

  // ===== BOOKING FORM =====
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showToast('✨ Booking request received! We\'ll contact you shortly.');
      this.reset();
    });
  }

  // ===== BOOKING BUTTONS =====
  document.querySelectorAll('.btn-book').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.getElementById('booking');
      if (target) {
        const headerOffset = document.querySelector('.header').offsetHeight + 20;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
      setTimeout(function() {
        const wrap = document.querySelector('.booking-wrap');
        if (wrap) {
          wrap.style.boxShadow = '0 0 0 4px #d4a373, 0 12px 40px rgba(0,0,0,0.1)';
          setTimeout(function() {
            wrap.style.boxShadow = '';
          }, 1500);
        }
      }, 500);
    });
  });

  // ===== TOAST SYSTEM =====
  function showToast(msg) {
    const existing = document.querySelector('.toast-msg');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = msg;
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      background: '#1a3b32',
      color: '#f5ede4',
      padding: '14px 30px',
      borderRadius: '60px',
      fontFamily: "'Inter', sans-serif",
      fontWeight: '500',
      boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
      zIndex: '9999',
      opacity: '0',
      transition: 'all 0.4s ease',
      border: '1px solid #d4a373',
      maxWidth: '90%',
      textAlign: 'center',
      pointerEvents: 'none',
      fontSize: '0.95rem'
    });
    document.body.appendChild(toast);

    requestAnimationFrame(function() {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(function() {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(function() {
        if (toast.parentNode) toast.remove();
      }, 400);
    }, 3000);
  }

  // ===== DYNAMIC YEAR =====
  document.getElementById('year').textContent = new Date().getFullYear();

  console.log('The Lawns website loaded.');
});