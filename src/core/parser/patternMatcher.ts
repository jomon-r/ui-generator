import { Token, PatternMatch } from '../../types';
import { v4 as uuidv4 } from 'uuid';

// Define patterns for different UI components
const patterns = [
  {
    pattern: 'page',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'container'),
    component: 'Page',
    getProps: (tokens: Token[]) => ({})
  },
  {
    pattern: 'header',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'header'),
    component: 'Header',
    getProps: (tokens: Token[]) => {
      const headerToken = tokens.find(t => t.type === 'header');
      const text = headerToken ? extractText(headerToken.value) : 'Header';
      return { text };
    }
  },
  {
    pattern: 'button',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'button'),
    component: 'Button',
    getProps: (tokens: Token[]) => {
      const buttonToken = tokens.find(t => t.type === 'button');
      const text = buttonToken ? extractButtonText(buttonToken.value) : 'Button';
      const variant = buttonToken && buttonToken.value.includes('submit') ? 'primary' : 'default';
      return { text, variant };
    }
  },
  {
    pattern: 'form',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'form'),
    component: 'Form',
    getProps: (tokens: Token[]) => {
      const formFields = extractFormFields(tokens.filter(t => t.type === 'form'));
      return { fields: formFields };
    }
  },
  // Interactive components
  {
    pattern: 'accordion',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'accordion'),
    component: 'Accordion',
    getProps: (tokens: Token[]) => {
      const accordionItems = extractAccordionItems(tokens.filter(t => t.type === 'accordion'));
      return { items: accordionItems };
    }
  },
  {
    pattern: 'tabs',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'tabs'),
    component: 'Tabs',
    getProps: (tokens: Token[]) => {
      const tabItems = extractTabItems(tokens.filter(t => t.type === 'tabs'));
      return { tabs: tabItems };
    }
  },
  {
    pattern: 'modal',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'modal'),
    component: 'ModalTrigger',
    getProps: (tokens: Token[]) => {
      const modalToken = tokens.find(t => t.type === 'modal');
      const title = modalToken ? extractModalTitle(modalToken.value) : 'Modal Title';
      const content = modalToken ? extractModalContent(modalToken.value) : 'Modal content goes here.';
      const triggerText = modalToken ? extractModalTrigger(modalToken.value) : 'Open Modal';
      
      return { 
        triggerText,
        modalProps: {
          title,
          content,
          size: 'medium',
          showFooter: true
        }
      };
    }
  },
  {
    pattern: 'dropdown',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'dropdown'),
    component: 'Dropdown',
    getProps: (tokens: Token[]) => {
      const dropdownToken = tokens.find(t => t.type === 'dropdown');
      const options = dropdownToken ? extractDropdownOptions(dropdownToken.value) : [];
      const placeholder = dropdownToken ? extractDropdownPlaceholder(dropdownToken.value) : 'Select an option';
      
      return { 
        options,
        placeholder
      };
    }
  },
  {
    pattern: 'validatedForm',
    match: (tokens: Token[]) => tokens.some(t => t.type === 'validatedForm'),
    component: 'ValidatedForm',
    getProps: (tokens: Token[]) => {
      const formFields = extractValidatedFormFields(tokens.filter(t => t.type === 'validatedForm'));
      const submitText = extractSubmitButtonText(tokens.filter(t => t.type === 'validatedForm'));
      
      // Check for login form
      const isLoginForm = tokens.some(t => 
        t.value.toLowerCase().includes('login') || 
        t.value.toLowerCase().includes('signin') || 
        t.value.toLowerCase().includes('sign in')
      );
      
      // Check for signup form
      const isSignupForm = tokens.some(t => 
        t.value.toLowerCase().includes('signup') || 
        t.value.toLowerCase().includes('sign up') || 
        t.value.toLowerCase().includes('register')
      );
      
      // Generate appropriate fields based on form type
      let fields = formFields;
      let buttonText = submitText || 'Submit';
      
      if (isLoginForm && fields.length === 0) {
        fields = [
          { id: uuidv4(), type: 'email', label: 'Email', required: true },
          { id: uuidv4(), type: 'password', label: 'Password', required: true }
        ];
        buttonText = submitText || 'Login';
      } else if (isSignupForm && fields.length === 0) {
        fields = [
          { id: uuidv4(), type: 'text', label: 'Name', required: true },
          { id: uuidv4(), type: 'email', label: 'Email', required: true },
          { id: uuidv4(), type: 'password', label: 'Password', required: true },
          { id: uuidv4(), type: 'checkbox', label: 'I agree to the Terms and Conditions', required: true }
        ];
        buttonText = submitText || 'Create Account';
      }
      
      return { 
        fields,
        submitButtonText: buttonText,
        showSuccessMessage: true
      };
    }
  }
];

