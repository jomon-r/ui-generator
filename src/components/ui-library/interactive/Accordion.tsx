import React, { useState } from 'react';
import styled from 'styled-components';

const AccordionContainer = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-bottom: 1rem;
  overflow: hidden;
`;

const AccordionHeader = styled.div<{ isActive: boolean }>`
  padding: 1rem;
  background-color: ${props => props.isActive ? '#f0f0f0' : '#ffffff'};
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 500;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #f5f5f5;
  }
`;

const AccordionIcon = styled.span<{ isActive: boolean }>`
  transform: ${props => props.isActive ? 'rotate(180deg)' : 'rotate(0deg)'};
  transition: transform 0.3s ease;
  font-size: 1.2rem;
`;

const AccordionContent = styled.div<{ isActive: boolean }>`
  padding: ${props => props.isActive ? '1rem' : '0 1rem'};
  max-height: ${props => props.isActive ? '500px' : '0'};
  overflow: hidden;
  transition: all 0.3s ease;
  opacity: ${props => props.isActive ? '1' : '0'};
`;

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ 
  title, 
  children,
  defaultOpen = false
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };
  
  return (
    <AccordionContainer>
      <AccordionHeader 
        isActive={isOpen} 
        onClick={toggleAccordion}
      >
        {title}
        <AccordionIcon isActive={isOpen}>▼</AccordionIcon>
      </AccordionHeader>
      <AccordionContent isActive={isOpen}>
        {children}
      </AccordionContent>
    </AccordionContainer>
  );
};

interface AccordionProps {
  items: {
    id: string;
    title: string;
    content: string;
  }[];
  allowMultiple?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({ 
  items,
  allowMultiple = false
}) => {
  return (
    <div>
      {items.map((item, index) => (
        <AccordionItem 
          key={item.id} 
          title={item.title}
          defaultOpen={index === 0}
        >
          <div dangerouslySetInnerHTML={{ __html: item.content }} />
        </AccordionItem>
      ))}
    </div>
  );
};

export default Accordion;

// Made with Bob
