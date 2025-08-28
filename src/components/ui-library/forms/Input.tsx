import React from 'react';
import styled from 'styled-components';

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const StyledLabel = styled.label`
  font-weight: 500;
`;

const StyledInput = styled.input`
  padding: 0.5rem;
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #80bdff;
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
  }
`;

interface InputProps {
  id: string;
  type: string;
  label: string;
  placeholder?: string;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({ 
  id, 
  type, 
  label, 
  placeholder, 
  required 
}) => {
  return (
    <InputContainer>
      <StyledLabel htmlFor={id}>{label}{required && ' *'}</StyledLabel>
      <StyledInput
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
      />
    </InputContainer>
  );
};

export default Input;

// Made with Bob
