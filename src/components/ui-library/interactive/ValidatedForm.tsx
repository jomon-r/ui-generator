import React, { useState } from 'react';
import styled from 'styled-components';

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 500px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const Label = styled.label`
  font-weight: 500;
`;

const Input = styled.input<{ hasError: boolean }>`
  padding: 0.5rem;
  border: 1px solid ${props => props.hasError ? '#dc3545' : '#ced4da'};
  border-radius: 0.25rem;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#dc3545' : '#80bdff'};
    box-shadow: 0 0 0 0.2rem ${props => props.hasError ? 'rgba(220, 53, 69, 0.25)' : 'rgba(0, 123, 255, 0.25)'};
  }
`;

const Textarea = styled.textarea<{ hasError: boolean }>`
  padding: 0.5rem;
  border: 1px solid ${props => props.hasError ? '#dc3545' : '#ced4da'};
  border-radius: 0.25rem;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#dc3545' : '#80bdff'};
    box-shadow: 0 0 0 0.2rem ${props => props.hasError ? 'rgba(220, 53, 69, 0.25)' : 'rgba(0, 123, 255, 0.25)'};
  }
`;

const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Checkbox = styled.input`
  margin: 0;
  width: 1rem;
  height: 1rem;
`;

const ErrorMessage = styled.div`
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
`;

const SubmitButton = styled.button<{ disabled: boolean }>`
  padding: 0.5rem 1rem;
  background-color: ${props => props.disabled ? '#6c757d' : '#007bff'};
  color: white;
  border: none;
  border-radius: 0.25rem;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  font-weight: 500;
  opacity: ${props => props.disabled ? 0.65 : 1};
  
  &:hover {
    background-color: ${props => props.disabled ? '#6c757d' : '#0069d9'};
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
  }
`;

const SuccessMessage = styled.div`
  color: #28a745;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: 1px solid #c3e6cb;
  border-radius: 0.25rem;
  background-color: #d4edda;
`;

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'password' | 'textarea' | 'checkbox';
  label: string;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  validationMessage?: string;
}

interface ValidatedFormProps {
  fields: FormField[];
  submitButtonText?: string;
  onSubmit?: (data: Record<string, any>) => void;
  showSuccessMessage?: boolean;
  successMessage?: string;
}

const ValidatedForm: React.FC<ValidatedFormProps> = ({
  fields,
  submitButtonText = 'Submit',
  onSubmit,
  showSuccessMessage = true,
  successMessage = 'Form submitted successfully!'
}) => {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isValid, setIsValid] = useState(false);
  
  // Initialize form data with default values
  React.useEffect(() => {
    const initialData: Record<string, any> = {};
    fields.forEach(field => {
      initialData[field.id] = field.type === 'checkbox' ? false : '';
    });
    setFormData(initialData);
  }, [fields]);
  
  // Validate a single field
  const validateField = (field: FormField, value: any): string => {
    if (field.required && (value === '' || value === false)) {
      return `${field.label} is required`;
    }
    
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address';
    }
    
    if (field.minLength && typeof value === 'string' && value.length < field.minLength) {
      return `${field.label} must be at least ${field.minLength} characters`;
    }
    
    if (field.maxLength && typeof value === 'string' && value.length > field.maxLength) {
      return `${field.label} must be no more than ${field.maxLength} characters`;
    }
    
    if (field.pattern && typeof value === 'string' && !new RegExp(field.pattern).test(value)) {
      return field.validationMessage || `${field.label} is invalid`;
    }
    
    return '';
  };
  
  // Validate all fields
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    let isFormValid = true;
    
    fields.forEach(field => {
      const error = validateField(field, formData[field.id]);
      if (error) {
        newErrors[field.id] = error;
        isFormValid = false;
      }
    });
    
    setErrors(newErrors);
    return isFormValid;
  };
  
  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Mark field as touched
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Validate field
    const field = fields.find(f => f.id === name);
    if (field) {
      const fieldValue = type === 'checkbox' ? checked : value;
      const error = validateField(field, fieldValue);
      
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched: Record<string, boolean> = {};
    fields.forEach(field => {
      allTouched[field.id] = true;
    });
    setTouched(allTouched);
    
    // Validate all fields
    const isFormValid = validateForm();
    setIsValid(isFormValid);
    
    if (isFormValid) {
      setIsSubmitted(true);
      
      if (onSubmit) {
        onSubmit(formData);
      }
    }
  };
  
  return (
    <>
      {isSubmitted && showSuccessMessage && (
        <SuccessMessage>{successMessage}</SuccessMessage>
      )}
      
      <FormContainer onSubmit={handleSubmit} noValidate>
        {fields.map(field => {
          const hasError = !!(touched[field.id] && errors[field.id]);
          
          if (field.type === 'checkbox') {
            return (
              <CheckboxContainer key={field.id}>
                <Checkbox
                  type="checkbox"
                  id={field.id}
                  name={field.id}
                  checked={!!formData[field.id]}
                  onChange={handleChange}
                  required={field.required}
                />
                <Label htmlFor={field.id}>{field.label}{field.required && ' *'}</Label>
                {hasError && <ErrorMessage>{errors[field.id]}</ErrorMessage>}
              </CheckboxContainer>
            );
          }
          
          if (field.type === 'textarea') {
            return (
              <FormGroup key={field.id}>
                <Label htmlFor={field.id}>{field.label}{field.required && ' *'}</Label>
                <Textarea
                  id={field.id}
                  name={field.id}
                  value={formData[field.id] || ''}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required={field.required}
                  minLength={field.minLength}
                  maxLength={field.maxLength}
                  hasError={hasError}
                />
                {hasError && <ErrorMessage>{errors[field.id]}</ErrorMessage>}
              </FormGroup>
            );
          }
          
          return (
            <FormGroup key={field.id}>
              <Label htmlFor={field.id}>{field.label}{field.required && ' *'}</Label>
              <Input
                type={field.type}
                id={field.id}
                name={field.id}
                value={formData[field.id] || ''}
                onChange={handleChange}
                placeholder={field.placeholder}
                required={field.required}
                minLength={field.minLength}
                maxLength={field.maxLength}
                pattern={field.pattern}
                hasError={hasError}
              />
              {hasError && <ErrorMessage>{errors[field.id]}</ErrorMessage>}
            </FormGroup>
          );
        })}
        
        <SubmitButton type="submit" disabled={isSubmitted && isValid}>
          {submitButtonText}
        </SubmitButton>
      </FormContainer>
    </>
  );
};

export default ValidatedForm;

// Made with Bob
