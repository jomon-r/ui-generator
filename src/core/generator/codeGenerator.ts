import { Token } from '../../types';
import { 
  AnimationType, 
  StyleTheme, 
  AnimationTiming,
  generateAnimationCSS, 
  generateThemeCSS,
  applyAnimationAndStyle
} from './animationStyles';
import { extractFormFields } from './extractFormFields';

interface GeneratedCode {
  html: string;
  css: string;
  js: string;
}

interface CodeGeneratorOptions {
  styleTheme?: StyleTheme;
  includeAnimations?: boolean;
  responsiveDesign?: boolean;
  darkMode?: boolean;
  customFonts?: string[];
}

const DEFAULT_OPTIONS: CodeGeneratorOptions = {
  styleTheme: StyleTheme.MODERN,
  includeAnimations: true,
  responsiveDesign: true,
  darkMode: false,
  customFonts: ['Roboto', 'Open Sans']
};

export function generateCode(tokens: Token[], options: CodeGeneratorOptions = {}): GeneratedCode {
  // Merge options with defaults
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options };
  
  // Generate HTML
  const html = generateHTML(tokens, mergedOptions);
  
  // Generate CSS
  const css = generateCSS(tokens, mergedOptions);
  
  // Generate JavaScript
  const js = generateJS(tokens, mergedOptions);
  
  return {
    html,
    css,
    js
  };
}

function generateHTML(tokens: Token[], options: CodeGeneratorOptions): string {
  let html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Generated UI</title>\n  <link rel="stylesheet" href="styles.css">\n';
  
  // Add Google Fonts if specified
  if (options.customFonts && options.customFonts.length > 0) {
    const fontFamilies = options.customFonts.join('|').replace(/\s+/g, '+');
    html += `  <link href="https://fonts.googleapis.com/css2?family=${fontFamilies}&display=swap" rel="stylesheet">\n`;
  }
  
  html += '</head>\n<body>\n';
  
  // Process tokens to generate HTML
  const containerTokens = tokens.filter(token => token.type === 'container');
  const nonContainerTokens = tokens.filter(token => token.type !== 'container');
  
  // If there's no container, wrap everything in a default container
  if (containerTokens.length === 0) {
    html += '  <div class="container">\n';
    
    // Process all tokens
    nonContainerTokens.forEach(token => {
      html += generateHTMLForToken(token, options, 4);
    });
    
    html += '  </div>\n';
  } else {
    // Process containers and their children
    containerTokens.forEach(containerToken => {
      html += '  <div class="container">\n';
      
      // Find tokens that should be inside this container
      const childTokens = nonContainerTokens.filter(token => {
        // Get the next container after the current one
        const nextContainer = containerTokens.find(t => t.position > containerToken.position);
        // If there's a next container, include tokens between current and next container
        // Otherwise, include all tokens after the current container
        return token.position > containerToken.position && 
               (!nextContainer || token.position < nextContainer.position);
      });
      
      // Process child tokens
      childTokens.forEach(token => {
        html += generateHTMLForToken(token, options, 4);
      });
      
      html += '  </div>\n';
    });
  }
  
  html += '  <script src="script.js"></script>\n';
  html += '</body>\n</html>';
  
  return html;
}

// Helper function to get validation attributes for form fields
function getValidationAttributesForField(field: { id: string; label: string; type: string }): string {
  let attrs = 'required';
  
  switch (field.type) {
    case 'email':
      attrs += ' pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$"';
      break;
    case 'password':
      attrs += ' minlength="8"';
      break;
    case 'number':
      attrs += ' min="0"';
      break;
  }
  
  return attrs;
}

