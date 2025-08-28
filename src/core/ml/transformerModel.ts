import { Token } from '../../types';
import mlConfig from './envConfig';

// This file implements a local transformer model simulation
// for generating UI components from simple text descriptions

interface ComponentTemplate {
  name: string;
  description: string;
  elements: {
    type: string;
    value: string;
    position: number;
  }[];
}

// Comprehensive templates for common UI components with detailed descriptions
const componentTemplates: Record<string, ComponentTemplate> = {
  login: {
    name: 'Login Page',
    description: 'A page for users to authenticate with their credentials',
    elements: [
      { type: 'container', value: 'page with centered content', position: 0 },
      { type: 'header', value: 'header that says Login to Your Account', position: 1 },
      { type: 'validatedForm', value: 'form with email field labeled Email or Username with validation for email format', position: 2 },
      { type: 'validatedForm', value: 'password field labeled Password with minimum 8 characters validation', position: 3 },
      { type: 'checkbox', value: 'checkbox labeled Remember me', position: 4 },
      { type: 'button', value: 'primary submit button that says Login', position: 5 },
      { type: 'link', value: 'link that says Forgot Password?', position: 6 },
      { type: 'text', value: 'text that says Don\'t have an account?', position: 7 },
      { type: 'link', value: 'link that says Sign Up', position: 8 }
    ]
  },
  signup: {
    name: 'Sign Up Page',
    description: 'A page for new users to create an account',
    elements: [
      { type: 'container', value: 'page with centered content', position: 0 },
      { type: 'header', value: 'header that says Create an Account', position: 1 },
      { type: 'validatedForm', value: 'form with text field labeled Full Name with required validation', position: 2 },
      { type: 'validatedForm', value: 'email field labeled Email Address with email format validation', position: 3 },
      { type: 'validatedForm', value: 'password field labeled Create Password with strength indicator', position: 4 },
      { type: 'validatedForm', value: 'password field labeled Confirm Password with matching validation', position: 5 },
      { type: 'checkbox', value: 'checkbox labeled I agree to the Terms and Conditions', position: 6 },
      { type: 'button', value: 'primary submit button that says Create Account', position: 7 },
      { type: 'text', value: 'text that says Already have an account?', position: 8 },
      { type: 'link', value: 'link that says Login', position: 9 }
    ]
  },
  contact: {
    name: 'Contact Page',
    description: 'A page with a form for users to send messages or inquiries',
    elements: [
      { type: 'container', value: 'page with two columns', position: 0 },
      { type: 'header', value: 'header that says Contact Us', position: 1 },
      { type: 'text', value: 'paragraph with text explaining how to get in touch', position: 2 },
      { type: 'validatedForm', value: 'form with text field labeled Name with required validation', position: 3 },
      { type: 'validatedForm', value: 'email field labeled Email Address with email format validation', position: 4 },
      { type: 'validatedForm', value: 'dropdown field labeled Subject with options for different inquiry types', position: 5 },
      { type: 'validatedForm', value: 'textarea field labeled Message with minimum length validation', position: 6 },
      { type: 'button', value: 'primary submit button that says Send Message', position: 7 },
      { type: 'card', value: 'contact information card with address, phone, and email', position: 8 },
      { type: 'map', value: 'embedded map showing office location', position: 9 }
    ]
  },
  dashboard: {
    name: 'Dashboard',
    description: 'An administrative interface showing key metrics and data',
    elements: [
      { type: 'container', value: 'page with sidebar layout', position: 0 },
      { type: 'navigation', value: 'sidebar navigation with dashboard sections', position: 1 },
      { type: 'header', value: 'header that says Dashboard Overview', position: 2 },
      { type: 'card', value: 'metric card showing total users with increase percentage', position: 3 },
      { type: 'card', value: 'metric card showing revenue with chart', position: 4 },
      { type: 'card', value: 'metric card showing active sessions', position: 5 },
      { type: 'chart', value: 'line chart showing activity over time', position: 6 },
      { type: 'table', value: 'table with recent activity data and status indicators', position: 7 },
      { type: 'card', value: 'card with notifications and alerts', position: 8 },
      { type: 'button', value: 'button that says Generate Report', position: 9 }
    ]
  },
  product: {
    name: 'Product Page',
    description: 'A page displaying details about a product for sale',
    elements: [
      { type: 'container', value: 'page with product layout', position: 0 },
      { type: 'breadcrumb', value: 'breadcrumb navigation showing product category path', position: 1 },
      { type: 'image', value: 'product image gallery with thumbnails and zoom', position: 2 },
      { type: 'header', value: 'header that says Product Name', position: 3 },
      { type: 'text', value: 'product rating with stars and review count', position: 4 },
      { type: 'text', value: 'price $99.99 with original price crossed out if on sale', position: 5 },
      { type: 'text', value: 'detailed product description with features and benefits', position: 6 },
      { type: 'dropdown', value: 'dropdown for selecting product variants like size or color', position: 7 },
      { type: 'number', value: 'quantity selector with plus and minus buttons', position: 8 },
      { type: 'button', value: 'primary button that says Add to Cart', position: 9 },
      { type: 'button', value: 'secondary button that says Add to Wishlist', position: 10 },
      { type: 'tabs', value: 'tabs with sections for Description, Specifications, and Reviews', position: 11 },
      { type: 'card', value: 'related products carousel', position: 12 }
    ]
  },
  checkout: {
    name: 'Checkout Page',
    description: 'A page for completing a purchase transaction',
    elements: [
      { type: 'container', value: 'page with checkout process layout', position: 0 },
      { type: 'header', value: 'header that says Checkout', position: 1 },
      { type: 'stepper', value: 'progress stepper showing checkout stages', position: 2 },
      { type: 'card', value: 'order summary card with product list and totals', position: 3 },
      { type: 'validatedForm', value: 'form with text field labeled Full Name with required validation', position: 4 },
      { type: 'validatedForm', value: 'email field labeled Email Address with email format validation', position: 5 },
      { type: 'validatedForm', value: 'text field labeled Shipping Address with required validation', position: 6 },
      { type: 'validatedForm', value: 'text field labeled City with required validation', position: 7 },
      { type: 'validatedForm', value: 'dropdown field labeled Country with list of countries', position: 8 },
      { type: 'validatedForm', value: 'text field labeled Postal Code with format validation', position: 9 },
      { type: 'validatedForm', value: 'text field labeled Credit Card Number with card validation', position: 10 },
      { type: 'validatedForm', value: 'text field labeled Expiration Date with date format validation', position: 11 },
      { type: 'validatedForm', value: 'text field labeled CVV with number validation', position: 12 },
      { type: 'checkbox', value: 'checkbox labeled Save payment information for future purchases', position: 13 },
      { type: 'button', value: 'primary button that says Complete Purchase', position: 14 }
    ]
  }
};

