import { ComponentDefinition, CodeOutput } from '../../types';

export function generateCode(components: ComponentDefinition[]): CodeOutput {
  // Generate HTML
  const html = generateHTML(components);
  
  // Generate CSS
  const css = generateCSS(components);
  
  // Generate JavaScript
  const js = generateJS(components);
  
  return { html, css, js };
}

function generateHTML(components: ComponentDefinition[]): string {
  let html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Generated UI</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n';
  
  // Generate HTML for each component
  components.forEach(component => {
    html += generateComponentHTML(component, 1);
  });
  
  html += '  <script src="script.js"></script>\n</body>\n</html>';
  
  return html;
}

function generateComponentHTML(component: ComponentDefinition, indentLevel: number): string {
  const indent = '  '.repeat(indentLevel);
  let html = '';
  
  switch (component.type) {
    case 'Page':
      html += `${indent}<div class="page">\n`;
      if (component.children) {
        component.children.forEach(child => {
          html += generateComponentHTML(child, indentLevel + 1);
        });
      }
      html += `${indent}</div>\n`;
      break;
    
    case 'Header':
      html += `${indent}<header class="header">\n`;
      html += `${indent}  <h1>${component.props.text || 'Header'}</h1>\n`;
      html += `${indent}</header>\n`;
      break;
    
    case 'Button':
      html += `${indent}<button class="button ${component.props.variant || 'default'}">${component.props.text || 'Button'}</button>\n`;
      break;
    
    case 'Form':
      html += `${indent}<form class="form">\n`;
      if (component.props.fields) {
        component.props.fields.forEach((field: any) => {
          switch (field.type) {
            case 'text':
            case 'email':
            case 'password':
              html += `${indent}  <div class="form-group">\n`;
              html += `${indent}    <label for="${field.id}">${field.label}</label>\n`;
              html += `${indent}    <input type="${field.type}" id="${field.id}" name="${field.id}" ${field.required ? 'required' : ''}>\n`;
              html += `${indent}  </div>\n`;
              break;
            
            case 'checkbox':
              html += `${indent}  <div class="form-check">\n`;
              html += `${indent}    <input type="checkbox" id="${field.id}" name="${field.id}" ${field.required ? 'required' : ''}>\n`;
              html += `${indent}    <label for="${field.id}">${field.label}</label>\n`;
              html += `${indent}  </div>\n`;
              break;
          }
        });
      }
      html += `${indent}  <button type="submit" class="button primary">Submit</button>\n`;
      html += `${indent}</form>\n`;
      break;
    
    // Add more component types as needed
    
    default:
      html += `${indent}<div class="component">${component.type}</div>\n`;
  }
  
  return html;
}

function generateCSS(components: ComponentDefinition[]): string {
  let css = '/* Generated CSS */\n\n';
  
  // Add base styles
  css += `
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.6;
  color: #333;
}

.page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.header {
  padding: 1rem 0;
  margin-bottom: 2rem;
  border-bottom: 1px solid #eee;
}

.button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  font-size: 1rem;
}

.button.default {
  background-color: #f8f9fa;
  color: #212529;
}

.button.primary {
  background-color: #007bff;
  color: white;
}

.button.secondary {
  background-color: #6c757d;
  color: white;
}

.button.danger {
  background-color: #dc3545;
  color: white;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 500px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.form-group label {
  font-weight: 500;
}

.form-group input {
  padding: 0.5rem;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  font-size: 1rem;
}

.form-check {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
`;
  
  // Add component-specific styles based on the components
  const componentTypes = new Set(components.map(c => c.type));
  
  // Add more component-specific styles as needed
  
  return css;
}

function generateJS(components: ComponentDefinition[]): string {
  let js = '// Generated JavaScript\n\n';
  
  js += `document.addEventListener('DOMContentLoaded', function() {
  console.log('UI Generated Successfully');
  
  // Add event listeners
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      console.log('Form submitted');
      // Add form handling logic here
    });
  }
  
  const buttons = document.querySelectorAll('.button');
  buttons.forEach(button => {
    button.addEventListener('click', function(event) {
      console.log('Button clicked:', button.textContent);
      // Add button click handling logic here
    });
  });
});`;
  
  return js;
}

// Made with Bob
