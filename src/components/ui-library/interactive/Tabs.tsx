import React, { useState } from 'react';
import styled from 'styled-components';

const TabsContainer = styled.div`
  width: 100%;
  margin-bottom: 1rem;
`;

const TabList = styled.div`
  display: flex;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 1rem;
  overflow-x: auto;
  scrollbar-width: thin;
  
  &::-webkit-scrollbar {
    height: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: #c0c0c0;
    border-radius: 4px;
  }
`;

const TabButton = styled.button<{ isActive: boolean }>`
  padding: 0.75rem 1.25rem;
  background-color: ${props => props.isActive ? '#ffffff' : '#f5f5f5'};
  border: none;
  border-bottom: ${props => props.isActive ? '2px solid #007bff' : '2px solid transparent'};
  cursor: pointer;
  font-weight: ${props => props.isActive ? '600' : '400'};
  color: ${props => props.isActive ? '#007bff' : '#333333'};
  transition: all 0.2s ease;
  white-space: nowrap;
  
  &:hover {
    background-color: #e9ecef;
  }
  
  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
  }
`;

const TabPanel = styled.div<{ isActive: boolean }>`
  display: ${props => props.isActive ? 'block' : 'none'};
  padding: 0.5rem 0;
`;

interface TabItem {
  id: string;
  title: string;
  content: string;
}

interface TabsProps {
  tabs: TabItem[];
  defaultActiveTab?: string;
}

const Tabs: React.FC<TabsProps> = ({ 
  tabs,
  defaultActiveTab
}) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || (tabs.length > 0 ? tabs[0].id : ''));
  
  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };
  
  return (
    <TabsContainer>
      <TabList>
        {tabs.map(tab => (
          <TabButton
            key={tab.id}
            isActive={activeTab === tab.id}
            onClick={() => handleTabClick(tab.id)}
          >
            {tab.title}
          </TabButton>
        ))}
      </TabList>
      
      {tabs.map(tab => (
        <TabPanel key={tab.id} isActive={activeTab === tab.id}>
          <div dangerouslySetInnerHTML={{ __html: tab.content }} />
        </TabPanel>
      ))}
    </TabsContainer>
  );
};

export default Tabs;

// Made with Bob