// Simulated embeddings for each template (in a real system, these would be generated by a model)
const templateEmbeddings: Record<string, number[]> = {
  login: [0.8, 0.2, 0.1, 0.05, 0.1],
  signup: [0.7, 0.3, 0.1, 0.05, 0.1],
  contact: [0.1, 0.1, 0.8, 0.2, 0.1],
  dashboard: [0.1, 0.1, 0.1, 0.8, 0.2],
  product: [0.2, 0.1, 0.1, 0.1, 0.8],
  checkout: [0.3, 0.2, 0.1, 0.1, 0.7]
};

// Function to simulate generating an embedding for user input
// In a real implementation, this would call a transformer model API
function generateEmbedding(input: string): number[] {
  // This is a simplified simulation - in reality, this would use a real model
  const normalized = input.toLowerCase();
  
  if (normalized.includes('login') || normalized.includes('sign in')) {
    return [0.75 + Math.random() * 0.1, 0.2, 0.1, 0.05, 0.1];
  }
  
  if (normalized.includes('signup') || normalized.includes('register') || normalized.includes('sign up')) {
    return [0.65 + Math.random() * 0.1, 0.3, 0.1, 0.05, 0.1];
  }
  
  if (normalized.includes('contact') || normalized.includes('message') || normalized.includes('get in touch')) {
    return [0.1, 0.1, 0.75 + Math.random() * 0.1, 0.2, 0.1];
  }
  
  if (normalized.includes('dashboard') || normalized.includes('admin') || normalized.includes('overview')) {
    return [0.1, 0.1, 0.1, 0.75 + Math.random() * 0.1, 0.2];
  }
  
  if (normalized.includes('product') || normalized.includes('item') || normalized.includes('details')) {
    return [0.2, 0.1, 0.1, 0.1, 0.75 + Math.random() * 0.1];
  }
  
  if (normalized.includes('checkout') || normalized.includes('payment') || normalized.includes('purchase')) {
    return [0.3, 0.2, 0.1, 0.1, 0.65 + Math.random() * 0.1];
  }
  
  // Default embedding with some randomness
  return [0.2 + Math.random() * 0.1, 0.2 + Math.random() * 0.1, 0.2 + Math.random() * 0.1, 0.2 + Math.random() * 0.1, 0.2 + Math.random() * 0.1];
}

