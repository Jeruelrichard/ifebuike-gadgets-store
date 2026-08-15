/**
 * IFEBUIKE GADGETS STORE - APP LOGIC & INTERACTIONS
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Hamburger Menu
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // 2. Category Filter Tabs
  const tabButtons = document.querySelectorAll('.category-tabs .tab-btn');
  const productCards = document.querySelectorAll('.products-grid .product-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-category');

      productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 3. Direct WhatsApp Form Builder
  const whatsappDirectBtn = document.getElementById('whatsappDirectBtn');
  const userNameInput = document.getElementById('userName');
  const userPhoneInput = document.getElementById('userPhone');
  const deviceCategoryInput = document.getElementById('deviceCategory');
  const deliveryPrefInput = document.getElementById('deliveryPref');
  const messageDetailsInput = document.getElementById('messageDetails');

  if (whatsappDirectBtn) {
    whatsappDirectBtn.addEventListener('click', () => {
      const name = userNameInput.value.trim() || 'Valued Customer';
      const phone = userPhoneInput.value.trim() || 'N/A';
      const category = deviceCategoryInput.value || 'Gadget / Repair Inquiry';
      const delivery = deliveryPrefInput.value || 'Store Pickup / Delivery';
      const details = messageDetailsInput.value.trim() || 'None provided';

      const whatsappText = `Hello Ifebuike Gadgets!%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Interested In:* ${encodeURIComponent(category)}%0A*Delivery / Pickup:* ${encodeURIComponent(delivery)}%0A*Specs / Details:* ${encodeURIComponent(details)}%0A%0APlease get back to me with pricing and delivery details!`;

      const whatsappUrl = `https://wa.me/2349075587978?text=${whatsappText}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // 4. Form Submit Handler (Netlify Form Handler)
  const quoteForm = document.getElementById('quoteForm');
  const quoteSuccessAlert = document.getElementById('quoteSuccessAlert');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      if (window.location.hostname.includes('netlify.app') || window.location.hostname !== 'localhost') {
        e.preventDefault();
        const formData = new FormData(quoteForm);
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString()
        })
        .then(() => {
          quoteForm.reset();
          if (quoteSuccessAlert) quoteSuccessAlert.style.display = 'flex';
        })
        .catch(() => {
          quoteForm.reset();
          if (quoteSuccessAlert) quoteSuccessAlert.style.display = 'flex';
        });
      } else {
        e.preventDefault();
        quoteForm.reset();
        if (quoteSuccessAlert) {
          quoteSuccessAlert.style.display = 'flex';
          quoteSuccessAlert.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  // 5. Sticky Navbar Shadow Effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.style.boxShadow = '0 4px 20px rgba(15, 23, 42, 0.08)';
    } else {
      navbar.style.boxShadow = '0 2px 10px rgba(15, 23, 42, 0.04)';
    }
  });
});
