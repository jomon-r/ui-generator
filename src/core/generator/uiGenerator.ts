import { ComponentDefinition } from '../../types';
import { tokenize } from '../parser/tokenizer';
import { matchPatterns } from '../parser/patternMatcher';
import { mapToComponents } from '../parser/componentMapper';

export function generateUIFromText(text: string): ComponentDefinition[] {
  // Step 1: Tokenize the input text
  const tokens = tokenize(text);
  
  // Step 2: Match patterns in the tokens
  const matches = matchPatterns(tokens);
  
  // Step 3: Map matches to component definitions
  const components = mapToComponents(matches);
  
  return components;
}

export function determineLayout(components: ComponentDefinition[]): string {
  // Determine the appropriate layout based on the components
  // For now, we'll use a simple stacked layout
  return 'stacked';
}

// Made with Bob
