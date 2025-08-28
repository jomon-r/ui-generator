import { PatternMatch, ComponentDefinition } from '../../types';
import { v4 as uuidv4 } from 'uuid';

export function mapToComponents(matches: PatternMatch[]): ComponentDefinition[] {
  const components: ComponentDefinition[] = [];
  
  // First, find container components (page, section, etc.)
  const containerMatches = matches.filter(m => 
    ['Page', 'Section', 'Container'].includes(m.componentType)
  );
  
  if (containerMatches.length > 0) {
    // Create container components
    containerMatches.forEach(match => {
      const container: ComponentDefinition = {
        type: match.componentType,
        props: match.props,
        children: [],
        id: uuidv4()
      };
      
      // Add non-container components as children
      const childMatches = matches.filter(m => 
        !['Page', 'Section', 'Container'].includes(m.componentType)
      );
      
      childMatches.forEach(childMatch => {
        container.children!.push({
          type: childMatch.componentType,
          props: childMatch.props,
          id: uuidv4()
        });
      });
      
      components.push(container);
    });
  } else {
    // If no containers, just add all components at the root level
    matches.forEach(match => {
      components.push({
        type: match.componentType,
        props: match.props,
        id: uuidv4()
      });
    });
  }
  
  return components;
}

// Made with Bob
