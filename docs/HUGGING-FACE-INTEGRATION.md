# Hugging Face Integration for UI Generator

This document explains how to integrate the UI Generator with Hugging Face's transformer models to enhance the text-to-UI conversion capabilities.

## Overview

The UI Generator now includes integration with Hugging Face's Inference API, allowing it to use powerful transformer models like FLAN-T5 to better understand user intent from simple text inputs and generate more detailed UI components.

## Setup

### 1. Get a Hugging Face API Key

1. Create an account at [Hugging Face](https://huggingface.co/join)
2. Go to your [settings page](https://huggingface.co/settings/tokens)
3. Create a new API token with read access

### 2. Configure Environment Variables

Create a `.env` file in the root of your project:

```
HUGGING_FACE_API_KEY=your_api_key_here
```

### 3. Install Required Dependencies

```bash
npm install dotenv
```

## How It Works

The integration works as follows:

1. The user enters a simple text description (e.g., "login page")
2. The system sends this input to the Hugging Face API with a prompt to expand it into detailed UI components
3. The transformer model generates a detailed description of the UI elements
4. The system parses this description and converts it into UI component tokens
5. These tokens are then used to generate the actual UI

## Using the Integration

### Basic Usage

```typescript
import { processWithHuggingFace } from '../core/ml/huggingFaceIntegration';

// Process a simple user input
const result = await processWithHuggingFace('login page');

// Use the generated components
console.log(result.intent); // "Login Page"
console.log(result.components); // Array of UI component tokens
```

### Integration with Tokenizer

The integration is already set up in the tokenizer, which will automatically use the Hugging Face model when available:

```typescript
import { tokenize } from '../core/parser/tokenizer';

// The tokenizer will use Hugging Face if available
const tokens = tokenize('login page');
```

## Example

See `src/examples/huggingFaceExample.ts` for a complete example of using the Hugging Face integration.

## Supported Models

The integration is designed to work with text-to-text generation models. We recommend:

- `google/flan-t5-base` - Good balance of quality and speed
- `google/flan-t5-large` - Better quality but slower
- `google/flan-t5-small` - Faster but less detailed results

You can change the model by modifying the `MODEL_ID` constant in `huggingFaceIntegration.ts`.

## Fallback Mechanism

If the Hugging Face API is unavailable or returns an error, the system will fall back to using predefined templates and pattern matching to ensure the UI Generator continues to work even without internet connectivity.

## Customizing Prompts

You can customize the prompt sent to the model by modifying the `expandUiDescription` function in `huggingFaceIntegration.ts`. This allows you to tailor the model's output to better match your specific UI requirements.

## Performance Considerations

- API calls to external services add latency to the UI generation process
- Consider caching common responses to improve performance
- For production use, you may want to self-host the model using Hugging Face's Inference Endpoints

## Privacy and Security

- User inputs are sent to the Hugging Face API
- Ensure you have appropriate privacy policies in place
- Consider using a self-hosted model for sensitive applications