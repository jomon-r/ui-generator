# UI Generator Project Structure

This document provides an overview of the project structure and how the different components interact with each other.

## Directory Structure

```
ui-generator/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── layout/         # Layout components
│   │   ├── input/          # Input components
│   │   ├── preview/        # Preview components
│   │   ├── code/           # Code editor components
│   │   └── ui-library/     # UI library components
│   │       ├── basic/      # Basic UI components (Button, etc.)
│   │       ├── forms/      # Form components (Input, Checkbox, etc.)
│   │       ├── navigation/ # Navigation components
│   │       └── layouts/    # Layout components
│   ├── core/               # Core functionality
│   │   ├── parser/         # Text parsing functionality
│   │   ├── generator/      # UI and code generation
│   │   └── utils/          # Utility functions
│   ├── pages/              # Next.js pages
│   ├── styles/             # Global styles
│   └── types/              # TypeScript type definitions
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Component Interaction

The UI Generator application follows this flow:

1. User enters a text description in the `TextInput` component
2. The text is processed by the `tokenizer`, `patternMatcher`, and `componentMapper` in the `core/parser` directory
3. The `uiGenerator` in the `core/generator` directory generates UI components based on the parsed text
4. The `LivePreview` component renders the generated UI components
5. The `codeGenerator` in the `core/generator` directory generates HTML, CSS, and JavaScript code
6. The `CodeEditor` component displays the generated code and allows the user to edit it
7. The user can download the generated code

## Key Components

### Core Components

- **tokenizer.ts**: Breaks down the text description into tokens
- **patternMatcher.ts**: Matches tokens to predefined patterns that correspond to UI components
- **componentMapper.ts**: Maps matched patterns to actual UI components
- **uiGenerator.ts**: Orchestrates the UI generation process
- **codeGenerator.ts**: Generates HTML, CSS, and JavaScript code from UI components

### UI Components

- **Layout.tsx**: Main layout component
- **TextInput.tsx**: Text input component for entering UI descriptions
- **LivePreview.tsx**: Renders the generated UI components
- **CodeEditor.tsx**: Displays and allows editing of the generated code
- **Button.tsx**: Button component
- **Input.tsx**: Input component
- **Checkbox.tsx**: Checkbox component
- **Form.tsx**: Form component

### Pages

- **index.tsx**: Main page that integrates all components
- **_app.tsx**: Next.js App component that includes global styles and theme
- **docs.tsx**: Documentation page

## Data Flow

```mermaid
graph TD
    A[User Input: Text Description] --> B[Tokenizer]
    B --> C[Pattern Matcher]
    C --> D[Component Mapper]
    D --> E[UI Generator]
    E --> F[Live Preview]
    E --> G[Code Generator]
    G --> H[Code Editor]
    H --> I[Download Code]
```

## Type Definitions

The main types used in the application are:

- **ComponentDefinition**: Represents a UI component with its properties and children
- **Token**: Represents a token extracted from the text description
- **PatternMatch**: Represents a match between tokens and a predefined pattern
- **CodeOutput**: Represents the generated HTML, CSS, and JavaScript code

## Styling

The application uses styled-components for styling. Global styles are defined in `styles/globals.css` and the theme is defined in `pages/_app.tsx`.