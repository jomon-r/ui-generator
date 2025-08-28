# UI Generator

A tool that generates UI components from text descriptions. Simply describe the UI you want to create, and the tool will generate the corresponding HTML, CSS, and JavaScript code.

## Features

- Generate UI components from text descriptions
- Live preview of generated UI
- Edit generated code in real-time
- Download HTML, CSS, and JavaScript files
- Responsive design
- Documentation with examples

## Getting Started

### Prerequisites

- Node.js 14.x or higher
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/ui-generator.git
cd ui-generator
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## How to Use

1. Enter a description of the UI you want to create in the text input area.
2. Click the "Generate UI" button to generate the UI components.
3. View the live preview of the generated UI.
4. Edit the generated code if needed.
5. Download the HTML, CSS, and JavaScript files.

### Example Descriptions

- "A page with a header that says 'Welcome to my website' and a button that says 'Get Started'"
- "A form with an input field for email, an input field for password, and a submit button"
- "A page with a header titled 'Contact Us' and a form with name, email, message fields and a submit button"

## Project Structure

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
│   ├── core/               # Core functionality
│   │   ├── parser/         # Text parsing functionality
│   │   ├── generator/      # UI and code generation
│   │   └── utils/          # Utility functions
│   ├── pages/              # Next.js pages
│   ├── styles/             # Global styles
│   └── types/              # TypeScript type definitions
```

For more details on the project structure, see [project-structure.md](./project-structure.md).

## Documentation

For more detailed documentation, visit the [documentation page](http://localhost:3000/docs) when the application is running.

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [styled-components](https://styled-components.com/) - CSS-in-JS styling
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - Code editor

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.