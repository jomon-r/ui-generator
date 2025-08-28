import React, { useState } from 'react';
import styled from 'styled-components';

const InputContainer = styled.div`
  margin-bottom: 1rem;
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  min-height: 150px;
  padding: 0.75rem;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  font-family: inherit;
  font-size: 1rem;
  resize: vertical;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  
  &:hover {
    background-color: #0069d9;
  }
`;

interface TextInputProps {
  onGenerate: (text: string) => void;
}

const TextInput: React.FC<TextInputProps> = ({ onGenerate }) => {
  const [inputText, setInputText] = useState<string>('');
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
  };
  
  const handleGenerate = () => {
    onGenerate(inputText);
  };
  
  const handleClear = () => {
    setInputText('');
  };
  
  return (
    <InputContainer>
      <h2>Describe Your UI</h2>
      <StyledTextarea 
        value={inputText}
        onChange={handleChange}
        placeholder="Describe the UI you want to generate (e.g., 'A page with a header, a form with two input fields and a submit button')"
      />
      <ButtonContainer>
        <Button onClick={handleGenerate}>Generate UI</Button>
        <Button onClick={handleClear} style={{ backgroundColor: '#6c757d' }}>Clear</Button>
      </ButtonContainer>
    </InputContainer>
  );
};

export default TextInput;

// Made with Bob
