import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Layout from '../components/layout/Layout';
import TextInput from '../components/input/TextInput';
import LivePreview from '../components/preview/LivePreview';
import FixedCodeEditor from '../components/code/FixedCodeEditor';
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

const StatusBar = styled.div`
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 0.25rem;
  padding: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: #6c757d;
`;

const FixedHomePage: React.FC = () => {
  const [components, setComponents] = useState<ComponentDefinition[]>([]);
  const [code, setCode] = useState<CodeOutput>({
    html: '<!-- Generated HTML will appear here -->',
    css: '/* Generated CSS will appear here */',
    js: '// Generated JavaScript will appear here'
  });
  const [lastGenerated, setLastGenerated] = useState<Date | null>(null);
  const [inputText, setInputText] = useState<string>('');
  
  const handleGenerate = (text: string) => {
    setInputText(text);
    
    // Generate UI components from text description
    const generatedComponents = generateUIFromText(text);
    setComponents(generatedComponents);
    
    // Generate code from components
    // Need to convert ComponentDefinition[] to Token[] for code generation
    // This is a workaround for the type mismatch
    const tokensForCodeGen = generatedComponents.map(comp => ({
      type: comp.type,
      value: JSON.stringify(comp.props),
      position: parseInt(comp.id) || 0
    }));
    const generatedCode = generateCode(tokensForCodeGen);
    
    // Log the generated code to console for debugging
    console.log('Generated code:', generatedCode);
    
    // Update state with the new code
    setCode({...generatedCode});
    
    // Update last generated timestamp
    setLastGenerated(new Date());
  };
  
  const handleCodeChange = (updatedCode: CodeOutput) => {
    setCode(updatedCode);
    // In a more advanced implementation, we could parse the updated code
    // and regenerate the components to keep the preview in sync
  };
  
  return (
    <Layout title="UI Generator (Fixed)">
      <Section>
        <TextInput onGenerate={handleGenerate} />
      </Section>
      
      {lastGenerated && (
        <StatusBar>
          Last generated: {lastGenerated.toLocaleTimeString()} | 
          Input: "{inputText.length > 50 ? inputText.substring(0, 50) + '...' : inputText}"
        </StatusBar>
      )}
      
      <Container>
        <Section>
          <SectionTitle>Preview</SectionTitle>
          <LivePreview components={components} />
        </Section>
        
        <Section>
          <SectionTitle>Code</SectionTitle>
          <FixedCodeEditor code={code} onCodeChange={handleCodeChange} />
        </Section>
      </Container>
    </Layout>
  );
};

export default FixedHomePage;

// Made with Bob