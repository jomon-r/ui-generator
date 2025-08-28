import { generateUIFromText } from '../core/generator/uiGenerator';
import { generateCode } from '../core/generator/codeGenerator';
import { StyleTheme, AnimationType } from '../core/generator/animationStyles';
import fs from 'fs';
import path from 'path';

/**
 * This test file demonstrates the animation and styling system
 * by generating UI components with different animation and style options
 */

// Test different style themes
function testStyleThemes() {
  const input = "Create a page with a header that says Welcome, a form with email field labeled Email and password field labeled Password, and a submit button that says Login";
  
  // Generate UI with different themes
  const themes = [
    StyleTheme.MODERN,
    StyleTheme.MINIMAL,
    StyleTheme.COLORFUL,
    StyleTheme.DARK,
    StyleTheme.GRADIENT,
    StyleTheme.NEUMORPHIC,
    StyleTheme.GLASSMORPHIC,
    StyleTheme.RETRO,
    StyleTheme.ELEGANT
  ];
  
  themes.forEach(theme => {
    console.log(`Generating UI with ${theme} theme...`);
    
    // Generate UI components
    const components = generateUIFromText(input, {
      styleTheme: theme,
      includeAnimations: true
    });
    
    // Generate code from components
    const code = generateCode(components.map(comp => ({
      type: comp.type,
      value: JSON.stringify(comp.props),
      position: 0
    })), {
      styleTheme: theme,
      includeAnimations: true
    });
    
    // Save the generated code to files
    const outputDir = path.join(__dirname, '..', '..', 'output', theme);
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    fs.writeFileSync(path.join(outputDir, 'index.html'), code.html);
    fs.writeFileSync(path.join(outputDir, 'styles.css'), code.css);
    fs.writeFileSync(path.join(outputDir, 'script.js'), code.js);
    
    console.log(`Generated files saved to ${outputDir}`);
  });
}

// Test different animation types
function testAnimationTypes() {
  const input = "Create a card with title Card Title and content This is a card with animations";
  
  // Generate UI with different animation types
  const animations = [
    AnimationType.FADE_IN,
    AnimationType.SLIDE_UP,
    AnimationType.SLIDE_DOWN,
    AnimationType.ZOOM_IN,
    AnimationType.BOUNCE,
    AnimationType.PULSE,
    AnimationType.FLIP,
    AnimationType.ROTATE
  ];
  
  animations.forEach(animation => {
    console.log(`Generating UI with ${animation} animation...`);
    
    // Generate UI components with custom animation
    const components = generateUIFromText(input, {
      includeAnimations: true,
      styleTheme: StyleTheme.MODERN
    });
    
    // Override the animation type for demonstration
    if (components[0].metadata && components[0].metadata.animation) {
      components[0].metadata.animation.type = animation;
    }
    
    // Generate code from components
    const code = generateCode(components.map(comp => ({
      type: comp.type,
      value: JSON.stringify(comp.props),
      position: 0
    })), {
      includeAnimations: true,
      styleTheme: StyleTheme.MODERN
    });
    
    // Save the generated code to files
    const outputDir = path.join(__dirname, '..', '..', 'output', 'animations', animation);
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    fs.writeFileSync(path.join(outputDir, 'index.html'), code.html);
    fs.writeFileSync(path.join(outputDir, 'styles.css'), code.css);
    fs.writeFileSync(path.join(outputDir, 'script.js'), code.js);
    
    console.log(`Generated files saved to ${outputDir}`);
  });
}

// Run the tests
console.log("Testing Animation and Styling System");
console.log("===================================");

testStyleThemes();
testAnimationTypes();

console.log("===================================");
console.log("Animation and Styling Tests Completed");

// Made with Bob