// Calculate cosine similarity between two embeddings
function cosineSimilarity(embedding1: number[], embedding2: number[]): number {
  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;
  
  for (let i = 0; i < embedding1.length; i++) {
    dotProduct += embedding1[i] * embedding2[i];
    magnitude1 += embedding1[i] * embedding1[i];
    magnitude2 += embedding2[i] * embedding2[i];
  }
  
  magnitude1 = Math.sqrt(magnitude1);
  magnitude2 = Math.sqrt(magnitude2);
  
  if (magnitude1 === 0 || magnitude2 === 0) {
    return 0;
  }
  
  return dotProduct / (magnitude1 * magnitude2);
}

// Find the most similar template based on embeddings
function findMostSimilarTemplate(inputEmbedding: number[]): string | null {
  let bestMatch = null;
  let highestSimilarity = -1;
  
  for (const [templateName, templateEmbedding] of Object.entries(templateEmbeddings)) {
    const similarity = cosineSimilarity(inputEmbedding, templateEmbedding);
    
    if (similarity > highestSimilarity) {
      highestSimilarity = similarity;
      bestMatch = templateName;
    }
  }
  
  // Only return a match if similarity is above threshold
  return highestSimilarity > 0.7 ? bestMatch : null;
}

// Main function to analyze user input and generate appropriate UI components
export async function analyzeUserInput(input: string): Promise<{
  intent: string;
  confidence: number;
  components: Token[];
} | null> {
  if (!mlConfig.useLocalTransformer) {
    if (mlConfig.debug) {
      console.log('Local transformer model is disabled in config');
    }
    return null;
  }
  
  try {
    // Generate embedding for user input
    const inputEmbedding = generateEmbedding(input);
    
    // Find most similar template
    const bestMatch = findMostSimilarTemplate(inputEmbedding);
    
    if (!bestMatch) {
      return null;
    }
    
    const template = componentTemplates[bestMatch];
    const similarity = cosineSimilarity(inputEmbedding, templateEmbeddings[bestMatch]);
    
    if (mlConfig.debug) {
      console.log(`Found matching template: ${template.name} (similarity: ${similarity.toFixed(2)})`);
    }
    
    // Convert template elements to tokens
    const components: Token[] = template.elements.map(element => ({
      type: element.type,
      value: element.value,
      position: element.position
    }));
    
    return {
      intent: template.name,
      confidence: similarity,
      components
    };
  } catch (error) {
    if (mlConfig.debug) {
      console.error('Error analyzing user input:', error);
    }
    return null;
  }
}

// Function to enhance basic components with more details based on context
export function enhanceComponents(basicComponents: Token[], context: string): Token[] {
  // In a real implementation, this would use a transformer model to add details
  // based on the context and basic components
  
  // For now, we'll just return the basic components
  return basicComponents;
}

// For non-async environments, provide a synchronous version that uses the simulation
export function analyzeUserInputSync(input: string): {
  intent: string;
  confidence: number;
  components: Token[];
} | null {
  if (!mlConfig.useLocalTransformer) {
    if (mlConfig.debug) {
      console.log('Local transformer model is disabled in config');
    }
    return null;
  }
  
  try {
    // Generate embedding for user input
    const inputEmbedding = generateEmbedding(input);
    
    // Find most similar template
    const bestMatch = findMostSimilarTemplate(inputEmbedding);
    
    if (!bestMatch) {
      return null;
    }
    
    const template = componentTemplates[bestMatch];
    const similarity = cosineSimilarity(inputEmbedding, templateEmbeddings[bestMatch]);
    
    if (mlConfig.debug) {
      console.log(`Found matching template: ${template.name} (similarity: ${similarity.toFixed(2)})`);
    }
    
    // Convert template elements to tokens
    const components: Token[] = template.elements.map(element => ({
      type: element.type,
      value: element.value,
      position: element.position
    }));
    
    return {
      intent: template.name,
      confidence: similarity,
      components
    };
  } catch (error) {
    if (mlConfig.debug) {
      console.error('Error analyzing user input:', error);
    }
    return null;
  }
}

// Made with Bob