function generateHTMLForToken(token: Token, options: CodeGeneratorOptions, indentLevel: number = 0): string {
  const indent = ' '.repeat(indentLevel);
  let html = '';
  
  switch (token.type) {
    case 'header':
      const headerMatch = token.value.match(/header that says (.*)/i);
      const headerText = headerMatch ? headerMatch[1] : 'Header';
      html = `${indent}<header class="header">\n${indent}  <h1>${headerText}</h1>\n${indent}</header>\n`;
      break;
      
    case 'text':
      const textMatch = token.value.match(/text that says (.*)/i) || 
                       token.value.match(/paragraph with (.*)/i) ||
                       token.value.match(/content for (.*)/i);
      const textContent = textMatch ? textMatch[1] : token.value;
      html = `${indent}<p class="text">${textContent}</p>\n`;
      break;
      
    case 'button':
      const buttonMatch = token.value.match(/button that says (.*)/i) ||
                         token.value.match(/submit button that says (.*)/i);
      const buttonText = buttonMatch ? buttonMatch[1] : 'Button';
      const buttonType = token.value.includes('submit') ? 'submit' : 'button';
      const buttonClass = token.value.includes('primary') ? 'btn btn-primary' : 
                         token.value.includes('secondary') ? 'btn btn-secondary' : 'btn';
      html = `${indent}<button type="${buttonType}" class="${buttonClass}">${buttonText}</button>\n`;
      break;
      
    case 'form':
      const formFields = extractFormFields(token.value);
      html = `${indent}<form class="form">\n`;
      
      formFields.forEach(field => {
        html += `${indent}  <div class="form-group">\n`;
        html += `${indent}    <label for="${field.id}" class="form-label">${field.label}</label>\n`;
        
        if (field.type === 'textarea') {
          html += `${indent}    <textarea id="${field.id}" name="${field.id}" class="form-control" rows="4"></textarea>\n`;
        } else {
          html += `${indent}    <input type="${field.type}" id="${field.id}" name="${field.id}" class="form-control">\n`;
        }
        
        html += `${indent}  </div>\n`;
      });
      
      html += `${indent}  <button type="submit" class="btn btn-primary">Submit</button>\n`;
      html += `${indent}</form>\n`;
      break;
      
    case 'validatedForm':
      const validatedFormFields = extractFormFields(token.value);
      html = `${indent}<form class="form validated-form" id="validatedForm">\n`;
      
      validatedFormFields.forEach(field => {
        html += `${indent}  <div class="form-group">\n`;
        html += `${indent}    <label for="${field.id}" class="form-label">${field.label}</label>\n`;
        
        if (field.type === 'textarea') {
          html += `${indent}    <textarea id="${field.id}" name="${field.id}" class="form-control" rows="4" required></textarea>\n`;
        } else {
          const validationAttrs = getValidationAttributesForField(field);
          html += `${indent}    <input type="${field.type}" id="${field.id}" name="${field.id}" class="form-control" ${validationAttrs}>\n`;
        }
        
        html += `${indent}    <div class="invalid-feedback">Please provide a valid ${field.label.toLowerCase()}.</div>\n`;
        html += `${indent}  </div>\n`;
      });
      
      html += `${indent}  <button type="submit" class="btn btn-primary">Submit</button>\n`;
      html += `${indent}</form>\n`;
      break;
      
    case 'image':
      const imageMatch = token.value.match(/image of (.*)/i) ||
                        token.value.match(/picture of (.*)/i) ||
                        token.value.match(/photo of (.*)/i);
      const imageAlt = imageMatch ? imageMatch[1] : 'Image';
      const imageUrl = `https://source.unsplash.com/random/800x600/?${imageAlt.replace(/\s+/g, ',')}`;
      html = `${indent}<div class="image-container">\n${indent}  <img src="${imageUrl}" alt="${imageAlt}" class="img-fluid">\n${indent}</div>\n`;
      break;
      
    case 'navigation':
      html = `${indent}<nav class="navigation">\n`;
      html += `${indent}  <ul>\n`;
      html += `${indent}    <li><a href="#">Home</a></li>\n`;
      html += `${indent}    <li><a href="#">About</a></li>\n`;
      html += `${indent}    <li><a href="#">Services</a></li>\n`;
      html += `${indent}    <li><a href="#">Contact</a></li>\n`;
      html += `${indent}  </ul>\n`;
      html += `${indent}</nav>\n`;
      break;
      
    case 'card':
      const cardMatch = token.value.match(/card with (.*)/i);
      const cardContent = cardMatch ? cardMatch[1] : 'Card content';
      html = `${indent}<div class="card">\n`;
      
      if (token.value.includes('image')) {
        const cardImageUrl = 'https://source.unsplash.com/random/800x400/?nature';
        html += `${indent}  <img src="${cardImageUrl}" alt="Card image" class="card-img">\n`;
      }
      
      html += `${indent}  <div class="card-body">\n`;
      
      if (token.value.includes('title') || token.value.includes('header')) {
        html += `${indent}    <h3 class="card-title">Card Title</h3>\n`;
      }
      
      html += `${indent}    <p class="card-text">${cardContent}</p>\n`;
      
      if (token.value.includes('button')) {
        html += `${indent}    <button class="btn btn-primary">Learn More</button>\n`;
      }
      
      html += `${indent}  </div>\n`;
      html += `${indent}</div>\n`;
      break;
      
    case 'footer':
      html = `${indent}<footer class="footer">\n`;
      html += `${indent}  <p>&copy; ${new Date().getFullYear()} Your Company. All rights reserved.</p>\n`;
      html += `${indent}</footer>\n`;
      break;
      
    case 'list':
      const listMatch = token.value.match(/list of (.*)/i) ||
                       token.value.match(/list with (.*)/i);
      const listItems = listMatch ? listMatch[1].split(/,\s*and\s*|\s*and\s*|,\s*/) : ['Item 1', 'Item 2', 'Item 3'];
      
      html = `${indent}<ul class="list">\n`;
      listItems.forEach(item => {
        html += `${indent}  <li>${item}</li>\n`;
      });
      html += `${indent}</ul>\n`;
      break;
      
    case 'table':
      html = `${indent}<div class="table-responsive">\n`;
      html += `${indent}  <table class="table">\n`;
      html += `${indent}    <thead>\n`;
      html += `${indent}      <tr>\n`;
      html += `${indent}        <th>Header 1</th>\n`;
      html += `${indent}        <th>Header 2</th>\n`;
      html += `${indent}        <th>Header 3</th>\n`;
      html += `${indent}      </tr>\n`;
      html += `${indent}    </thead>\n`;
      html += `${indent}    <tbody>\n`;
      html += `${indent}      <tr>\n`;
      html += `${indent}        <td>Data 1</td>\n`;
      html += `${indent}        <td>Data 2</td>\n`;
      html += `${indent}        <td>Data 3</td>\n`;
      html += `${indent}      </tr>\n`;
      html += `${indent}      <tr>\n`;
      html += `${indent}        <td>Data 4</td>\n`;
      html += `${indent}        <td>Data 5</td>\n`;
      html += `${indent}        <td>Data 6</td>\n`;
      html += `${indent}      </tr>\n`;
      html += `${indent}    </tbody>\n`;
      html += `${indent}  </table>\n`;
      html += `${indent}</div>\n`;
      break;
      
    case 'accordion':
      html = `${indent}<div class="accordion" id="accordion">\n`;
      
      // Extract questions from the token value or use defaults
      const accordionMatch = token.value.match(/accordion with question "(.*?)" and (.*)/i);
      const accordionItems = accordionMatch ? 
        [{ question: accordionMatch[1], answer: accordionMatch[2] }] : 
        [
          { question: 'Question 1', answer: 'Answer to question 1' },
          { question: 'Question 2', answer: 'Answer to question 2' },
          { question: 'Question 3', answer: 'Answer to question 3' }
        ];
      
      accordionItems.forEach((item, index) => {
        html += `${indent}  <div class="accordion-item">\n`;
        html += `${indent}    <h2 class="accordion-header" id="heading${index}">\n`;
        html += `${indent}      <button class="accordion-button ${index > 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${index}" aria-expanded="${index === 0 ? 'true' : 'false'}" aria-controls="collapse${index}">\n`;
        html += `${indent}        ${item.question}\n`;
        html += `${indent}      </button>\n`;
        html += `${indent}    </h2>\n`;
        html += `${indent}    <div id="collapse${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" aria-labelledby="heading${index}" data-bs-parent="#accordion">\n`;
        html += `${indent}      <div class="accordion-body">\n`;
        html += `${indent}        ${item.answer}\n`;
        html += `${indent}      </div>\n`;
        html += `${indent}    </div>\n`;
        html += `${indent}  </div>\n`;
      });
      
      html += `${indent}</div>\n`;
      break;
      
    case 'tabs':
      html = `${indent}<div class="tabs-container">\n`;
      html += `${indent}  <ul class="nav nav-tabs" id="myTab" role="tablist">\n`;
      html += `${indent}    <li class="nav-item" role="presentation">\n`;
      html += `${indent}      <button class="nav-link active" id="tab1-tab" data-bs-toggle="tab" data-bs-target="#tab1" type="button" role="tab" aria-controls="tab1" aria-selected="true">Tab 1</button>\n`;
      html += `${indent}    </li>\n`;
      html += `${indent}    <li class="nav-item" role="presentation">\n`;
      html += `${indent}      <button class="nav-link" id="tab2-tab" data-bs-toggle="tab" data-bs-target="#tab2" type="button" role="tab" aria-controls="tab2" aria-selected="false">Tab 2</button>\n`;
      html += `${indent}    </li>\n`;
      html += `${indent}    <li class="nav-item" role="presentation">\n`;
      html += `${indent}      <button class="nav-link" id="tab3-tab" data-bs-toggle="tab" data-bs-target="#tab3" type="button" role="tab" aria-controls="tab3" aria-selected="false">Tab 3</button>\n`;
      html += `${indent}    </li>\n`;
      html += `${indent}  </ul>\n`;
      html += `${indent}  <div class="tab-content" id="myTabContent">\n`;
      html += `${indent}    <div class="tab-pane fade show active" id="tab1" role="tabpanel" aria-labelledby="tab1-tab">Content for Tab 1</div>\n`;
      html += `${indent}    <div class="tab-pane fade" id="tab2" role="tabpanel" aria-labelledby="tab2-tab">Content for Tab 2</div>\n`;
      html += `${indent}    <div class="tab-pane fade" id="tab3" role="tabpanel" aria-labelledby="tab3-tab">Content for Tab 3</div>\n`;
      html += `${indent}  </div>\n`;
      html += `${indent}</div>\n`;
      break;
      
    case 'modal':
      html = `${indent}<div>\n`;
      html += `${indent}  <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">Open Modal</button>\n`;
      html += `${indent}  <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">\n`;
      html += `${indent}    <div class="modal-dialog">\n`;
      html += `${indent}      <div class="modal-content">\n`;
      html += `${indent}        <div class="modal-header">\n`;
      html += `${indent}          <h5 class="modal-title" id="exampleModalLabel">Modal Title</h5>\n`;
      html += `${indent}          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>\n`;
      html += `${indent}        </div>\n`;
      html += `${indent}        <div class="modal-body">\n`;
      html += `${indent}          Modal content goes here...\n`;
      html += `${indent}        </div>\n`;
      html += `${indent}        <div class="modal-footer">\n`;
      html += `${indent}          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>\n`;
      html += `${indent}          <button type="button" class="btn btn-primary">Save changes</button>\n`;
      html += `${indent}        </div>\n`;
      html += `${indent}      </div>\n`;
      html += `${indent}    </div>\n`;
      html += `${indent}  </div>\n`;
      html += `${indent}</div>\n`;
      break;
      
    case 'dropdown':
      html = `${indent}<div class="dropdown">\n`;
      html += `${indent}  <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">\n`;
      html += `${indent}    Dropdown\n`;
      html += `${indent}  </button>\n`;
      html += `${indent}  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton">\n`;
      html += `${indent}    <li><a class="dropdown-item" href="#">Option 1</a></li>\n`;
      html += `${indent}    <li><a class="dropdown-item" href="#">Option 2</a></li>\n`;
      html += `${indent}    <li><a class="dropdown-item" href="#">Option 3</a></li>\n`;
      html += `${indent}  </ul>\n`;
      html += `${indent}</div>\n`;
      break;
      
    case 'checkbox':
      const checkboxMatch = token.value.match(/checkbox labeled (.*)/i);
      const checkboxLabel = checkboxMatch ? checkboxMatch[1] : 'Checkbox';
      html = `${indent}<div class="form-check">\n`;
      html += `${indent}  <input class="form-check-input" type="checkbox" id="checkbox1">\n`;
      html += `${indent}  <label class="form-check-label" for="checkbox1">${checkboxLabel}</label>\n`;
      html += `${indent}</div>\n`;
      break;
      
    case 'link':
      const linkMatch = token.value.match(/link that says (.*)/i);
      const linkText = linkMatch ? linkMatch[1] : 'Link';
      html = `${indent}<a href="#" class="link">${linkText}</a>\n`;
      break;
      
    default:
      html = `${indent}<div>${token.value}</div>\n`;
  }
  
  // Apply animations and styling if enabled
  if (options.includeAnimations) {
    html = applyAnimationAndStyle(html, token.type, undefined, options.styleTheme);
  }
  
  return html;
}

