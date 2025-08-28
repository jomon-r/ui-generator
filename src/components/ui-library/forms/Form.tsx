import React from 'react';
import styled from 'styled-components';
import Input from './Input';
import Checkbox from './Checkbox';
import Button from '../basic/Button';

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 500px;
`;

interface FormField {
  id: string;
  type: string;
  label: string;
  placeholder?: string;
  required?: boolean;
}

interface FormProps {
  fields: FormField[];
  onSubmit?: (data: Record<string, any>) => void;
}

const Form: React.FC<FormProps> = ({ fields, onSubmit }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      const formData = new FormData(e.target as HTMLFormElement);
      const data = Object.fromEntries(formData.entries());
      onSubmit(data);
    }
  };
  
  return (
    <StyledForm onSubmit={handleSubmit}>
      {fields.map(field => {
        switch (field.type) {
          case 'text':
          case 'email':
          case 'password':
            return (
              <Input
                key={field.id}
                id={field.id}
                type={field.type}
                label={field.label}
                placeholder={field.placeholder}
                required={field.required}
              />
            );
          case 'checkbox':
            return (
              <Checkbox
                key={field.id}
                id={field.id}
                label={field.label}
                required={field.required}
              />
            );
          default:
            return null;
        }
      })}
      <Button text="Submit" variant="primary" />
    </StyledForm>
  );
};

export default Form;

// Made with Bob
