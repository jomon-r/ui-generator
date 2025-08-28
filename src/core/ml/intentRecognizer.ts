import { Token } from '../../types';
import mlConfig from './envConfig';

// Simple ML-based intent recognition for UI generation
// This is a simplified version that could be replaced with a more sophisticated model in production

interface Intent {
  type: string;
  confidence: number;
  components: Token[];
}

// Training data - simple examples of user inputs and their corresponding intents
const trainingData = [
  {
    input: ['login', 'login page', 'signin', 'sign in', 'login form', 'user login'],
    intent: 'login'
  },
  {
    input: ['signup', 'sign up', 'register', 'registration', 'create account', 'new account'],
    intent: 'signup'
  },
  {
    input: ['contact', 'contact us', 'contact form', 'get in touch', 'reach out', 'send message'],
    intent: 'contact'
  },
  {
    input: ['home', 'landing', 'main page', 'front page', 'welcome page', 'homepage'],
    intent: 'landing'
  },
  {
    input: ['about', 'about us', 'company info', 'who we are', 'our story', 'team'],
    intent: 'about'
  },
  {
    input: ['product', 'item', 'product page', 'product details', 'buy product', 'item details'],
    intent: 'product'
  },
  {
    input: ['checkout', 'payment', 'pay', 'purchase', 'buy now', 'complete order'],
    intent: 'checkout'
  },
  {
    input: ['dashboard', 'admin', 'overview', 'stats', 'analytics', 'control panel'],
    intent: 'dashboard'
  },
  {
    input: ['settings', 'preferences', 'options', 'configuration', 'account settings', 'profile settings'],
    intent: 'settings'
  },
  {
    input: ['profile', 'user profile', 'my account', 'account page', 'personal info', 'my details'],
    intent: 'profile'
  },
  {
    input: ['shop', 'store', 'products', 'catalog', 'browse products', 'items for sale'],
    intent: 'shop'
  },
  {
    input: ['blog', 'articles', 'posts', 'news', 'updates', 'blog posts'],
    intent: 'blog'
  },
  {
    input: ['faq', 'help', 'support', 'questions', 'answers', 'common questions'],
    intent: 'faq'
  },
  {
    input: ['gallery', 'photos', 'images', 'pictures', 'portfolio', 'showcase'],
    intent: 'gallery'
  },
  {
    input: ['pricing', 'plans', 'subscription', 'packages', 'tiers', 'price plans'],
    intent: 'pricing'
  },
  {
    input: ['testimonials', 'reviews', 'feedback', 'customer stories', 'what people say', 'ratings'],
    intent: 'testimonials'
  },
  {
    input: ['team', 'our team', 'staff', 'employees', 'meet the team', 'our people'],
    intent: 'team'
  },
  {
    input: ['features', 'services', 'what we offer', 'capabilities', 'our services', 'offerings'],
    intent: 'features'
  }
];

// Simple text similarity function using Jaccard similarity
function calculateSimilarity(text1: string, text2: string): number {
  const set1 = new Set<string>(text1.toLowerCase().split(/\s+/));
  const set2 = new Set<string>(text2.toLowerCase().split(/\s+/));
  
  // Calculate intersection without using spread operator
  let intersectionSize = 0;
  set1.forEach(item => {
    if (set2.has(item)) {
      intersectionSize++;
    }
  });
  
  // Calculate union without using spread operator
  const unionSize = set1.size + set2.size - intersectionSize;
  
  return intersectionSize / unionSize;
}

