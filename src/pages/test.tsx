import React, { useState } from 'react';
import styled from 'styled-components';
import Layout from '../components/layout/Layout';
import TextInput from '../components/input/TextInput';
import LivePreview from '../components/preview/LivePreview';
import CodeEditor from '../components/code/CodeEditor';
import { generateUIFromText } from '../core/generator/uiGenerator';
import { generateCode } from '../core/generator/codeGenerator';
import { ComponentDefinition, CodeOutput } from '../types';
import { getAllTestExamples } from '../core/utils/testExamples';

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  
  @media (min-width: 992px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Section = styled.section`
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const TestExampleCard = styled.div`
  border: 1px solid #e9ecef;
  border-radius: 0.25rem;
  padding: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f8f9fa;
  }
`;

const TestExampleTitle = styled.h3`
  margin-top: 0;
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
`;

const TestExampleDescription = styled.p`
  margin: 0;
  color: #6c757d;
`;

const TestPage: React.FC = () => {
  const [components, setComponents] = useState<ComponentDefinition[]>([]);
  const [code, setCode] = useState<CodeOutput>({
    html: '<!-- Generated HTML will appear here -->',
    css: '/* Generated CSS will appear here */',
    js: '// Generated JavaScript will appear here'
  });
  const [selectedExample, setSelectedExample] = useState<string | null>(null);
  
  const testExamples = getAllTestExamples();
  
  const handleExampleClick = (description: string) => {
    setSelectedExample(description);
    
    // Generate UI components from text description
    const generatedComponents = generateUIFromText(description);
    setComponents(generatedComponents);
    
    // Generate code from components
    const generatedCode = generateCode(generatedComponents);
    setCode(generatedCode);
  };
  
  const handleGenerate = (text: string) => {
    setSelectedExample(null);
    
    // Generate UI components from text description
    const generatedComponents = generateUIFromText(text);
    setComponents(generatedComponents);
    
    // Generate code from components
    const generatedCode = generateCode(generatedComponents);
    setCode(generatedCode);
  };
  
  const handleCodeChange = (updatedCode: CodeOutput) => {
    setCode(updatedCode);
  };
  
  return (
    <Layout title="UI Generator - Test Examples">
      <Section>
        <SectionTitle>Test Examples</SectionTitle>
        <p>Click on an example to generate the UI:</p>
        
        {testExamples.map((example, index) => (
          <TestExampleCard 
            key={index} 
            onClick={() => handleExampleClick(example.description)}
            style={{ 
              backgroundColor: selectedExample === example.description ? '#e9ecef' : 'transparent',
              borderColor: selectedExample === example.description ? '#007bff' : '#e9ecef'
            }}
          >
            <TestExampleTitle>{example.name}</TestExampleTitle>
            <TestExampleDescription>{example.description}</TestExampleDescription>
          </TestExampleCard>
        ))}
      </Section>
      
      <Section>
        <TextInput onGenerate={handleGenerate} />
      </Section>
      
      <Container>
        <Section>
          <SectionTitle>Preview</SectionTitle>
          <LivePreview components={components} />
        </Section>
        
        <Section>
          <SectionTitle>Code</SectionTitle>
          <CodeEditor code={code} onCodeChange={handleCodeChange} />
        </Section>
      </Container>
    </Layout>
  );
};

export default TestPage;

// Made with Bob
