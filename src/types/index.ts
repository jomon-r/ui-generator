// Component types
export interface ComponentDefinition {
  type: string;
  props: Record<string, any>;
  children?: ComponentDefinition[];
  id: string;
  metadata?: ComponentMetadata;
}

// Metadata for styling and animations
export interface ComponentMetadata {
  styleTheme?: string;
  hasAnimations?: boolean;
  isResponsive?: boolean;
  hasDarkMode?: boolean;
  customFonts?: string[];
  animation?: {
    type: string;
    timing: string;
    delay?: number;
    repeat?: boolean;
    infinite?: boolean;
  };
}

// Token types for parsing
export interface Token {
  type: string;
  value: string;
  position: number;
}

export interface PatternMatch {
  pattern: string;
  tokens: Token[];
  componentType: string;
  props: Record<string, any>;
}

// Code output types
export interface CodeOutput {
  html: string;
  css: string;
  js: string;
}

export type ExportFormat = 'html-css-js' | 'react-components' | 'vue-components';

// Made with Bob
