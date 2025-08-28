import React from 'react';
import styled from 'styled-components';
import { ComponentDefinition } from '../../types';
import Button from '../ui-library/basic/Button';
import Form from '../ui-library/forms/Form';
import {
  Accordion,
  Tabs,
  ModalTrigger,
  Dropdown,
  ValidatedForm
} from '../ui-library/interactive';

const PreviewContainer = styled.div`
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  padding: 1rem;
  min-height: 300px;
  background-color: white;
  overflow: auto;
`;

interface LivePreviewProps {
  components: ComponentDefinition[];
}

const LivePreview: React.FC<LivePreviewProps> = ({ components }) => {
  const renderComponent = (component: ComponentDefinition) => {
    switch (component.type) {
      case 'Page':
        return (
          <div key={component.id} className="page">
            {component.children?.map(child => renderComponent(child))}
          </div>
        );
      
      case 'Header':
        return (
          <header key={component.id} className="header">
            <h1>{component.props.text || 'Header'}</h1>
          </header>
        );
      
      case 'Button':
        return (
          <Button
            key={component.id}
            text={component.props.text || 'Button'}
            variant={component.props.variant || 'default'}
          />
        );
      
      case 'Form':
        return (
          <Form
            key={component.id}
            fields={component.props.fields || []}
          />
        );
      
      // Interactive components
      case 'Accordion':
        return (
          <Accordion
            key={component.id}
            items={component.props.items || []}
          />
        );
      
      case 'Tabs':
        return (
          <Tabs
            key={component.id}
            tabs={component.props.tabs || []}
          />
        );
      
      case 'ModalTrigger':
        return (
          <ModalTrigger
            key={component.id}
            triggerText={component.props.triggerText || 'Open Modal'}
            modalProps={component.props.modalProps || {
              title: 'Modal Title',
              content: 'Modal content goes here.',
              size: 'medium',
              showFooter: true
            }}
          />
        );
      
      case 'Dropdown':
        return (
          <Dropdown
            key={component.id}
            options={component.props.options || []}
            placeholder={component.props.placeholder || 'Select an option'}
          />
        );
      
      case 'ValidatedForm':
        return (
          <ValidatedForm
            key={component.id}
            fields={component.props.fields || []}
            submitButtonText={component.props.submitButtonText || 'Submit'}
            showSuccessMessage={component.props.showSuccessMessage}
          />
        );
      
      default:
        return <div key={component.id}>Unknown component: {component.type}</div>;
    }
  };
  
  return (
    <PreviewContainer>
      {components.length > 0 ? (
        components.map(component => renderComponent(component))
      ) : (
        <div style={{ textAlign: 'center', color: '#6c757d' }}>
          <p>No preview available. Enter a description and click Generate UI.</p>
        </div>
      )}
    </PreviewContainer>
  );
};

export default LivePreview;

// Made with Bob
