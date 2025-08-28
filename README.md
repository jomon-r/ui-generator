# UI Generator with ML-Enhanced Understanding

A powerful tool that converts text descriptions into functional UI components, now enhanced with machine learning capabilities for better understanding of user intent.

## Overview

The UI Generator allows users to describe the UI they want in plain text, and it automatically generates the corresponding HTML, CSS, and JavaScript code. With our new ML enhancements, the system can now understand simple inputs like "login page" and generate complete, detailed UI components.

## Features

- **Text-to-UI Conversion**: Convert natural language descriptions into functional UI components
- **ML-Enhanced Understanding**: Understand user intent from minimal descriptions
- **Multiple ML Approaches**:
  - Basic intent recognition for common page types
  - Local transformer model simulation for detailed component generation
  - Hugging Face API integration for state-of-the-art language understanding
- **Fallback Mechanisms**: Graceful degradation to pattern matching when ML is unavailable
- **Live Preview**: See your UI as you describe it
- **Code Export**: Download the generated HTML, CSS, and JavaScript
- **Component Library**: Pre-built components for common UI patterns
- **Customization**: Edit the generated code to fine-tune your UI

## Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ui-generator.git

# Navigate to the project directory
cd ui-generator

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Basic Usage

1. Enter a description of the UI you want in the text input area
2. The system will analyze your input and generate appropriate UI components
3. Preview the generated UI in the live preview area
4. Customize the code if needed
5. Export the final code for your project

### ML-Enhanced Input Examples

You can now use simple inputs like:

- "login page"
- "signup form"
- "contact us"
- "product details page"
- "checkout process"
- "dashboard"

The system will understand your intent and generate appropriate UI components with all necessary details.

## ML Integration

### Hugging Face API Integration

For the best results, you can connect to Hugging Face's Inference API:

1. Get an API key from [Hugging Face](https://huggingface.co/settings/tokens)
2. Create a `.env` file in the project root
3. Add your API key: `HUGGING_FACE_API_KEY=your_api_key_here`

### Configuration

You can configure the ML features in `src/core/ml/config.ts`:

```typescript
// Enable/disable all ML features
mlConfig.enabled = true;

// Enable/disable Hugging Face API
mlConfig.useHuggingFace = true;

// Change the model used
mlConfig.huggingFaceModel = 'google/flan-t5-base';

// Enable/disable local transformer simulation
mlConfig.useLocalTransformer = true;

// Enable debug logging
mlConfig.debug = false;
```

## Examples

Check out the example files to see how the ML integration works:

- `src/examples/huggingFaceExample.ts`: Demonstrates Hugging Face API integration
- `src/examples/mlComparisonExample.ts`: Compares different ML approaches

Run the examples with:

```bash
npx ts-node src/examples/huggingFaceExample.ts
npx ts-node src/examples/mlComparisonExample.ts
```

## Documentation

- [Hugging Face Integration](docs/HUGGING-FACE-INTEGRATION.md): Details on using the Hugging Face API
- [ML Approaches](docs/ML-APPROACHES.md): Explanation of the different ML techniques used
- [Component Library](docs/COMPONENT-LIBRARY.md): Available UI components and their usage

## Architecture

The UI Generator uses a pipeline architecture:

1. **Input Processing**: Parse and tokenize the user's text input
2. **ML Analysis**: Analyze the input using various ML approaches
3. **Component Generation**: Convert the analysis into UI component tokens
4. **Code Generation**: Generate HTML, CSS, and JavaScript from the component tokens
5. **Rendering**: Display the generated UI in the preview area

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.