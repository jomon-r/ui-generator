/**
 * Generated JavaScript for UI components with animations and interactivity
 */

document.addEventListener('DOMContentLoaded', function() {
  console.log('UI Generator - Generated UI loaded successfully');
  
  // Initialize interactive components
  
  // Form validation
  const forms = document.querySelectorAll('.validated-form');
  
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      
      form.classList.add('was-validated');
    }, false);
  });
  
  // Accordion functionality
  const accordionButtons = document.querySelectorAll('.accordion-button');
  
  accordionButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = document.querySelector(button.getAttribute('data-bs-target'));
      
      if (target) {
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        
        // Toggle aria-expanded
        button.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        
        // Toggle collapsed class
        if (isExpanded) {
          button.classList.add('collapsed');
        } else {
          button.classList.remove('collapsed');
        }
        
        // Toggle show class on target
        if (isExpanded) {
          target.classList.remove('show');
        } else {
          target.classList.add('show');
        }
      }
    });
  });
  
  // Tabs functionality
  const tabButtons = document.querySelectorAll('.nav-link');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      
      // Add active class to clicked button
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');
      
      // Hide all tab panes
      const tabPanes = document.querySelectorAll('.tab-pane');
      tabPanes.forEach(pane => {
        pane.classList.remove('show', 'active');
      });
      
      // Show the selected tab pane
      const target = document.querySelector(button.getAttribute('data-bs-target'));
      if (target) {
        target.classList.add('show', 'active');
      }
    });
  });
  
  // Modal functionality
  const modalButtons = document.querySelectorAll('[data-bs-toggle="modal"]');
  const modalCloseButtons = document.querySelectorAll('[data-bs-dismiss="modal"]');
  
  modalButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = document.querySelector(button.getAttribute('data-bs-target'));
      
      if (target) {
        target.classList.add('show');
        target.style.display = 'block';
        document.body.classList.add('modal-open');
      }
    });
  });
  
  modalCloseButtons.forEach(button => {
    button.addEventListener('click', () => {
      const modal = button.closest('.modal');
      
      if (modal) {
        modal.classList.remove('show');
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
      }
    });
  });
  
  // Dropdown functionality
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const dropdown = toggle.nextElementSibling;
      
      if (dropdown) {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        
        // Toggle aria-expanded
        toggle.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        
        // Toggle show class on dropdown menu
        if (isExpanded) {
          dropdown.classList.remove('show');
        } else {
          dropdown.classList.add('show');
        }
      }
    });
  });
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', event => {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
      if (!dropdown.contains(event.target)) {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (toggle && menu) {
          toggle.setAttribute('aria-expanded', 'false');
          menu.classList.remove('show');
        }
      }
    });
  });
  
  // Animation control
  function handleIntersection(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Get animation classes
        const animationClasses = Array.from(entry.target.classList)
          .filter(className => className.startsWith('animate-'));
        
        // If element has animation classes, add them back to trigger animation
        if (animationClasses.length > 0) {
          // Force a reflow
          entry.target.style.animation = 'none';
          entry.target.offsetHeight; // Trigger reflow
          entry.target.style.animation = null;
        }
        
        // Unobserve after animation is triggered
        observer.unobserve(entry.target);
      }
    });
  }
  
  // Set up intersection observer for animations
  const animationObserver = new IntersectionObserver(handleIntersection, {
    root: null,
    threshold: 0.1
  });
  
  // Observe all elements with animation classes
  document.querySelectorAll('[class*="animate-"]').forEach(element => {
    animationObserver.observe(element);
  });
  
  // Example of custom functionality for a specific component
  const loginForm = document.querySelector('form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
      event.preventDefault();
      
      // Get form values
      const formData = new FormData(loginForm);
      const formValues = Object.fromEntries(formData.entries());
      
      console.log('Form submitted with values:', formValues);
      
      // Show success message
      const successMessage = document.createElement('div');
      successMessage.className = 'alert alert-success animate-fadeIn';
      successMessage.textContent = 'Form submitted successfully!';
      
      loginForm.appendChild(successMessage);
      
      // Reset form after 2 seconds
      setTimeout(() => {
        loginForm.reset();
        successMessage.remove();
      }, 2000);
    });
  }
  
  // Example of dynamic content loading
  const loadMoreButtons = document.querySelectorAll('.load-more');
  loadMoreButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Simulate loading delay
      button.textContent = 'Loading...';
      button.disabled = true;
      
      setTimeout(() => {
        // Create new content
        const container = button.closest('section').querySelector('.content-container');
        
        for (let i = 0; i < 3; i++) {
          const newItem = document.createElement('div');
          newItem.className = 'card animate-fadeIn';
          newItem.innerHTML = `
            <div class="card-body">
              <h3 class="card-title">New Item ${Math.floor(Math.random() * 100)}</h3>
              <p class="card-text">This is dynamically generated content.</p>
            </div>
          `;
          
          container.appendChild(newItem);
        }
        
        // Reset button
        button.textContent = 'Load More';
        button.disabled = false;
      }, 1000);
    });
  });
});

// Made with Bob
