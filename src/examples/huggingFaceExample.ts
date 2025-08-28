import { processWithHuggingFace } from '../core/ml/huggingFaceIntegration';

/**
 * Example of using the Hugging Face integration to generate UI components
 * 
 * To run this example:
 * 1. Set your HUGGING_FACE_API_KEY in .env file
 * 2. Run with: npx ts-node src/examples/huggingFaceExample.ts
 */
async function runHuggingFaceExample() {
  console.log('UI Generator - Hugging Face Integration Example');
  console.log('=============================================');
  
  // Example inputs to test
  const examples = [
    'login page',
    'signup form',
    'contact us',
    'product details page',
    'checkout process',
    'dashboard'
  ];
  
  // Process each example
  for (const example of examples) {
    console.log(`\nProcessing input: "${example}"`);
    console.log('---------------------------------------------');
    
    try {
      // Process the input with Hugging Face
      const result = await processWithHuggingFace(example);
      
      // Display the results
      console.log(`Recognized Intent: ${result.intent}`);
      console.log(`Confidence: ${result.confidence.toFixed(2)}`);
      console.log(`Generated ${result.components.length} UI components:`);
      
      // Show the components
      result.components.forEach((component, index) => {
        console.log(`  ${index + 1}. [${component.type}] ${component.value.substring(0, 60)}${component.value.length > 60 ? '...' : ''}`);
      });
    } catch (error) {
      console.error(`Error processing "${example}":`, error);
    }
  }
}

// Run the example
runHuggingFaceExample().catch(console.error);

// Made with Bob