export function matchPatterns(tokens: Token[]): PatternMatch[] {
  const matches: PatternMatch[] = [];
  
  // Check each pattern against the tokens
  patterns.forEach(pattern => {
    if (pattern.match(tokens)) {
      const matchingTokens = tokens.filter(t => pattern.match([t]));
      
      matchingTokens.forEach(token => {
        matches.push({
          pattern: pattern.pattern,
          tokens: [token],
          componentType: pattern.component,
          props: pattern.getProps([token])
        });
      });
    }
  });
  
  return matches;
}

// Helper functions for extracting specific information from tokens
function extractText(value: string): string {
  // Extract text content from phrases like "a header that says Welcome"
  const match = value.match(/\b(?:says|with text|titled|named)\s+["']?([^"']+)["']?/i);
  return match ? match[1] : value;
}

function extractButtonText(value: string): string {
  // Extract button text from phrases like "a button that says Submit"
  const match = value.match(/\b(?:says|with text|labeled|named)\s+["']?([^"']+)["']?/i);
  return match ? match[1] : 'Button';
}

interface FormField {
  id: string;
  type: string;
  label: string;
  required?: boolean;
}

function extractFormFields(formTokens: Token[]): FormField[] {
  const fields: FormField[] = [];
  
  formTokens.forEach(token => {
    if (token.value.includes('input') || token.value.includes('field')) {
      const type = token.value.includes('email') ? 'email' : 
                  token.value.includes('password') ? 'password' : 'text';
      
      const labelMatch = token.value.match(/\b(?:labeled|named|for)\s+["']?([^"']+)["']?/i);
      const label = labelMatch ? labelMatch[1] : `Field ${fields.length + 1}`;
      
      fields.push({
        id: uuidv4(),
        type,
        label
      });
    }
    
    if (token.value.includes('checkbox')) {
      const labelMatch = token.value.match(/\b(?:labeled|named|for)\s+["']?([^"']+)["']?/i);
      const label = labelMatch ? labelMatch[1] : `Checkbox ${fields.length + 1}`;
      
      fields.push({
        id: uuidv4(),
        type: 'checkbox',
        label
      });
    }
  });
  
  return fields;
}

// Helper functions for interactive components
function extractAccordionItems(accordionTokens: Token[]): { id: string; title: string; content: string }[] {
  const items: { id: string; title: string; content: string }[] = [];
  
  // Default items if no specific sections are mentioned
  if (accordionTokens.length === 1 && !accordionTokens[0].value.includes('section')) {
    return [
      { id: uuidv4(), title: 'Section 1', content: '<p>Content for section 1</p>' },
      { id: uuidv4(), title: 'Section 2', content: '<p>Content for section 2</p>' },
      { id: uuidv4(), title: 'Section 3', content: '<p>Content for section 3</p>' }
    ];
  }
  
  // Extract sections if mentioned
  accordionTokens.forEach(token => {
    const sectionMatches = token.value.match(/\b(?:section|panel|item)s?\s+(?:titled|named|called)\s+["']?([^"']+)["']?/ig);
    
    if (sectionMatches) {
      sectionMatches.forEach(match => {
        const titleMatch = match.match(/\b(?:titled|named|called)\s+["']?([^"']+)["']?/i);
        const title = titleMatch ? titleMatch[1] : `Section ${items.length + 1}`;
        
        items.push({
          id: uuidv4(),
          title,
          content: `<p>Content for ${title}</p>`
        });
      });
    }
  });
  
  // If no sections were found, add default ones
  if (items.length === 0) {
    return [
      { id: uuidv4(), title: 'Section 1', content: '<p>Content for section 1</p>' },
      { id: uuidv4(), title: 'Section 2', content: '<p>Content for section 2</p>' }
    ];
  }
  
  return items;
}

function extractTabItems(tabTokens: Token[]): { id: string; title: string; content: string }[] {
  const items: { id: string; title: string; content: string }[] = [];
  
  // Default tabs if no specific tabs are mentioned
  if (tabTokens.length === 1 && !tabTokens[0].value.includes('tab')) {
    return [
      { id: uuidv4(), title: 'Tab 1', content: '<p>Content for tab 1</p>' },
      { id: uuidv4(), title: 'Tab 2', content: '<p>Content for tab 2</p>' },
      { id: uuidv4(), title: 'Tab 3', content: '<p>Content for tab 3</p>' }
    ];
  }
  
  // Extract tabs if mentioned
  tabTokens.forEach(token => {
    const tabMatches = token.value.match(/\b(?:tab|panel)s?\s+(?:titled|named|called)\s+["']?([^"']+)["']?/ig);
    
    if (tabMatches) {
      tabMatches.forEach(match => {
        const titleMatch = match.match(/\b(?:titled|named|called)\s+["']?([^"']+)["']?/i);
        const title = titleMatch ? titleMatch[1] : `Tab ${items.length + 1}`;
        
        items.push({
          id: uuidv4(),
          title,
          content: `<p>Content for ${title}</p>`
        });
      });
    }
  });
  
  // If no tabs were found, add default ones
  if (items.length === 0) {
    return [
      { id: uuidv4(), title: 'Tab 1', content: '<p>Content for tab 1</p>' },
      { id: uuidv4(), title: 'Tab 2', content: '<p>Content for tab 2</p>' }
    ];
  }
  
  return items;
}