// Function to recognize intent from user input
export function recognizeIntent(input: string): Intent | null {
  // Skip if intent recognition is disabled in config
  if (!mlConfig.enabled) {
    if (mlConfig.debug) {
      console.log('Intent recognition is disabled in config');
    }
    return null;
  }
  
  try {
    const cleanInput = input.toLowerCase().trim();
    
    // Direct match for very simple inputs
    for (const data of trainingData) {
      if (data.input.includes(cleanInput)) {
        if (mlConfig.debug) {
          console.log(`Direct match found for "${cleanInput}": ${data.intent}`);
        }
        
        return {
          type: data.intent,
          confidence: 1.0,
          components: generateComponentsForIntent(data.intent)
        };
      }
    }
    
    // Calculate similarity scores for more complex inputs
    const scores: { intent: string; score: number }[] = [];
    
    for (const data of trainingData) {
      for (const example of data.input) {
        const similarity = calculateSimilarity(cleanInput, example);
        scores.push({
          intent: data.intent,
          score: similarity
        });
      }
    }
    
    // Find the highest scoring intent
    scores.sort((a, b) => b.score - a.score);
    
    // If we have a reasonable match (similarity > 0.2)
    if (scores.length > 0 && scores[0].score > 0.2) {
      if (mlConfig.debug) {
        console.log(`Similarity match found for "${cleanInput}": ${scores[0].intent} (score: ${scores[0].score.toFixed(2)})`);
      }
      
      return {
        type: scores[0].intent,
        confidence: scores[0].score,
        components: generateComponentsForIntent(scores[0].intent)
      };
    }
    
    // Try to extract keywords that might indicate intent
    const keywords = extractKeywords(cleanInput);
    if (keywords.length > 0) {
      // Find intents that match these keywords
      const keywordScores: { intent: string; score: number }[] = [];
      
      for (const data of trainingData) {
        let matchScore = 0;
        for (const keyword of keywords) {
          for (const example of data.input) {
            if (example.includes(keyword)) {
              matchScore += 1;
            }
          }
        }
        
        if (matchScore > 0) {
          keywordScores.push({
            intent: data.intent,
            score: matchScore / keywords.length
          });
        }
      }
      
      keywordScores.sort((a, b) => b.score - a.score);
      
      if (keywordScores.length > 0 && keywordScores[0].score > 0.3) {
        if (mlConfig.debug) {
          console.log(`Keyword match found for "${cleanInput}": ${keywordScores[0].intent} (score: ${keywordScores[0].score.toFixed(2)})`);
        }
        
        return {
          type: keywordScores[0].intent,
          confidence: keywordScores[0].score,
          components: generateComponentsForIntent(keywordScores[0].intent)
        };
      }
    }
    
    // No clear intent found
    if (mlConfig.debug) {
      console.log(`No intent recognized for "${cleanInput}"`);
    }
    
    return null;
  } catch (error) {
    if (mlConfig.debug) {
      console.error('Error in intent recognition:', error);
    }
    return null;
  }
}

// Extract potentially meaningful keywords from input
function extractKeywords(input: string): string[] {
  const stopWords = ['a', 'an', 'the', 'and', 'or', 'but', 'for', 'with', 'in', 'on', 'at', 'to', 'of', 'by', 'page'];
  const words = input.toLowerCase().split(/\s+/);
  return words.filter(word => !stopWords.includes(word) && word.length > 2);
}

