/**
 * Configuration for ML-based features in the UI Generator
 */

interface MLConfig {
  /**
   * Whether to use ML-based features
   */
  enabled: boolean;
  
  /**
   * Whether to use the Hugging Face API
   * Requires an API key to be set in the environment
   */
  useHuggingFace: boolean;
  
  /**
   * The model ID to use for Hugging Face API calls
   */
  huggingFaceModel: string;
  
  /**
   * Whether to use the local transformer model simulation
   * This is a fallback when Hugging Face API is not available
   */
  useLocalTransformer: boolean;
  
  /**
   * Whether to log ML operations for debugging
   */
  debug: boolean;
}

/**
 * Default configuration for ML features
 */
const mlConfig: MLConfig = {
  enabled: true,
  useHuggingFace: true,
  huggingFaceModel: 'google/flan-t5-base',
  useLocalTransformer: true,
  debug: false
};

export default mlConfig;

// Made with Bob
