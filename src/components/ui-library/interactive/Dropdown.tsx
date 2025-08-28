import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownButton = styled.button<{ isOpen: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  background-color: ${props => props.isOpen ? '#f0f0f0' : '#ffffff'};
  border: 1px solid #ced4da;
  border-radius: 4px;
  cursor: pointer;
  min-width: 150px;
  font-size: 1rem;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #f8f9fa;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
  }
`;

const DropdownIcon = styled.span<{ isOpen: boolean }>`
  margin-left: 0.5rem;
  transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
  transition: transform 0.2s;
`;

const DropdownMenu = styled.ul<{ isOpen: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 1000;
  display: ${props => props.isOpen ? 'block' : 'none'};
  min-width: 100%;
  padding: 0.5rem 0;
  margin: 0.125rem 0 0;
  background-color: #fff;
  border: 1px solid rgba(0, 0, 0, 0.15);
  border-radius: 0.25rem;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.175);
  max-height: 200px;
  overflow-y: auto;
`;

const DropdownItem = styled.li<{ isActive: boolean }>`
  padding: 0.5rem 1rem;
  clear: both;
  font-weight: ${props => props.isActive ? '600' : '400'};
  color: #212529;
  text-align: inherit;
  white-space: nowrap;
  background-color: ${props => props.isActive ? '#e9ecef' : 'transparent'};
  border: 0;
  cursor: pointer;
  
  &:hover {
    background-color: #f8f9fa;
    color: #16181b;
  }
`;

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  options: DropdownOption[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({
  options,
  placeholder = 'Select an option',
  value,
  onChange
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || '');
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // Update internal state when value prop changes
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);
  
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  
  const handleSelect = (option: DropdownOption) => {
    setSelectedValue(option.value);
    setIsOpen(false);
    
    if (onChange) {
      onChange(option.value);
    }
  };
  
  // Find the selected option label
  const selectedOption = options.find(option => option.value === selectedValue);
  const displayText = selectedOption ? selectedOption.label : placeholder;
  
  return (
    <DropdownContainer ref={dropdownRef}>
      <DropdownButton 
        type="button" 
        onClick={toggleDropdown}
        isOpen={isOpen}
      >
        {displayText}
        <DropdownIcon isOpen={isOpen}>▼</DropdownIcon>
      </DropdownButton>
      
      <DropdownMenu isOpen={isOpen}>
        {options.map(option => (
          <DropdownItem
            key={option.value}
            isActive={option.value === selectedValue}
            onClick={() => handleSelect(option)}
          >
            {option.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </DropdownContainer>
  );
};

export default Dropdown;

// Made with Bob
