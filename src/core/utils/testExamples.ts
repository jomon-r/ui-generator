/**
 * Test examples for the UI Generator
 * 
 * This file contains example text descriptions that can be used to test the UI Generator.
 * Each example demonstrates a different aspect of the UI generation capabilities.
 */

export const testExamples = [
  {
    name: 'Simple Page with Header and Button',
    description: 'A page with a header that says "Welcome to my website" and a button that says "Get Started".',
    expectedComponents: ['Page', 'Header', 'Button'],
  },
  {
    name: 'Login Form',
    description: 'A form with an input field for email, an input field for password, and a submit button.',
    expectedComponents: ['Form', 'Input', 'Input', 'Button'],
  },
  {
    name: 'Contact Form',
    description: 'A page with a header titled "Contact Us" and a form with name, email, message fields and a submit button.',
    expectedComponents: ['Page', 'Header', 'Form', 'Input', 'Input', 'Input', 'Button'],
  },
  {
    name: 'Product Card',
    description: 'A card with an image, a heading that says "Product Name", a paragraph of text for the description, and a "Buy Now" button.',
    expectedComponents: ['Card', 'Image', 'Heading', 'Text', 'Button'],
  },
  {
    name: 'Navigation Bar',
    description: 'A navigation bar with a logo on the left and links for Home, About, Services, and Contact on the right.',
    expectedComponents: ['Navbar', 'Logo', 'Link', 'Link', 'Link', 'Link'],
  },
  {
    name: 'Footer',
    description: 'A footer with copyright text, social media links, and a newsletter signup form with an email input and a subscribe button.',
    expectedComponents: ['Footer', 'Text', 'Link', 'Link', 'Link', 'Form', 'Input', 'Button'],
  },
  {
    name: 'Dashboard Layout',
    description: 'A dashboard with a sidebar on the left containing navigation links, and a main content area with a header, some statistics cards, and a data table.',
    expectedComponents: ['Dashboard', 'Sidebar', 'Link', 'Link', 'Link', 'Header', 'Card', 'Card', 'Card', 'Table'],
  },
  {
    name: 'Blog Post',
    description: 'A blog post with a header image, a title, an author name with avatar, a publication date, and paragraphs of content.',
    expectedComponents: ['Article', 'Image', 'Heading', 'Author', 'Date', 'Text'],
  },
];

/**
 * Function to run a test example
 * @param index The index of the test example to run
 * @returns The test example
 */
export function getTestExample(index: number) {
  if (index < 0 || index >= testExamples.length) {
    throw new Error(`Test example index out of range: ${index}`);
  }
  return testExamples[index];
}

/**
 * Function to get all test examples
 * @returns All test examples
 */
export function getAllTestExamples() {
  return testExamples;
}

// Made with Bob
