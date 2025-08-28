import React from 'react';
import styled from 'styled-components';
import Layout from '../components/layout/Layout';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Section = styled.section`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  margin-bottom: 1rem;
  font-size: 1.5rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.5rem;
`;

const ExampleBox = styled.div`
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.25rem;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const DocsPage: React.FC = () => {
  return (
    <Layout title="UI Generator - Documentation">
      <Container>
        <h1>UI Generator Documentation</h1>
        <p>
          This tool allows you to generate UI components by describing them in plain English.
          Simply enter a description of the UI you want to create, and the tool will generate
          the corresponding HTML, CSS, and JavaScript code.
        </p>

        <Section>
          <SectionTitle>How to Use</SectionTitle>
          <ol>
            <li>Enter a description of the UI you want to create in the text input area.</li>
            <li>Click the "Generate UI" button to generate the UI components.</li>
            <li>View the live preview of the generated UI.</li>
            <li>Edit the generated code if needed.</li>
            <li>Download the HTML, CSS, and JavaScript files.</li>
          </ol>
        </Section>

        <Section>
          <SectionTitle>Supported Components</SectionTitle>
          <p>The following components are currently supported:</p>
          <ul>
            <li><strong>Page/Container</strong>: A container for other components.</li>
            <li><strong>Header</strong>: A header section with a title.</li>
            <li><strong>Button</strong>: A clickable button with different variants (default, primary, secondary, danger).</li>
            <li><strong>Form</strong>: A form with input fields, checkboxes, and a submit button.</li>
            <li><strong>Input</strong>: Text input fields with labels.</li>
            <li><strong>Checkbox</strong>: Checkbox input with a label.</li>
          </ul>
        </Section>

        <Section>
          <SectionTitle>Example Descriptions</SectionTitle>
          <p>Here are some examples of UI descriptions you can try:</p>
          
          <ExampleBox>
            <strong>Example 1:</strong>
            <p>A page with a header that says "Welcome to my website" and a button that says "Get Started".</p>
          </ExampleBox>
          
          <ExampleBox>
            <strong>Example 2:</strong>
            <p>A form with an input field for email, an input field for password, and a submit button.</p>
          </ExampleBox>
          
          <ExampleBox>
            <strong>Example 3:</strong>
            <p>A page with a header titled "Contact Us" and a form with name, email, message fields and a submit button.</p>
          </ExampleBox>
        </Section>

        <Section>
          <SectionTitle>Tips for Better Results</SectionTitle>
          <ul>
            <li>Be specific about what text should appear in components (e.g., "a button that says Submit").</li>
            <li>Specify the type of input fields (e.g., "an input field for email").</li>
            <li>Use simple, clear language to describe the UI structure.</li>
            <li>Start with a container component like "a page" or "a section" for better organization.</li>
          </ul>
        </Section>
      </Container>
    </Layout>
  );
};

export default DocsPage;

// Made with Bob
