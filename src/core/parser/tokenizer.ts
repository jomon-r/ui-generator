import { Token } from '../../types';
import { analyzeUserInputSync } from '../ml/transformerModel';
import { processWithHuggingFace } from '../ml/huggingFaceIntegration';
import { recognizeIntent } from '../ml/intentRecognizer';
import mlConfig from '../ml/config';

/**
 * Tokenize user input into UI component tokens
 * Uses ML-based approaches if enabled in config
 */
export async function tokenizeAsync(input: string): Promise<Token[]> {
  // Skip ML processing if disabled in config
  if (!mlConfig.enabled) {
    return tokenizeFallback(input);
  }
  
  try {
    // Try Hugging Face API first if enabled
    if (mlConfig.useHuggingFace) {
      try {
        const huggingFaceResult = await processWithHuggingFace(input);
        
        if (mlConfig.debug) {
          console.log('Hugging Face result:', huggingFaceResult);
        }
        
        if (huggingFaceResult && huggingFaceResult.components.length > 0) {
          return huggingFaceResult.components;
        }
      } catch (error) {
        if (mlConfig.debug) {
          console.error('Error using Hugging Face API:', error);
        }
        // Continue to next approach on error
      }
    }
    
    // Fall back to synchronous approaches
    return tokenize(input);
  } catch (error) {
    if (mlConfig.debug) {
      console.error('Error in tokenizeAsync:', error);
    }
    return tokenizeFallback(input);
  }
}

/**
 * Synchronous version of tokenize for environments where async isn't suitable
 */
export function tokenize(input: string): Token[] {
  // Skip ML processing if disabled in config
  if (!mlConfig.enabled) {
    return tokenizeFallback(input);
  }
  
  try {
    // Try local transformer model if enabled
    if (mlConfig.useLocalTransformer) {
      const transformerResult = analyzeUserInputSync(input);
      
      if (mlConfig.debug) {
        console.log('Local transformer result:', transformerResult);
      }
      
      if (transformerResult && transformerResult.confidence > 0.7) {
        return transformerResult.components;
      }
    }
    
    // Try intent recognition
    const intentResult = recognizeIntent(input);
    
    if (mlConfig.debug) {
      console.log('Intent recognition result:', intentResult);
    }
    
    if (intentResult && intentResult.confidence > 0.3) {
      return intentResult.components;
    }
    
    // Fall back to pattern matching
    return tokenizeFallback(input);
  } catch (error) {
    if (mlConfig.debug) {
      console.error('Error in tokenize:', error);
    }
    return tokenizeFallback(input);
  }
}

/**
 * Fallback tokenization using pattern matching
 * Used when ML approaches are disabled or fail
 */
function tokenizeFallback(input: string): Token[] {
  const tokens: Token[] = [];
  
  // Handle common page templates with special cases
  const lowerInput = input.toLowerCase().trim();
  
  // Special case for login page
  if (lowerInput === 'login page' || lowerInput === 'signin page' || lowerInput === 'sign in page' || 
      lowerInput === 'login' || lowerInput === 'signin' || lowerInput === 'sign in') {
    return [
      { type: 'container', value: 'page with centered content', position: 0 },
      { type: 'header', value: 'header that says Login to Your Account', position: 1 },
      { type: 'validatedForm', value: 'form with email field labeled Email or Username with validation for email format', position: 2 },
      { type: 'validatedForm', value: 'password field labeled Password with minimum 8 characters validation', position: 3 },
      { type: 'checkbox', value: 'checkbox labeled Remember me', position: 4 },
      { type: 'button', value: 'primary submit button that says Login', position: 5 },
      { type: 'link', value: 'link that says Forgot Password?', position: 6 },
      { type: 'text', value: 'text that says Don\'t have an account?', position: 7 },
      { type: 'link', value: 'link that says Sign Up', position: 8 }
    ];
  }
  
  // Special case for signup page
  if (lowerInput === 'signup page' || lowerInput === 'sign up page' || lowerInput === 'registration page' ||
      lowerInput === 'signup' || lowerInput === 'sign up' || lowerInput === 'registration' || 
      lowerInput === 'register') {
    return [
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
    ];
  }
  
  // Special case for contact page
  if (lowerInput === 'contact page' || lowerInput === 'contact us page' || lowerInput === 'contact form' ||
      lowerInput === 'contact' || lowerInput === 'contact us' || lowerInput === 'feedback') {
    return [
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
    ];
  }
  
  // Split input into sentences
  const sentences = input.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  let position = 0;
  
  sentences.forEach(sentence => {
    const trimmedSentence = sentence.trim();
    
    // Extract key phrases
    const phrases = extractPhrases(trimmedSentence);
    
    phrases.forEach(phrase => {
      // Identify the type of phrase
      const type = identifyPhraseType(phrase);
      
      tokens.push({
        type,
        value: phrase,
        position: position++
      });
    });
  });
  
  // If no tokens were generated, create a default page
  if (tokens.length === 0) {
    // Try to extract a page type from the input
    const pageType = extractPageTypeFromGenericInput(lowerInput);
    
    if (pageType) {
      return pageType;
    }
    
    // Default to a generic page with header and content
    return [
      { type: 'container', value: 'page', position: 0 },
      { type: 'header', value: 'header that says ' + capitalizeFirstLetter(input), position: 1 },
      { type: 'text', value: 'content for ' + input, position: 2 }
    ];
  }
  
  return tokens;
}

function extractPhrases(sentence: string): string[] {
  // Split by common conjunctions and prepositions
  return sentence
    .split(/\s+(and|with|containing|that has|including|that|which|where)\s+/)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}

function identifyPhraseType(phrase: string): string {
  // Check for interactive components first
  if (/\b(accordion|collapsible|expandable section|dropdown panel)\b/i.test(phrase)) return 'accordion';
  if (/\b(tabs|tab panel|tabbed interface|tab container)\b/i.test(phrase)) return 'tabs';
  if (/\b(modal|popup|dialog|lightbox)\b/i.test(phrase)) return 'modal';
  if (/\b(dropdown|select menu|combo box|selection list)\b/i.test(phrase)) return 'dropdown';
  if (/\b(validated form|form with validation|interactive form)\b/i.test(phrase)) return 'validatedForm';
  
  // Check for common UI component keywords
  if (/\b(page|screen|view)\b/i.test(phrase)) return 'container';
  if (/\b(header|heading|title)\b/i.test(phrase)) return 'header';
  if (/\b(footer)\b/i.test(phrase)) return 'footer';
  if (/\b(button|submit|cancel)\b/i.test(phrase)) return 'button';
  if (/\b(form|input|field|text box|checkbox|radio|dropdown|select)\b/i.test(phrase)) return 'form';
  if (/\b(image|picture|photo|icon)\b/i.test(phrase)) return 'image';
  if (/\b(navigation|menu|navbar|nav|sidebar)\b/i.test(phrase)) return 'navigation';
  if (/\b(card|panel|box|container)\b/i.test(phrase)) return 'card';
  if (/\b(list|items)\b/i.test(phrase)) return 'list';
  if (/\b(table|grid|data)\b/i.test(phrase)) return 'table';
  if (/\b(login|signin|sign in)\b/i.test(phrase)) return 'validatedForm';
  if (/\b(signup|sign up|register|registration)\b/i.test(phrase)) return 'validatedForm';
  if (/\b(paragraph|text|content|description)\b/i.test(phrase)) return 'text';
  
  // Default to text if no specific type is identified
  return 'text';
}

function extractPageTypeFromGenericInput(input: string): Token[] | null {
  // Try to identify what kind of page the user might want based on keywords
  if (/\b(shop|store|product|buy|purchase|item|catalog)\b/i.test(input)) {
    return [
      { type: 'container', value: 'page with grid layout', position: 0 },
      { type: 'header', value: 'header that says Products', position: 1 },
      { type: 'card', value: 'product card with image, title, price, and add to cart button', position: 2 },
      { type: 'card', value: 'product card with image, title, price, and add to cart button', position: 3 },
      { type: 'card', value: 'product card with image, title, price, and add to cart button', position: 4 },
      { type: 'pagination', value: 'pagination controls for browsing more products', position: 5 }
    ];
  }
  
  if (/\b(blog|article|post|news)\b/i.test(input)) {
    return [
      { type: 'container', value: 'page with blog layout', position: 0 },
      { type: 'header', value: 'header that says Blog', position: 1 },
      { type: 'card', value: 'blog post card with featured image, title, excerpt, and read more link', position: 2 },
      { type: 'card', value: 'blog post card with featured image, title, excerpt, and read more link', position: 3 },
      { type: 'card', value: 'blog post card with featured image, title, excerpt, and read more link', position: 4 },
      { type: 'sidebar', value: 'sidebar with categories, recent posts, and tags', position: 5 }
    ];
  }
  
  if (/\b(faq|question|answer|help|support)\b/i.test(input)) {
    return [
      { type: 'container', value: 'page with FAQ layout', position: 0 },
      { type: 'header', value: 'header that says Frequently Asked Questions', position: 1 },
      { type: 'text', value: 'introductory text explaining the FAQ section', position: 2 },
      { type: 'accordion', value: 'accordion with question "What is your return policy?" and detailed answer', position: 3 },
      { type: 'accordion', value: 'accordion with question "How do I track my order?" and detailed answer', position: 4 },
      { type: 'accordion', value: 'accordion with question "Do you ship internationally?" and detailed answer', position: 5 },
      { type: 'button', value: 'button that says Contact Support', position: 6 }
    ];
  }
  
  if (/\b(gallery|photo|image|picture)\b/i.test(input)) {
    return [
      { type: 'container', value: 'page with gallery layout', position: 0 },
      { type: 'header', value: 'header that says Photo Gallery', position: 1 },
      { type: 'text', value: 'description of the gallery collection', position: 2 },
      { type: 'image', value: 'gallery image with lightbox functionality', position: 3 },
      { type: 'image', value: 'gallery image with lightbox functionality', position: 4 },
      { type: 'image', value: 'gallery image with lightbox functionality', position: 5 },
      { type: 'image', value: 'gallery image with lightbox functionality', position: 6 },
      { type: 'button', value: 'button that says Load More', position: 7 }
    ];
  }
  
  return null;
}

function capitalizeFirstLetter(string: string): string {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Made with Bob
