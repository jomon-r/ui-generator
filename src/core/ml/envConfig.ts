/**
 * Environment configuration loader for ML features
 * Loads configuration from .env file or environment variables
 */

import mlConfig from './config';

// Try to load environment variables
// In a real application, you would use dotenv or a similar library
function loadEnvironmentConfig() {
  try {
    // Check if we're in a Node.js environment
    if (typeof process !== 'undefined' && process.env) {
      // Override default config with environment variables if they exist
      if (process.env.ML_ENABLED !== undefined) {
        mlConfig.enabled = process.env.ML_ENABLED === 'true';
      }
      
      if (process.env.USE_HUGGING_FACE !== undefined) {
        mlConfig.useHuggingFace = process.env.USE_HUGGING_FACE === 'true';
      }
      
      if (process.env.USE_LOCAL_TRANSFORMER !== undefined) {
        mlConfig.useLocalTransformer = process.env.USE_LOCAL_TRANSFORMER === 'true';
      }
      
      if (process.env.ML_DEBUG !== undefined) {
        mlConfig.debug = process.env.ML_DEBUG === 'true';
      }
      
      if (process.env.HUGGING_FACE_MODEL) {
        mlConfig.huggingFaceModel = process.env.HUGGING_FACE_MODEL;
      }
      
      // Log configuration if debug is enabled
      if (mlConfig.debug) {
        console.log('ML Configuration loaded from environment:', mlConfig);
      }
    }
  } catch (error) {
    console.error('Error loading environment configuration:', error);
  }
}

// Load configuration when this module is imported
loadEnvironmentConfig();

// Export the config for use in other modules
export default mlConfig;

// Made with Bob
