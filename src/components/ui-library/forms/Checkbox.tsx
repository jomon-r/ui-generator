import React from 'react';
import styled from 'styled-components';

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StyledCheckbox = styled.input`
  margin: 0;
  width: 1rem;
  height: 1rem;
`;

const StyledLabel = styled.label`
  font-weight: 400;
`;

interface CheckboxProps {
  id: string;
  label: string;
  required?: boolean;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  id,
  label,
  required,
  checked,
  onChange
}) => {
  return (
    <CheckboxContainer>
      <StyledCheckbox
        id={id}
        name={id}
        type="checkbox"
        required={required}
        checked={checked}
        onChange={onChange}
      />
      <StyledLabel htmlFor={id}>{label}{required && ' *'}</StyledLabel>
    </CheckboxContainer>
  );
};

export default Checkbox;

// Made with Bob