function extractModalTitle(value: string): string {
  const titleMatch = value.match(/\b(?:modal|dialog|popup)\s+(?:with|having|titled|named)\s+(?:a\s+)?(?:title|header)\s+["']?([^"']+)["']?/i);
  return titleMatch ? titleMatch[1] : 'Modal Title';
}

function extractModalContent(value: string): string {
  const contentMatch = value.match(/\b(?:modal|dialog|popup)\s+(?:with|having|containing)\s+(?:content|text|body)\s+["']?([^"']+)["']?/i);
  return contentMatch ? contentMatch[1] : 'Modal content goes here.';
}

function extractModalTrigger(value: string): string {
  const triggerMatch = value.match(/\b(?:opened|triggered|shown)\s+(?:by|with)\s+(?:a\s+)?(?:button|link)\s+(?:that\s+)?(?:says|with text|labeled|named)\s+["']?([^"']+)["']?/i);
  return triggerMatch ? triggerMatch[1] : 'Open Modal';
}

function extractDropdownOptions(value: string): { value: string; label: string }[] {
  const options: { value: string; label: string }[] = [];
  
  // Try to extract options from the description
  const optionsMatch = value.match(/\b(?:options|items|choices)\s+(?:including|with|containing)\s+["']?([^"']+)["']?/i);
  
  if (optionsMatch && optionsMatch[1]) {
    const optionsList = optionsMatch[1].split(/,\s*|\s+and\s+/);
    
    optionsList.forEach((option, index) => {
      options.push({
        value: `option-${index + 1}`,
        label: option.trim()
      });
    });
  }
  
  // If no options were found, add default ones
  if (options.length === 0) {
    return [
      { value: 'option-1', label: 'Option 1' },
      { value: 'option-2', label: 'Option 2' },
      { value: 'option-3', label: 'Option 3' }
    ];
  }
  
  return options;
}

function extractDropdownPlaceholder(value: string): string {
  const placeholderMatch = value.match(/\b(?:placeholder|default text|prompt)\s+["']?([^"']+)["']?/i);
  return placeholderMatch ? placeholderMatch[1] : 'Select an option';
}

function extractValidatedFormFields(formTokens: Token[]): FormField[] {
  const fields: FormField[] = [];
  
  formTokens.forEach(token => {
    // Extract fields with validation requirements
    const fieldMatches = token.value.match(/\b(?:field|input|textbox|textarea|checkbox)\s+(?:for|labeled|named)\s+["']?([^"']+)["']?/ig);
    
    if (fieldMatches) {
      fieldMatches.forEach(match => {
        const labelMatch = match.match(/\b(?:for|labeled|named)\s+["']?([^"']+)["']?/i);
        const label = labelMatch ? labelMatch[1] : `Field ${fields.length + 1}`;
        
        // Determine field type
        const type = match.toLowerCase().includes('email') ? 'email' :
                    match.toLowerCase().includes('password') ? 'password' :
                    match.toLowerCase().includes('textarea') ? 'textarea' :
                    match.toLowerCase().includes('checkbox') ? 'checkbox' : 'text';
        
        // Determine if field is required
        const required = match.toLowerCase().includes('required');
        
        fields.push({
          id: uuidv4(),
          type,
          label,
          required
        });
      });
    }
  });
  
  // If no fields were found, add default ones
  if (fields.length === 0) {
    return [
      { id: uuidv4(), type: 'text', label: 'Name', required: true },
      { id: uuidv4(), type: 'email', label: 'Email', required: true },
      { id: uuidv4(), type: 'textarea', label: 'Message' }
    ];
  }
  
  return fields;
}

function extractSubmitButtonText(formTokens: Token[]): string {
  for (const token of formTokens) {
    const submitMatch = token.value.match(/\b(?:submit|send)\s+button\s+(?:that\s+)?(?:says|with text|labeled|named)\s+["']?([^"']+)["']?/i);
    if (submitMatch) {
      return submitMatch[1];
    }
  }
  return 'Submit';
}

// Made with Bob