function generateCSS(tokens: Token[], options: CodeGeneratorOptions): string {
  let css = '';
  
  // Add theme CSS
  css += generateThemeCSS(options.styleTheme);
  
  // Add animations if enabled
  if (options.includeAnimations) {
    css += generateAnimationCSS();
  }
  
  // Add dark mode if enabled
  if (options.darkMode) {
    css += `
/* Dark Mode Styles */
@media (prefers-color-scheme: dark) {
  :root {
    --background-color: #121212;
    --text-color: #e1e1e1;
    --primary-color: #bb86fc;
    --secondary-color: #03dac6;
    --accent-color: #cf6679;
  }
  
  .card {
    background-color: #1e1e1e;
  }
  
  .btn {
    color: #121212;
  }
  
  input, textarea, select {
    background-color: #2d2d2d;
    border-color: #444;
    color: #e1e1e1;
  }
  
  .footer {
    background-color: #1e1e1e;
  }
}
`;
  }
  
  // Add responsive design enhancements if enabled
  if (options.responsiveDesign) {
    css += `
/* Enhanced Responsive Design */
@media (max-width: 576px) {
  .container {
    padding: 10px;
  }
  
  h1 {
    font-size: 1.8rem;
  }
  
  .card {
    margin: 10px 0;
  }
}

@media (min-width: 577px) and (max-width: 768px) {
  .container {
    padding: 15px;
  }
  
  h1 {
    font-size: 2rem;
  }
}

@media (min-width: 769px) and (max-width: 992px) {
  .container {
    padding: 20px;
  }
}

@media (min-width: 993px) {
  .container {
    padding: 30px;
  }
}
`;
  }
  
  return css;
}

function generateJS(tokens: Token[], options: CodeGeneratorOptions): string {
  let js = `document.addEventListener('DOMContentLoaded', function() {
  console.log('UI Generator - Generated UI loaded successfully');
  
  // Initialize interactive components
`;

  // Add form validation if there's a validated form
  if (tokens.some(token => token.type === 'validatedForm')) {
    js += `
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
`;
  }

  // Add accordion functionality if there's an accordion
  if (tokens.some(token => token.type === 'accordion')) {
    js += `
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
`;
  }

  // Add tabs functionality if there are tabs
  if (tokens.some(token => token.type === 'tabs')) {
    js += `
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
`;
  }

  // Add modal functionality if there's a modal
  if (tokens.some(token => token.type === 'modal')) {
    js += `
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
`;
  }

  // Add dropdown functionality if there's a dropdown
  if (tokens.some(token => token.type === 'dropdown')) {
    js += `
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
`;
  }

  // Add animation control if animations are enabled
  if (options.includeAnimations) {
    js += `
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
`;
  }

  js += `
});
`;

  return js;
}

// Made with Bob
