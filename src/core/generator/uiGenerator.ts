import { ComponentDefinition, ComponentMetadata } from '../../types';
import { tokenize } from '../parser/tokenizer';
import { matchPatterns } from '../parser/patternMatcher';
import { mapToComponents } from '../parser/componentMapper';
import { StyleTheme, AnimationType, AnimationTiming } from './animationStyles';

export interface UIGeneratorOptions {
  styleTheme?: StyleTheme;
  includeAnimations?: boolean;
  responsiveDesign?: boolean;
  darkMode?: boolean;
  customFonts?: string[];
}

const DEFAULT_OPTIONS: UIGeneratorOptions = {
  styleTheme: StyleTheme.MODERN,
  includeAnimations: true,
  responsiveDesign: true,
  darkMode: false,
  customFonts: ['Roboto', 'Open Sans']
};

export function generateUIFromText(text: string, options: UIGeneratorOptions = {}): ComponentDefinition[] {
  // Merge options with defaults
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options };
  
  // Step 1: Tokenize the input text
  const tokens = tokenize(text);
  
  // Step 2: Match patterns in the tokens
  const matches = matchPatterns(tokens);
  
  // Step 3: Map matches to component definitions
  const components = mapToComponents(matches);
  
  // Step 4: Apply styling and animation options to components
  return applyStyleAndAnimations(components, mergedOptions);
}

export function determineLayout(components: ComponentDefinition[]): string {
  // Determine the appropriate layout based on the components
  
  // Check if there's a form component
  const hasForm = components.some(comp => comp.type === 'form' || comp.type === 'validatedForm');
  
  // Check if there are multiple sections
  const hasSections = components.some(comp => comp.type === 'section' || comp.type === 'container');
  
  // Check if there's a navigation component
  const hasNavigation = components.some(comp => comp.type === 'navigation');
  
  // Check if there's a header and footer
  const hasHeader = components.some(comp => comp.type === 'header');
  const hasFooter = components.some(comp => comp.type === 'footer');
  
  // Determine layout based on component composition
  if (hasNavigation && hasHeader && hasFooter) {
    return 'full-page';
  } else if (hasForm) {
    return 'centered';
  } else if (hasSections) {
    return 'multi-section';
  } else {
    return 'stacked';
  }
}

// Helper function to apply styling and animations to components
function applyStyleAndAnimations(
  components: ComponentDefinition[],
  options: UIGeneratorOptions
): ComponentDefinition[] {
  return components.map(component => {
    // Clone the component to avoid mutating the original
    const enhancedComponent = { ...component };
    
    // Create metadata object if it doesn't exist
    const metadata: ComponentMetadata = enhancedComponent.metadata || {};
    
    // Add styling metadata
    metadata.styleTheme = options.styleTheme;
    metadata.hasAnimations = options.includeAnimations;
    metadata.isResponsive = options.responsiveDesign;
    metadata.hasDarkMode = options.darkMode;
    metadata.customFonts = options.customFonts;
    
    // Add animation metadata if animations are enabled
    if (options.includeAnimations) {
      // Get default animation for this component type
      let animationType = AnimationType.FADE_IN;
      let animationTiming = AnimationTiming.MEDIUM;
      
      // Customize animations based on component type
      switch (component.type) {
        case 'header':
          animationType = AnimationType.SLIDE_DOWN;
          break;
        case 'footer':
          animationType = AnimationType.SLIDE_UP;
          break;
        case 'button':
          animationType = AnimationType.ZOOM_IN;
          animationTiming = AnimationTiming.FAST;
          break;
        case 'card':
          animationType = AnimationType.SLIDE_UP;
          break;
        case 'image':
          animationType = AnimationType.ZOOM_IN;
          break;
        case 'navigation':
          animationType = AnimationType.SLIDE_LEFT;
          break;
        default:
          animationType = AnimationType.FADE_IN;
      }
      
      metadata.animation = {
        type: animationType,
        timing: animationTiming,
        delay: 200 * components.indexOf(component), // Stagger animations
        repeat: false,
        infinite: false
      };
    }
    
    // Assign the metadata to the enhanced component
    enhancedComponent.metadata = metadata;
    
    return enhancedComponent;
  });
}

// Made with Bob
