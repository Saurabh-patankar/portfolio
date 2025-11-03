// Initialize Typed.js text animation
const typed = new Typed("#typed-text", {
    strings: ["Web Developer", "AI Enthusiast", "Tech Innovator"],
    typeSpeed: 80,
    backSpeed: 50,
    loop: true,
  });
  
  // Smooth scroll
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
  
  // Initialize AOS animations
  AOS.init({
    duration: 800,
    once: true,
  });

  // Contact Form Validation and Submission
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Remove error styling
  function removeError(field) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
      formGroup.classList.remove('error');
      const errorSpan = formGroup.querySelector('.error-message');
      if (errorSpan) {
        errorSpan.textContent = '';
      }
    }
  }

  // Show error styling
  function showError(field, message) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
      formGroup.classList.add('error');
      const errorSpan = formGroup.querySelector('.error-message');
      if (errorSpan) {
        errorSpan.textContent = message;
      }
    }
  }

  // Real-time validation
  if (contactForm) {
    const formFields = contactForm.querySelectorAll('input, textarea');
    formFields.forEach(field => {
      field.addEventListener('blur', () => {
        validateField(field);
      });

      field.addEventListener('input', () => {
        if (field.closest('.form-group').classList.contains('error')) {
          validateField(field);
        }
      });
    });
  }

  // Validate individual field
  function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    switch (field.name) {
      case 'name':
        if (!value) {
          isValid = false;
          errorMessage = 'Name is required';
        } else if (value.length < 2) {
          isValid = false;
          errorMessage = 'Name must be at least 2 characters';
        }
        break;
      case 'email':
        if (!value) {
          isValid = false;
          errorMessage = 'Email is required';
        } else if (!emailRegex.test(value)) {
          isValid = false;
          errorMessage = 'Please enter a valid email address';
        }
        break;
      case 'subject':
        if (!value) {
          isValid = false;
          errorMessage = 'Subject is required';
        } else if (value.length < 3) {
          isValid = false;
          errorMessage = 'Subject must be at least 3 characters';
        }
        break;
      case 'message':
        if (!value) {
          isValid = false;
          errorMessage = 'Message is required';
        } else if (value.length < 10) {
          isValid = false;
          errorMessage = 'Message must be at least 10 characters';
        }
        break;
    }

    if (isValid) {
      removeError(field);
    } else {
      showError(field, errorMessage);
    }

    return isValid;
  }

  // Validate entire form
  function validateForm() {
    if (!contactForm) return false;
    let isValid = true;
    const formFields = contactForm.querySelectorAll('input, textarea');
    formFields.forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });
    return isValid;
  }

  // Handle form submission
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Clear previous messages
      formMessage.className = 'form-message';
      formMessage.textContent = '';
      formMessage.style.display = 'none';

      // Validate form
      if (!validateForm()) {
        formMessage.className = 'form-message error';
        formMessage.textContent = 'Please fix the errors above before submitting.';
        formMessage.style.display = 'block';
        return;
      }

      // Get form data
      const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
      };

      // Show loading state
      const submitBtn = contactForm.querySelector('.submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoader = submitBtn.querySelector('.btn-loader');
      
      submitBtn.disabled = true;
      btnText.style.display = 'none';
      btnLoader.style.display = 'inline';

      try {
        // Simulate form submission (replace with actual API endpoint)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Here you would normally send the data to a server
        // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
        
        // For now, we'll just log it and show success message
        console.log('Form submitted:', formData);

        // Show success message
        formMessage.className = 'form-message success';
        formMessage.textContent = 'Thank you! Your message has been sent successfully. I\'ll get back to you soon.';
        formMessage.style.display = 'block';

        // Reset form
        contactForm.reset();
        
        // Remove any error classes
        document.querySelectorAll('.form-group').forEach(group => {
          group.classList.remove('error');
          const errorSpan = group.querySelector('.error-message');
          if (errorSpan) errorSpan.textContent = '';
        });

      } catch (error) {
        // Show error message
        formMessage.className = 'form-message error';
        formMessage.textContent = 'Oops! Something went wrong. Please try again later or email me directly.';
        formMessage.style.display = 'block';
        console.error('Form submission error:', error);
      } finally {
        // Reset button state
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
      }
    });
  }

  // Optional: Add email client functionality using mailto as fallback
  function sendEmailViaMailto(formData) {
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:saurabhpatankar5@gmail.com?subject=${subject}&body=${body}`;
  }

  // Dark/Light Mode Toggle
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const body = document.body;

  // Check for saved theme preference or default to light mode
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
    if (themeIcon) themeIcon.textContent = '☀️';
  } else {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
    if (themeIcon) themeIcon.textContent = '🌙';
  }

  // Theme toggle functionality
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDarkMode = body.classList.contains('dark-mode');
      
      if (isDarkMode) {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        if (themeIcon) themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
      } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        if (themeIcon) themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // Scroll to Top Button
  const scrollToTopBtn = document.getElementById('scrollToTop');

  // Show/hide scroll to top button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollToTopBtn?.classList.add('show');
    } else {
      scrollToTopBtn?.classList.remove('show');
    }
  });

  // Scroll to top functionality
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }