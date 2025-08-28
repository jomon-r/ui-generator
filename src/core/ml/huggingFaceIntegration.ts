import { Token } from '../../types';
import mlConfig from './envConfig';

// This file provides integration with Hugging Face's Inference API

// Get API key from environment variables
const HUGGING_FACE_API_KEY = typeof process !== 'undefined' && process.env 
  ? process.env.HUGGING_FACE_API_KEY || '' 
  : '';

// Get model ID from config
const MODEL_ID = mlConfig.huggingFaceModel;

// Get timeout from environment or use default
const API_TIMEOUT_MS = typeof process !== 'undefined' && process.env && process.env.API_TIMEOUT_MS
  ? parseInt(process.env.API_TIMEOUT_MS, 10)
  : 10000;

// Get max tokens from environment or use default
const MAX_TOKENS = typeof process !== 'undefined' && process.env && process.env.MAX_TOKENS
  ? parseInt(process.env.MAX_TOKENS, 10)
  : 200;

interface HuggingFaceResponse {
  generated_text: string;
}

/**
 * Call the Hugging Face Inference API to expand a simple UI description
 * into a more detailed component list
 * 
 * @param input The user's input text (e.g., "login page")
 * @returns A detailed description of UI components
 */
export async function expandUiDescription(input: string): Promise<string> {
  try {
    if (!HUGGING_FACE_API_KEY) {
      if (mlConfig.debug) {
        console.warn('No Hugging Face API key found. Using simulated response.');
      }
      return simulateResponse(input);
    }
    
    // Create the prompt for the model
    const prompt = `Expand the following short request into a detailed description of UI elements:\n\n${input}`;
    
    // Set up timeout for the API call
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
    
    try {
      // Call the Hugging Face API
      const response = await fetch(`https://api-inference.huggingface.co/models/${MODEL_ID}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HUGGING_FACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_length: MAX_TOKENS,
            num_return_sequences: 1,
            temperature: 0.7
          }
        }),
        signal: controller.signal
      });
      
      // Clear the timeout
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }
      
      const result = await response.json();
      
      // Handle different response formats
      if (Array.isArray(result)) {
        return result[0].generated_text;
      } else if (result.generated_text) {
        return result.generated_text;
      } else {
        throw new Error('Unexpected API response format');
      }
    } catch (error) {
      // Clear the timeout if there was an error
      clearTimeout(timeoutId);
      throw error;
    }
  } catch (error) {
    if (mlConfig.debug) {
      console.error('Error calling Hugging Face API:', error);
    }
    // Fall back to a simulated response
    return simulateResponse(input);
  }
}

/**
 * Parse the expanded description into UI component tokens
 * 
 * @param description The expanded UI description from the model
 * @returns An array of UI component tokens
 */
export function parseExpandedDescription(description: string): Token[] {
  const components: Token[] = [];
  let position = 0;
  
  // Add a container as the first component
  components.push({
    type: 'container',
    value: 'page with appropriate layout',
    position: position++
  });
  
  // Split the description by bullet points or new lines
  const lines = description
    .split(/\n-|\n•|\n\*|\n\d+\.|\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0);
  
  // Process each line and convert to appropriate component
  for (const line of lines) {
    // Skip lines that are too short or don't contain meaningful content
    if (line.length < 5) continue;
    
    // Identify component type based on content
    const componentType = identifyComponentType(line);
    
    components.push({
      type: componentType,
      value: line,
      position: position++
    });
  }
  
  return components;
}

/**
 * Identify the appropriate component type based on the description
 * 
 * @param description A line from the expanded UI description
 * @returns The component type identifier
 */
function identifyComponentType(description: string): string {
  const lowerDesc = description.toLowerCase();
  
  // Form fields
  if (lowerDesc.includes('field') || lowerDesc.includes('input') || lowerDesc.includes('form')) {
    if (lowerDesc.includes('email')) return 'validatedForm';
    if (lowerDesc.includes('password')) return 'validatedForm';
    if (lowerDesc.includes('validation')) return 'validatedForm';
    return 'form';
  }
  
  // Buttons
  if (lowerDesc.includes('button') || lowerDesc.includes('submit') || lowerDesc.includes('click')) {
    return 'button';
  }
  
  // Links
  if (lowerDesc.includes('link') || lowerDesc.includes('href')) {
    return 'link';
  }
  
  // Images
  if (lowerDesc.includes('image') || lowerDesc.includes('picture') || lowerDesc.includes('photo') || lowerDesc.includes('gallery')) {
    return 'image';
  }
  
  // Navigation
  if (lowerDesc.includes('navigation') || lowerDesc.includes('menu') || lowerDesc.includes('sidebar') || lowerDesc.includes('navbar')) {
    return 'navigation';
  }
  
  // Headers
  if (lowerDesc.includes('header') || lowerDesc.includes('heading') || lowerDesc.includes('title')) {
    return 'header';
  }
  
  // Cards
  if (lowerDesc.includes('card') || lowerDesc.includes('panel') || lowerDesc.includes('box')) {
    return 'card';
  }
  
  // Tables
  if (lowerDesc.includes('table') || lowerDesc.includes('grid') || lowerDesc.includes('column')) {
    return 'table';
  }
  
  // Checkboxes
  if (lowerDesc.includes('checkbox') || lowerDesc.includes('check box') || lowerDesc.includes('toggle')) {
    return 'checkbox';
  }
  
  // Dropdowns
  if (lowerDesc.includes('dropdown') || lowerDesc.includes('select') || lowerDesc.includes('menu')) {
    return 'dropdown';
  }
  
  // Default to text for anything else
  return 'text';
}

/**
 * Simulate a response from the model when the API is unavailable
 * 
 * @param input The user's input text
 * @returns A simulated expanded description
 */
function simulateResponse(input: string): string {
  const lowerInput = input.toLowerCase().trim();
  
  if (lowerInput.includes('login') || lowerInput.includes('sign in')) {
    return `A login page with:
- A text field for email/username where the user can enter their email address.
- A password field where the user types their password (characters hidden).
- A "Login" button to submit the details.
- A "Remember me" checkbox option.
- A "Forgot Password?" link below the fields to reset the password if needed.
- A "Sign Up" link/button for users who don't have an account.
- Optional social login buttons for quick authentication.`;
  }
  
  if (lowerInput.includes('signup') || lowerInput.includes('register') || lowerInput.includes('sign up')) {
    return `A sign up page with:
- A text field for the user's full name.
- An email field with validation to ensure it's a valid email format.
- A password field with strength indicator showing how secure the password is.
- A confirm password field to verify the password was typed correctly.
- A terms and conditions checkbox that must be checked to proceed.
- A "Create Account" button to submit the registration.
- A link back to the login page for existing users.
- Optional fields for additional information like phone number or address.`;
  }
  
  if (lowerInput.includes('contact') || lowerInput.includes('message') || lowerInput.includes('get in touch')) {
    return `A contact page with:
- A form with fields for name, email, subject, and message.
- Validation to ensure all required fields are filled correctly.
- A dropdown menu to select the reason for contact.
- A text area for the detailed message with character count.
- A "Send Message" button to submit the form.
- Contact information including address, phone number, and email.
- A map showing the physical location of the business.
- Optional social media links to connect on other platforms.`;
  }
  
  if (lowerInput.includes('dashboard') || lowerInput.includes('admin') || lowerInput.includes('overview')) {
    return `A dashboard page with:
- A sidebar navigation menu with links to different sections.
- A header with user profile information and notifications.
- Multiple metric cards showing key statistics like users, revenue, and activity.
- A main chart showing trends over time with filtering options.
- A recent activity table with status indicators and timestamps.
- Alert notifications for important events requiring attention.
- Quick action buttons for common tasks.
- A search bar to find specific information quickly.`;
  }
  
  if (lowerInput.includes('product') || lowerInput.includes('item') || lowerInput.includes('details')) {
    return `A product details page with:
- A breadcrumb navigation showing the category path.
- A product image gallery with thumbnails and zoom functionality.
- Product title and brand information prominently displayed.
- Price information with any discounts or special offers highlighted.
- Product rating and review count with stars visualization.
- Detailed product description with features and specifications.
- Options to select variants like size, color, or model.
- Quantity selector with increment/decrement buttons.
- "Add to Cart" and "Add to Wishlist" buttons.
- Related or recommended products section.
- Customer reviews and questions section.`;
  }
  
  if (lowerInput.includes('checkout') || lowerInput.includes('payment') || lowerInput.includes('purchase')) {
    return `A checkout page with:
- Order summary showing items, quantities, and prices.
- Subtotal, tax, shipping, and total cost calculations.
- Shipping address form with validation for required fields.
- Option to use a different billing address if needed.
- Shipping method selection with different price options.
- Payment method selection (credit card, PayPal, etc.).
- Credit card input fields with security validation.
- Coupon or promo code input field.
- Terms and conditions checkbox.
- "Complete Purchase" button to finalize the order.
- Security badges and assurances for safe payment.`;
  }
  
  // Default response for unrecognized inputs
  return `A page for "${input}" with:
- A header with the title.
- A main content section with relevant information.
- Navigation elements to move between sections.
- Interactive elements for user engagement.
- Appropriate styling and layout for the content type.`;
}

/**
 * Main function to process user input through the Hugging Face model
 * 
 * @param input The user's input text
 * @returns An object with the recognized intent and UI components
 */
export async function processWithHuggingFace(input: string): Promise<{
  intent: string;
  confidence: number;
  components: Token[];
}> {
  try {
    // Get expanded description from Hugging Face
    const expandedDescription = await expandUiDescription(input);
    
    if (mlConfig.debug) {
      console.log('Expanded description:', expandedDescription);
    }
    
    // Parse the description into UI components
    const components = parseExpandedDescription(expandedDescription);
    
    // Extract the intent from the first few components
    const headerComponent = components.find(comp => comp.type === 'header');
    let intent = 'Generic Page';
    
    if (headerComponent) {
      // Extract intent from header
      const headerText = headerComponent.value.toLowerCase();
      if (headerText.includes('login')) intent = 'Login Page';
      else if (headerText.includes('sign up') || headerText.includes('register')) intent = 'Sign Up Page';
      else if (headerText.includes('contact')) intent = 'Contact Page';
      else if (headerText.includes('dashboard')) intent = 'Dashboard';
      else if (headerText.includes('product')) intent = 'Product Page';
      else if (headerText.includes('checkout')) intent = 'Checkout Page';
      else {
        // Try to extract from the input
        const cleanInput = input.toLowerCase().trim();
        if (cleanInput.includes('login')) intent = 'Login Page';
        else if (cleanInput.includes('sign up') || cleanInput.includes('register')) intent = 'Sign Up Page';
        else if (cleanInput.includes('contact')) intent = 'Contact Page';
        else if (cleanInput.includes('dashboard')) intent = 'Dashboard';
        else if (cleanInput.includes('product')) intent = 'Product Page';
        else if (cleanInput.includes('checkout')) intent = 'Checkout Page';
        else intent = input.charAt(0).toUpperCase() + input.slice(1) + ' Page';
      }
    }
    
    return {
      intent,
      confidence: 0.9, // We assume high confidence since we're using a sophisticated model
      components
    };
  } catch (error) {
    if (mlConfig.debug) {
      console.error('Error processing with Hugging Face:', error);
    }
    
    // Fall back to a simple response
    return {
      intent: 'Generic Page',
      confidence: 0.5,
      components: [
        { type: 'container', value: 'page', position: 0 },
        { type: 'header', value: `header that says ${input.charAt(0).toUpperCase() + input.slice(1)}`, position: 1 },
        { type: 'text', value: `content for ${input}`, position: 2 }
      ]
    };
  }
}

// Made with Bob
