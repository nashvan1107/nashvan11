document.addEventListener('DOMContentLoaded', function () {
  // Theme Toggle
  const themeBtn = document.getElementById('themeBtn');
  const body = document.body;

  const savedTheme =
    localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  if (savedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    body.removeAttribute('data-theme');
    themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
  }

  themeBtn.addEventListener('click', function () {
    if (body.hasAttribute('data-theme')) {
      body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    });
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth',
        });
      }
    });
  });

  // Animate skill bars on scroll
  const skillBars = document.querySelectorAll('.skill-progress');

  function animateSkillBars() {
    skillBars.forEach((bar) => {
      const width = bar.getAttribute('data-width');
      if (isElementInViewport(bar)) {
        bar.style.width = width + '%';
      }
    });
  }

  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <=
        (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  window.addEventListener('scroll', animateSkillBars);
  animateSkillBars(); // On page load

  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioGrid = document.querySelector('.portfolio-grid');

  const portfolioItems = [
   
  ];

  function renderPortfolioItems(filter = 'all') {
    portfolioGrid.innerHTML = '';

    const filteredItems =
      filter === 'all'
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === filter);

    filteredItems.forEach((item) => {
      const portfolioItem = document.createElement('div');
      portfolioItem.className = 'portfolio-item';
      portfolioItem.setAttribute('data-category', item.category);

      portfolioItem.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="portfolio-img">
        <div class="portfolio-overlay">
          <h3>${item.title}</h3>
        </div>
      `;

      portfolioGrid.appendChild(portfolioItem);
    });
  }

  renderPortfolioItems();

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      filterBtns.forEach((btn) => btn.classList.remove('active'));
      this.classList.add('active');

      const filterValue = this.getAttribute('data-filter');
      renderPortfolioItems(filterValue);
    });
  });

  // VIP Modal
  const vipBtn = document.getElementById('vipAccess');
  const vipModal = document.getElementById('vipModal');
  const closeModal = document.querySelector('.close-modal');

  if (vipBtn) {
    vipBtn.addEventListener('click', function (e) {
      e.preventDefault();
      vipModal.style.display = 'flex';
    });
  }

  if (closeModal) {
    closeModal.addEventListener('click', function () {
      vipModal.style.display = 'none';
    });
  }

  window.addEventListener('click', function (e) {
    if (e.target === vipModal) {
      vipModal.style.display = 'none';
    }
  });

  // VIP Form Submission (Fixed)
  const vipForm = document.getElementById('vipForm');

  if (vipForm) {
    vipForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const formData = new FormData(vipForm);
      const name = formData.get('name');
      const email = formData.get('email');

      if (!name || !email) {
        alert('Please fill in all fields.');
        return;
      }

      alert(`Thank you, ${name}! Your VIP request has been submitted.`);
      vipModal.style.display = 'none';
      vipForm.reset();
    });
  }

  // ✅ WhatsApp Message Sender (Contact Form)
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Collect form data
      const name = contactForm.querySelector('input[name="name"]').value.trim();
      const email = contactForm.querySelector('input[name="email"]').value.trim();
      const subject = contactForm.querySelector('select[name="subject"]').value.trim();
      const message = contactForm.querySelector('textarea[name="message"]').value.trim();

      // Your WhatsApp number (no + or spaces)
      const phoneNumber = "918606002154"; // <-- your WhatsApp number

      // Build the message
      const whatsappMessage = `*New Message From Website*\n\n👤 Name: ${name}\n📧 Email: ${email}\n📘 Subject: ${subject}\n💬 Message:\n${message}`;

      // Create WhatsApp URL
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

      // Open WhatsApp
      window.open(whatsappURL, '_blank');

      // Optional: show alert
      alert("Redirecting to WhatsApp...");
    });
  }
});