import { tokenize, tokenizeAsync } from '../core/parser/tokenizer';
import { recognizeIntent } from '../core/ml/intentRecognizer';
import { analyzeUserInputSync } from '../core/ml/transformerModel';
import { processWithHuggingFace } from '../core/ml/huggingFaceIntegration';
import mlConfig from '../core/ml/config';

/**
 * Example comparing different ML approaches for UI generation
 * 
 * To run this example:
 * 1. Set your HUGGING_FACE_API_KEY in .env file (optional)
 * 2. Run with: npx ts-node src/examples/mlComparisonExample.ts
 */
async function runMLComparisonExample() {
  console.log('UI Generator - ML Approach Comparison');
  console.log('=====================================');
  
  // Enable debug mode to see detailed logs
  mlConfig.debug = true;
  
  // Example inputs to test
  const examples = [
    'login page',
    'signup form',
    'contact us',
    'product details page',
    'checkout process',
    'dashboard'
  ];
  
  // Process each example with different approaches
  for (const example of examples) {
    console.log(`\nProcessing input: "${example}"`);
    console.log('---------------------------------------------');
    
    try {
      // 1. Basic intent recognition
      console.log('\n1. BASIC INTENT RECOGNITION:');
      const intentResult = recognizeIntent(example);
      if (intentResult) {
        console.log(`  Intent: ${intentResult.type}`);
        console.log(`  Confidence: ${intentResult.confidence.toFixed(2)}`);
        console.log(`  Components: ${intentResult.components.length}`);
      } else {
        console.log('  No intent recognized');
      }
      
      // 2. Local transformer model
      console.log('\n2. LOCAL TRANSFORMER MODEL:');
      const transformerResult = analyzeUserInputSync(example);
      if (transformerResult) {
        console.log(`  Intent: ${transformerResult.intent}`);
        console.log(`  Confidence: ${transformerResult.confidence.toFixed(2)}`);
        console.log(`  Components: ${transformerResult.components.length}`);
      } else {
        console.log('  No result from transformer model');
      }
      
      // 3. Hugging Face API (if enabled)
      if (mlConfig.useHuggingFace) {
        console.log('\n3. HUGGING FACE API:');
        try {
          const huggingFaceResult = await processWithHuggingFace(example);
          console.log(`  Intent: ${huggingFaceResult.intent}`);
          console.log(`  Confidence: ${huggingFaceResult.confidence.toFixed(2)}`);
          console.log(`  Components: ${huggingFaceResult.components.length}`);
        } catch (error) {
          console.log('  Error or API key not configured');
        }
      }
      
      // 4. Integrated approach (synchronous)
      console.log('\n4. INTEGRATED APPROACH (SYNC):');
      const syncTokens = tokenize(example);
      console.log(`  Generated ${syncTokens.length} components`);
      console.log(`  First component: [${syncTokens[0]?.type}] ${syncTokens[0]?.value.substring(0, 40)}...`);
      
      // 5. Integrated approach (asynchronous)
      console.log('\n5. INTEGRATED APPROACH (ASYNC):');
      const asyncTokens = await tokenizeAsync(example);
      console.log(`  Generated ${asyncTokens.length} components`);
      console.log(`  First component: [${asyncTokens[0]?.type}] ${asyncTokens[0]?.value.substring(0, 40)}...`);
      
    } catch (error) {
      console.error(`Error processing "${example}":`, error);
    }
  }
  
  // Reset debug mode
  mlConfig.debug = false;
}

// Run the example
runMLComparisonExample().catch(console.error);

// Made with Bob
