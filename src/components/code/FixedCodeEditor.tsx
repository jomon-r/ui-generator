import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Editor from '@monaco-editor/react';
import { CodeOutput } from '../../types';

const EditorContainer = styled.div`
  border: 1px solid #ced4da;
  border-radius: 0.25rem;
  overflow: hidden;
`;

const TabContainer = styled.div`
  display: flex;
  background-color: #f8f9fa;
  border-bottom: 1px solid #ced4da;
`;

interface TabProps {
  active: boolean;
}

const Tab = styled.div<TabProps>`
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-weight: ${props => props.active ? '600' : '400'};
  border-bottom: ${props => props.active ? '2px solid #007bff' : 'none'};
  color: ${props => props.active ? '#007bff' : '#495057'};
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 0.5rem;
  background-color: #f8f9fa;
  border-top: 1px solid #ced4da;
`;

const Button = styled.button`
  padding: 0.375rem 0.75rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  
  &:hover {
    background-color: #0069d9;
  }
`;

const RefreshButton = styled(Button)`
  margin-right: 0.5rem;
  background-color: #6c757d;
  
  &:hover {
    background-color: #5a6268;
  }
`;

const StatusMessage = styled.div`
  padding: 0.5rem;
  color: #6c757d;
  font-size: 0.875rem;
  text-align: center;
`;

interface FixedCodeEditorProps {
  code: CodeOutput;
  onCodeChange: (code: CodeOutput) => void;
}

type TabType = 'html' | 'css' | 'js';

const FixedCodeEditor: React.FC<FixedCodeEditorProps> = ({ code, onCodeChange }) => {
  const [activeTab, setActiveTab] = useState<TabType>('html');
  const [editorKey, setEditorKey] = useState<number>(0);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  
  // Force editor to re-render when code changes
  useEffect(() => {
    setEditorKey(prevKey => prevKey + 1);
    setLastUpdated(new Date());
  }, [code]);
  
  const handleCodeChange = (value: string | undefined) => {
    if (value === undefined) return;
    
    const updatedCode = { ...code };
    updatedCode[activeTab] = value;
    onCodeChange(updatedCode);
  };
  
  const handleTabClick = (tab: TabType) => {
    setActiveTab(tab);
  };
  
  const handleRefresh = () => {
    // Force a re-render of the editor
    setEditorKey(prevKey => prevKey + 1);
    setLastUpdated(new Date());
  };
  
  const handleDownload = () => {
    // Create a zip file with the HTML, CSS, and JS files
    const htmlBlob = new Blob([code.html], { type: 'text/html' });
    const cssBlob = new Blob([code.css], { type: 'text/css' });
    const jsBlob = new Blob([code.js], { type: 'text/javascript' });
    
    // Create download links
    const htmlUrl = URL.createObjectURL(htmlBlob);
    const cssUrl = URL.createObjectURL(cssBlob);
    const jsUrl = URL.createObjectURL(jsBlob);
    
    // Create and click download links
    const downloadFile = (url: string, filename: string) => {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
    
    downloadFile(htmlUrl, 'index.html');
    downloadFile(cssUrl, 'styles.css');
    downloadFile(jsUrl, 'script.js');
    
    // Clean up
    URL.revokeObjectURL(htmlUrl);
    URL.revokeObjectURL(cssUrl);
    URL.revokeObjectURL(jsUrl);
  };
  
  return (
    <EditorContainer>
      <TabContainer>
        <Tab active={activeTab === 'html'} onClick={() => handleTabClick('html')}>HTML</Tab>
        <Tab active={activeTab === 'css'} onClick={() => handleTabClick('css')}>CSS</Tab>
        <Tab active={activeTab === 'js'} onClick={() => handleTabClick('js')}>JavaScript</Tab>
      </TabContainer>
      
      <Editor
        key={`${activeTab}-${editorKey}`} // Force re-render when tab or code changes
        height="400px"
        language={activeTab === 'html' ? 'html' : activeTab === 'css' ? 'css' : 'javascript'}
        value={code[activeTab]}
        onChange={handleCodeChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          wordWrap: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />
      
      <StatusMessage>
        Last updated: {lastUpdated.toLocaleTimeString()}
      </StatusMessage>
      
      <ButtonContainer>
        <RefreshButton onClick={handleRefresh}>Refresh Editor</RefreshButton>
        <Button onClick={handleDownload}>Download Code</Button>
      </ButtonContainer>
    </EditorContainer>
  );
};

export default FixedCodeEditor;

// Made with Bob