// Generate appropriate components based on recognized intent
function generateComponentsForIntent(intent: string): Token[] {
  switch (intent) {
    case 'login':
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
      
    case 'signup':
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
      
    case 'contact':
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
      
    case 'landing':
      return [
        { type: 'container', value: 'page with hero section', position: 0 },
        { type: 'header', value: 'large header that says Welcome to Our Platform', position: 1 },
        { type: 'text', value: 'subheading with compelling value proposition', position: 2 },
        { type: 'button', value: 'primary call-to-action button that says Get Started', position: 3 },
        { type: 'button', value: 'secondary button that says Learn More', position: 4 },
        { type: 'image', value: 'hero image showing the product in use', position: 5 },
        { type: 'section', value: 'features section with three feature cards', position: 6 },
        { type: 'section', value: 'testimonials section with customer quotes', position: 7 },
        { type: 'section', value: 'call to action section with email signup form', position: 8 }
      ];
      
    case 'about':
      return [
        { type: 'container', value: 'page with sections', position: 0 },
        { type: 'header', value: 'header that says About Us', position: 1 },
        { type: 'text', value: 'paragraph with company mission statement', position: 2 },
        { type: 'image', value: 'company or team image', position: 3 },
        { type: 'section', value: 'section with company history timeline', position: 4 },
        { type: 'section', value: 'section with team member profiles', position: 5 },
        { type: 'section', value: 'section with company values', position: 6 },
        { type: 'section', value: 'section with office locations', position: 7 },
        { type: 'button', value: 'button that says Join Our Team', position: 8 }
      ];
      
    case 'product':
      return [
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
      ];
      
    case 'checkout':
      return [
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
      ];
      
    case 'dashboard':
      return [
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
      ];
      
    case 'settings':
      return [
        { type: 'container', value: 'page with tabs layout', position: 0 },
        { type: 'header', value: 'header that says Settings', position: 1 },
        { type: 'tabs', value: 'tabs with sections for different settings', position: 2 },
        { type: 'validatedForm', value: 'form with various settings fields', position: 3 },
        { type: 'button', value: 'button that says Save Changes', position: 4 }
      ];
      
    case 'profile':
      return [
        { type: 'container', value: 'page with profile layout', position: 0 },
        { type: 'header', value: 'header that says Profile', position: 1 },
        { type: 'image', value: 'profile picture with upload option', position: 2 },
        { type: 'text', value: 'user information display', position: 3 },
        { type: 'validatedForm', value: 'form with profile fields', position: 4 },
        { type: 'button', value: 'button that says Update Profile', position: 5 }
      ];
      
    case 'shop':
      return [
        { type: 'container', value: 'page with grid layout', position: 0 },
        { type: 'header', value: 'header that says Shop', position: 1 },
        { type: 'filter', value: 'filter sidebar with product categories and price range', position: 2 },
        { type: 'card', value: 'product card with image, title, price, and add to cart button', position: 3 },
        { type: 'card', value: 'product card with image, title, price, and add to cart button', position: 4 },
        { type: 'card', value: 'product card with image, title, price, and add to cart button', position: 5 },
        { type: 'pagination', value: 'pagination controls for browsing more products', position: 6 }
      ];
      
    case 'blog':
      return [
        { type: 'container', value: 'page with blog layout', position: 0 },
        { type: 'header', value: 'header that says Blog', position: 1 },
        { type: 'card', value: 'blog post card with featured image, title, excerpt, and read more link', position: 2 },
        { type: 'card', value: 'blog post card with featured image, title, excerpt, and read more link', position: 3 },
        { type: 'card', value: 'blog post card with featured image, title, excerpt, and read more link', position: 4 },
        { type: 'sidebar', value: 'sidebar with categories, recent posts, and tags', position: 5 }
      ];
      
    case 'faq':
      return [
        { type: 'container', value: 'page with FAQ layout', position: 0 },
        { type: 'header', value: 'header that says Frequently Asked Questions', position: 1 },
        { type: 'text', value: 'introductory text explaining the FAQ section', position: 2 },
        { type: 'accordion', value: 'accordion with question "What is your return policy?" and detailed answer', position: 3 },
        { type: 'accordion', value: 'accordion with question "How do I track my order?" and detailed answer', position: 4 },
        { type: 'accordion', value: 'accordion with question "Do you ship internationally?" and detailed answer', position: 5 },
        { type: 'button', value: 'button that says Contact Support', position: 6 }
      ];
      
    case 'gallery':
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
      
    case 'pricing':
      return [
        { type: 'container', value: 'page with pricing layout', position: 0 },
        { type: 'header', value: 'header that says Pricing', position: 1 },
        { type: 'text', value: 'subheading explaining the pricing options', position: 2 },
        { type: 'card', value: 'pricing plan card for Basic tier with features and price', position: 3 },
        { type: 'card', value: 'pricing plan card for Pro tier with features and price', position: 4 },
        { type: 'card', value: 'pricing plan card for Enterprise tier with features and price', position: 5 },
        { type: 'text', value: 'text explaining money-back guarantee or terms', position: 6 },
        { type: 'button', value: 'button that says Contact Sales', position: 7 }
      ];
      
    case 'testimonials':
      return [
        { type: 'container', value: 'page with testimonials layout', position: 0 },
        { type: 'header', value: 'header that says Testimonials', position: 1 },
        { type: 'text', value: 'subheading about customer satisfaction', position: 2 },
        { type: 'card', value: 'testimonial card with customer quote, name, and photo', position: 3 },
        { type: 'card', value: 'testimonial card with customer quote, name, and photo', position: 4 },
        { type: 'card', value: 'testimonial card with customer quote, name, and photo', position: 5 },
        { type: 'button', value: 'button that says View More', position: 6 }
      ];
      
    case 'team':
      return [
        { type: 'container', value: 'page with team layout', position: 0 },
        { type: 'header', value: 'header that says Our Team', position: 1 },
        { type: 'text', value: 'paragraph about the team and company culture', position: 2 },
        { type: 'card', value: 'team member card with photo, name, position, and bio', position: 3 },
        { type: 'card', value: 'team member card with photo, name, position, and bio', position: 4 },
        { type: 'card', value: 'team member card with photo, name, position, and bio', position: 5 },
        { type: 'button', value: 'button that says Join Our Team', position: 6 }
      ];
      
    case 'features':
      return [
        { type: 'container', value: 'page with features layout', position: 0 },
        { type: 'header', value: 'header that says Our Features', position: 1 },
        { type: 'text', value: 'subheading explaining the product capabilities', position: 2 },
        { type: 'card', value: 'feature card with icon, title, and description', position: 3 },
        { type: 'card', value: 'feature card with icon, title, and description', position: 4 },
        { type: 'card', value: 'feature card with icon, title, and description', position: 5 },
        { type: 'button', value: 'button that says Learn More', position: 6 }
      ];
      
    default:
      return [
        { type: 'container', value: 'page', position: 0 },
        { type: 'header', value: 'header that says ' + intent.charAt(0).toUpperCase() + intent.slice(1), position: 1 },
        { type: 'text', value: 'content for ' + intent, position: 2 }
      ];
  }
}

// Made with Bob
