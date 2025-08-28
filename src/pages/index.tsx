import React, { useState } from 'react';
import styled from 'styled-components';
import Layout from '../components/layout/Layout';
import TextInput from '../components/input/TextInput';
import LivePreview from '../components/preview/LivePreview';
import CodeEditor from '../components/code/CodeEditor';
import { generateUIFromText } from '../core/generator/uiGenerator';
import { generateCode } from '../core/generator/codeGenerator';
import { ComponentDefinition, CodeOutput } from '../types';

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

const HomePage: React.FC = () => {
  const [components, setComponents] = useState<ComponentDefinition[]>([]);
  const [code, setCode] = useState<CodeOutput>({
    html: '<!-- Generated HTML will appear here -->',
    css: '/* Generated CSS will appear here */',
    js: '// Generated JavaScript will appear here'
  });
  
  const handleGenerate = (text: string) => {
    // Generate UI components from text description
    const generatedComponents = generateUIFromText(text);
    setComponents(generatedComponents);
    
    // Generate code from components
    const generatedCode = generateCode(generatedComponents);
    setCode(generatedCode);
  };
  
  const handleCodeChange = (updatedCode: CodeOutput) => {
    setCode(updatedCode);
    // In a more advanced implementation, we could parse the updated code
    // and regenerate the components to keep the preview in sync
  };
  
  return (
    <Layout title="UI Generator">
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

export default HomePage;

// Made with Bob
