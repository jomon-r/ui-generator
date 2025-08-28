import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${props => props.isOpen ? 'flex' : 'none'};
  justify-content: center;
  align-items: center;
  z-index: 1000;
  opacity: ${props => props.isOpen ? 1 : 0};
  transition: opacity 0.3s ease;
`;

const ModalContainer = styled.div<{ size: 'small' | 'medium' | 'large' }>`
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-width: ${props => 
    props.size === 'small' ? '400px' : 
    props.size === 'large' ? '800px' : '600px'
  };
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  transform: translateY(0);
  transition: transform 0.3s ease;
  
  @media (max-width: 768px) {
    width: 90%;
    max-width: none;
  }
`;

const ModalHeader = styled.div`
  padding: 1rem;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ModalTitle = styled.h3`
  margin: 0;
  font-size: 1.25rem;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
  color: #666;
  
  &:hover {
    color: #333;
  }
  
  &:focus {
    outline: none;
  }
`;

const ModalBody = styled.div`
  padding: 1rem;
`;

const ModalFooter = styled.div`
  padding: 1rem;
  border-top: 1px solid #e0e0e0;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  background-color: ${props => 
    props.variant === 'primary' ? '#007bff' :
    props.variant === 'danger' ? '#dc3545' : '#6c757d'
  };
  color: white;
  
  &:hover {
    background-color: ${props => 
      props.variant === 'primary' ? '#0069d9' :
      props.variant === 'danger' ? '#c82333' : '#5a6268'
    };
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 0.2rem ${props => 
      props.variant === 'primary' ? 'rgba(0, 123, 255, 0.25)' :
      props.variant === 'danger' ? 'rgba(220, 53, 69, 0.25)' : 'rgba(108, 117, 125, 0.25)'
    };
  }
`;

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  size?: 'small' | 'medium' | 'large';
  showFooter?: boolean;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  content,
  size = 'medium',
  showFooter = true,
  primaryButtonText = 'OK',
  secondaryButtonText = 'Cancel',
  onPrimaryClick,
  onSecondaryClick
}) => {
  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscKey);
    
    // Prevent scrolling of the body when modal is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);
  
  // Handle overlay click
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  
  // Handle primary button click
  const handlePrimaryClick = () => {
    if (onPrimaryClick) {
      onPrimaryClick();
    } else {
      onClose();
    }
  };
  
  // Handle secondary button click
  const handleSecondaryClick = () => {
    if (onSecondaryClick) {
      onSecondaryClick();
    } else {
      onClose();
    }
  };
  
  return (
    <ModalOverlay isOpen={isOpen} onClick={handleOverlayClick}>
      <ModalContainer size={size} onClick={e => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>
        
        <ModalBody>
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </ModalBody>
        
        {showFooter && (
          <ModalFooter>
            <Button onClick={handleSecondaryClick}>{secondaryButtonText}</Button>
            <Button variant="primary" onClick={handlePrimaryClick}>{primaryButtonText}</Button>
          </ModalFooter>
        )}
      </ModalContainer>
    </ModalOverlay>
  );
};

// Wrapper component to manage modal state
export const ModalTrigger: React.FC<{
  triggerText: string;
  modalProps: Omit<ModalProps, 'isOpen' | 'onClose'>;
}> = ({ triggerText, modalProps }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  
  return (
    <>
      <Button variant="primary" onClick={openModal}>{triggerText}</Button>
      <Modal {...modalProps} isOpen={isOpen} onClose={closeModal} />
    </>
  );
};

export default Modal;

// Made with Bob
