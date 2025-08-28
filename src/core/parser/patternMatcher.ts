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
  // Add more patterns for other component types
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
    
    // Add more field types as needed
  });
  
  return fields;
}

// Made with Bob
