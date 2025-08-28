import React from 'react';
import styled from 'styled-components';

interface ButtonStyleProps {
  variant: 'default' | 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

const StyledButton = styled.button<ButtonStyleProps>`
  padding: ${props => props.size === 'small' ? '0.25rem 0.5rem' : 
            props.size === 'large' ? '0.75rem 1.5rem' : '0.5rem 1rem'};
  font-size: ${props => props.size === 'small' ? '0.875rem' : 
              props.size === 'large' ? '1.25rem' : '1rem'};
  border-radius: 0.25rem;
  border: none;
  cursor: pointer;
  background-color: ${props => 
    props.variant === 'primary' ? '#007bff' :
    props.variant === 'secondary' ? '#6c757d' :
    props.variant === 'danger' ? '#dc3545' : '#f8f9fa'};
  color: ${props => 
    props.variant === 'default' ? '#212529' : '#fff'};
  
  &:hover {
    background-color: ${props => 
      props.variant === 'primary' ? '#0069d9' :
      props.variant === 'secondary' ? '#5a6268' :
      props.variant === 'danger' ? '#c82333' : '#e2e6ea'};
  }
`;

interface ButtonProps extends ButtonStyleProps {
  text: string;
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ 
  text, 
  variant = 'default', 
  size = 'medium',
  onClick 
}) => {
  return (
    <StyledButton variant={variant} size={size} onClick={onClick}>
      {text}
    </StyledButton>
  );
};

export default Button;

// Made with Bob
