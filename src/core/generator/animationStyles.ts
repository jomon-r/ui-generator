/**
 * Animation and styling enhancements for generated UI components
 * This file provides modern animations and styling options for the UI generator
 */

// Animation types available in the system
export enum AnimationType {
  FADE_IN = 'fadeIn',
  SLIDE_UP = 'slideUp',
  SLIDE_DOWN = 'slideDown',
  SLIDE_LEFT = 'slideLeft',
  SLIDE_RIGHT = 'slideRight',
  ZOOM_IN = 'zoomIn',
  ZOOM_OUT = 'zoomOut',
  BOUNCE = 'bounce',
  PULSE = 'pulse',
  FLIP = 'flip',
  SHAKE = 'shake',
  ROTATE = 'rotate',
  SWING = 'swing',
  TADA = 'tada',
  WOBBLE = 'wobble',
  JELLO = 'jello',
  HEARTBEAT = 'heartbeat',
  NONE = 'none'
}

// Style themes available in the system
export enum StyleTheme {
  MODERN = 'modern',
  MINIMAL = 'minimal',
  COLORFUL = 'colorful',
  DARK = 'dark',
  LIGHT = 'light',
  GRADIENT = 'gradient',
  NEUMORPHIC = 'neumorphic',
  GLASSMORPHIC = 'glassmorphic',
  RETRO = 'retro',
  CORPORATE = 'corporate',
  PLAYFUL = 'playful',
  ELEGANT = 'elegant',
  DEFAULT = 'default'
}

// Animation timing options
export enum AnimationTiming {
  FAST = 'fast',
  MEDIUM = 'medium',
  SLOW = 'slow',
  VERY_SLOW = 'very-slow',
  DEFAULT = 'default'
}

// Animation configuration interface
export interface AnimationConfig {
  type: AnimationType;
  timing: AnimationTiming;
  delay?: number; // delay in milliseconds
  repeat?: boolean;
  infinite?: boolean;
}

// Style configuration interface
export interface StyleConfig {
  theme: StyleTheme;
  customColors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
    text?: string;
  };
  borderRadius?: string;
  shadows?: boolean;
  fontFamily?: string;
}

// Default animation configurations for different component types
export const defaultAnimations: Record<string, AnimationConfig> = {
  container: {
    type: AnimationType.FADE_IN,
    timing: AnimationTiming.MEDIUM,
    delay: 0,
    repeat: false,
    infinite: false
  },
  header: {
    type: AnimationType.SLIDE_DOWN,
    timing: AnimationTiming.MEDIUM,
    delay: 200,
    repeat: false,
    infinite: false
  },
  button: {
    type: AnimationType.ZOOM_IN,
    timing: AnimationTiming.FAST,
    delay: 400,
    repeat: false,
    infinite: false
  },
  form: {
    type: AnimationType.FADE_IN,
    timing: AnimationTiming.MEDIUM,
    delay: 300,
    repeat: false,
    infinite: false
  },
  validatedForm: {
    type: AnimationType.FADE_IN,
    timing: AnimationTiming.MEDIUM,
    delay: 300,
    repeat: false,
    infinite: false
  },
  image: {
    type: AnimationType.ZOOM_IN,
    timing: AnimationTiming.MEDIUM,
    delay: 200,
    repeat: false,
    infinite: false
  },
  card: {
    type: AnimationType.SLIDE_UP,
    timing: AnimationTiming.MEDIUM,
    delay: 300,
    repeat: false,
    infinite: false
  },
  text: {
    type: AnimationType.FADE_IN,
    timing: AnimationTiming.MEDIUM,
    delay: 400,
    repeat: false,
    infinite: false
  },
  navigation: {
    type: AnimationType.SLIDE_LEFT,
    timing: AnimationTiming.MEDIUM,
    delay: 100,
    repeat: false,
    infinite: false
  },
  footer: {
    type: AnimationType.SLIDE_UP,
    timing: AnimationTiming.MEDIUM,
    delay: 500,
    repeat: false,
    infinite: false
  },
  default: {
    type: AnimationType.FADE_IN,
    timing: AnimationTiming.MEDIUM,
    delay: 0,
    repeat: false,
    infinite: false
  }
};

// Default style configurations for different themes
export const themeStyles: Record<StyleTheme, StyleConfig> = {
  [StyleTheme.MODERN]: {
    theme: StyleTheme.MODERN,
    customColors: {
      primary: '#3498db',
      secondary: '#2ecc71',
      accent: '#9b59b6',
      background: '#ffffff',
      text: '#2c3e50'
    },
    borderRadius: '8px',
    shadows: true,
    fontFamily: "'Poppins', sans-serif"
  },
  [StyleTheme.MINIMAL]: {
    theme: StyleTheme.MINIMAL,
    customColors: {
      primary: '#333333',
      secondary: '#666666',
      accent: '#999999',
      background: '#ffffff',
      text: '#333333'
    },
    borderRadius: '4px',
    shadows: false,
    fontFamily: "'Inter', sans-serif"
  },
  [StyleTheme.COLORFUL]: {
    theme: StyleTheme.COLORFUL,
    customColors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      accent: '#FFE66D',
      background: '#FFFFFF',
      text: '#292F36'
    },
    borderRadius: '12px',
    shadows: true,
    fontFamily: "'Montserrat', sans-serif"
  },
  [StyleTheme.DARK]: {
    theme: StyleTheme.DARK,
    customColors: {
      primary: '#BB86FC',
      secondary: '#03DAC6',
      accent: '#CF6679',
      background: '#121212',
      text: '#E1E1E1'
    },
    borderRadius: '8px',
    shadows: true,
    fontFamily: "'Roboto', sans-serif"
  },
  [StyleTheme.LIGHT]: {
    theme: StyleTheme.LIGHT,
    customColors: {
      primary: '#6200EE',
      secondary: '#03DAC6',
      accent: '#FF7597',
      background: '#FAFAFA',
      text: '#333333'
    },
    borderRadius: '8px',
    shadows: true,
    fontFamily: "'Roboto', sans-serif"
  },
  [StyleTheme.GRADIENT]: {
    theme: StyleTheme.GRADIENT,
    customColors: {
      primary: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
      secondary: 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
      accent: 'linear-gradient(135deg, #F43F5E 0%, #EC4899 100%)',
      background: '#ffffff',
      text: '#1F2937'
    },
    borderRadius: '10px',
    shadows: true,
    fontFamily: "'Plus Jakarta Sans', sans-serif"
  },
  [StyleTheme.NEUMORPHIC]: {
    theme: StyleTheme.NEUMORPHIC,
    customColors: {
      primary: '#5B8BF5',
      secondary: '#5BC0F5',
      accent: '#F55B8B',
      background: '#E0E5EC',
      text: '#2D3748'
    },
    borderRadius: '16px',
    shadows: true,
    fontFamily: "'DM Sans', sans-serif"
  },
  [StyleTheme.GLASSMORPHIC]: {
    theme: StyleTheme.GLASSMORPHIC,
    customColors: {
      primary: 'rgba(59, 130, 246, 0.8)',
      secondary: 'rgba(16, 185, 129, 0.8)',
      accent: 'rgba(244, 63, 94, 0.8)',
      background: 'rgba(255, 255, 255, 0.25)',
      text: '#1F2937'
    },
    borderRadius: '12px',
    shadows: true,
    fontFamily: "'Outfit', sans-serif"
  },
  [StyleTheme.RETRO]: {
    theme: StyleTheme.RETRO,
    customColors: {
      primary: '#FF6B35',
      secondary: '#F7C59F',
      accent: '#EFEFD0',
      background: '#004E89',
      text: '#EFEFD0'
    },
    borderRadius: '0px',
    shadows: false,
    fontFamily: "'Press Start 2P', cursive"
  },
  [StyleTheme.CORPORATE]: {
    theme: StyleTheme.CORPORATE,
    customColors: {
      primary: '#1A73E8',
      secondary: '#34A853',
      accent: '#EA4335',
      background: '#FFFFFF',
      text: '#202124'
    },
    borderRadius: '4px',
    shadows: true,
    fontFamily: "'Google Sans', 'Roboto', sans-serif"
  },
  [StyleTheme.PLAYFUL]: {
    theme: StyleTheme.PLAYFUL,
    customColors: {
      primary: '#FF61D8',
      secondary: '#FFA600',
      accent: '#00DDFF',
      background: '#FFFFFF',
      text: '#5F6368'
    },
    borderRadius: '24px',
    shadows: true,
    fontFamily: "'Nunito', sans-serif"
  },
  [StyleTheme.ELEGANT]: {
    theme: StyleTheme.ELEGANT,
    customColors: {
      primary: '#9D8F68',
      secondary: '#F9F6F0',
      accent: '#1D1D1D',
      background: '#FFFFFF',
      text: '#1D1D1D'
    },
    borderRadius: '0px',
    shadows: false,
    fontFamily: "'Playfair Display', serif"
  },
  [StyleTheme.DEFAULT]: {
    theme: StyleTheme.DEFAULT,
    customColors: {
      primary: '#3498db',
      secondary: '#2ecc71',
      accent: '#e74c3c',
      background: '#ffffff',
      text: '#333333'
    },
    borderRadius: '8px',
    shadows: true,
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif"
  }
};

// Generate CSS for animations
export function generateAnimationCSS(): string {
  return `
/* Animation Keyframes */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes slideDown {
  from { transform: translateY(-20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes slideLeft {
  from { transform: translateX(20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideRight {
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes zoomIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

@keyframes zoomOut {
  from { transform: scale(1.05); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-30px); }
  60% { transform: translateY(-15px); }
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

@keyframes flip {
  from { transform: perspective(400px) rotate3d(0, 1, 0, 90deg); opacity: 0; }
  40% { transform: perspective(400px) rotate3d(0, 1, 0, -20deg); }
  60% { transform: perspective(400px) rotate3d(0, 1, 0, 10deg); opacity: 1; }
  80% { transform: perspective(400px) rotate3d(0, 1, 0, -5deg); }
  to { transform: perspective(400px); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
  20%, 40%, 60%, 80% { transform: translateX(10px); }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes swing {
  20% { transform: rotate3d(0, 0, 1, 15deg); }
  40% { transform: rotate3d(0, 0, 1, -10deg); }
  60% { transform: rotate3d(0, 0, 1, 5deg); }
  80% { transform: rotate3d(0, 0, 1, -5deg); }
  to { transform: rotate3d(0, 0, 1, 0deg); }
}

@keyframes tada {
  from { transform: scale3d(1, 1, 1); }
  10%, 20% { transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg); }
  30%, 50%, 70%, 90% { transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg); }
  40%, 60%, 80% { transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg); }
  to { transform: scale3d(1, 1, 1); }
}

@keyframes wobble {
  from { transform: translate3d(0, 0, 0); }
  15% { transform: translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg); }
  30% { transform: translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg); }
  45% { transform: translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg); }
  60% { transform: translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg); }
  75% { transform: translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg); }
  to { transform: translate3d(0, 0, 0); }
}

@keyframes jello {
  from, 11.1%, to { transform: translate3d(0, 0, 0); }
  22.2% { transform: skewX(-12.5deg) skewY(-12.5deg); }
  33.3% { transform: skewX(6.25deg) skewY(6.25deg); }
  44.4% { transform: skewX(-3.125deg) skewY(-3.125deg); }
  55.5% { transform: skewX(1.5625deg) skewY(1.5625deg); }
  66.6% { transform: skewX(-0.78125deg) skewY(-0.78125deg); }
  77.7% { transform: skewX(0.390625deg) skewY(0.390625deg); }
  88.8% { transform: skewX(-0.1953125deg) skewY(-0.1953125deg); }
}

@keyframes heartbeat {
  0% { transform: scale(1); }
  14% { transform: scale(1.3); }
  28% { transform: scale(1); }
  42% { transform: scale(1.3); }
  70% { transform: scale(1); }
}

/* Animation Classes */
.animate-fadeIn { animation: fadeIn 0.5s ease-in-out forwards; }
.animate-slideUp { animation: slideUp 0.5s ease-in-out forwards; }
.animate-slideDown { animation: slideDown 0.5s ease-in-out forwards; }
.animate-slideLeft { animation: slideLeft 0.5s ease-in-out forwards; }
.animate-slideRight { animation: slideRight 0.5s ease-in-out forwards; }
.animate-zoomIn { animation: zoomIn 0.5s ease-in-out forwards; }
.animate-zoomOut { animation: zoomOut 0.5s ease-in-out forwards; }
.animate-bounce { animation: bounce 1s ease-in-out; }
.animate-pulse { animation: pulse 1s ease-in-out infinite; }
.animate-flip { animation: flip 1s ease-in-out; }
.animate-shake { animation: shake 0.5s ease-in-out; }
.animate-rotate { animation: rotate 1s linear; }
.animate-swing { animation: swing 1s ease-in-out; }
.animate-tada { animation: tada 1s ease-in-out; }
.animate-wobble { animation: wobble 1s ease-in-out; }
.animate-jello { animation: jello 1s ease-in-out; }
.animate-heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }

/* Animation Timing Classes */
.timing-fast { animation-duration: 0.3s !important; }
.timing-medium { animation-duration: 0.5s !important; }
.timing-slow { animation-duration: 0.8s !important; }
.timing-very-slow { animation-duration: 1.2s !important; }

/* Animation Delay Classes */
.delay-0 { animation-delay: 0s !important; }
.delay-100 { animation-delay: 0.1s !important; }
.delay-200 { animation-delay: 0.2s !important; }
.delay-300 { animation-delay: 0.3s !important; }
.delay-400 { animation-delay: 0.4s !important; }
.delay-500 { animation-delay: 0.5s !important; }
.delay-600 { animation-delay: 0.6s !important; }
.delay-700 { animation-delay: 0.7s !important; }
.delay-800 { animation-delay: 0.8s !important; }
.delay-900 { animation-delay: 0.9s !important; }
.delay-1000 { animation-delay: 1s !important; }

/* Animation Repeat Classes */
.repeat-1 { animation-iteration-count: 1 !important; }
.repeat-2 { animation-iteration-count: 2 !important; }
.repeat-3 { animation-iteration-count: 3 !important; }
.repeat-infinite { animation-iteration-count: infinite !important; }
`;
}

// Generate animation class for a component
export function getAnimationClass(componentType: string, config?: Partial<AnimationConfig>): string {
  const defaultConfig = defaultAnimations[componentType] || defaultAnimations.default;
  const animConfig = { ...defaultConfig, ...config };
  
  if (animConfig.type === AnimationType.NONE) {
    return '';
  }
  
  let classes = `animate-${animConfig.type}`;
  
  // Add timing class
  classes += ` timing-${animConfig.timing}`;
  
  // Add delay class if specified
  if (animConfig.delay !== undefined && animConfig.delay >= 0) {
    const delayClass = `delay-${Math.floor(animConfig.delay / 100) * 100}`;
    classes += ` ${delayClass}`;
  }
  
  // Add repeat class if specified
  if (animConfig.infinite) {
    classes += ' repeat-infinite';
  }
  
  return classes;
}

// Generate theme CSS for a specific theme
export function generateThemeCSS(theme: StyleTheme = StyleTheme.DEFAULT): string {
  const themeConfig = themeStyles[theme] || themeStyles[StyleTheme.DEFAULT];
  const colors = themeConfig.customColors || {};
  
  return `
/* Theme: ${theme} */
:root {
  --primary-color: ${colors.primary || '#3498db'};
  --secondary-color: ${colors.secondary || '#2ecc71'};
  --accent-color: ${colors.accent || '#e74c3c'};
  --background-color: ${colors.background || '#ffffff'};
  --text-color: ${colors.text || '#333333'};
  --border-radius: ${themeConfig.borderRadius || '8px'};
  --box-shadow: ${themeConfig.shadows ? '0 4px 6px rgba(0, 0, 0, 0.1)' : 'none'};
  --font-family: ${themeConfig.fontFamily || "'Roboto', 'Helvetica', 'Arial', sans-serif"};
}

body {
  font-family: var(--font-family);
  color: var(--text-color);
  background-color: var(--background-color);
  margin: 0;
  padding: 0;
  transition: all 0.3s ease;
}

/* Component Styling */
.btn, button {
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  padding: 10px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--box-shadow);
}

.btn:hover, button:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.btn-secondary {
  background-color: var(--secondary-color);
}

.btn-accent {
  background-color: var(--accent-color);
}

.card {
  background-color: white;
  border-radius: var(--border-radius);
  padding: 20px;
  margin: 10px 0;
  box-shadow: var(--box-shadow);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

input, textarea, select {
  width: 100%;
  padding: 10px;
  margin: 8px 0;
  border: 1px solid #ddd;
  border-radius: var(--border-radius);
  box-sizing: border-box;
  transition: all 0.3s ease;
}

input:focus, textarea:focus, select:focus {
  border-color: var(--primary-color);
  outline: none;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.form-group {
  margin-bottom: 15px;
}

.form-label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

.header {
  padding: 20px 0;
  margin-bottom: 20px;
}

.header h1, .header h2, .header h3 {
  margin: 0;
  color: var(--primary-color);
}

.footer {
  padding: 20px 0;
  margin-top: 40px;
  background-color: #f8f9fa;
  text-align: center;
}

.navigation {
  background-color: var(--primary-color);
  padding: 10px 0;
}

.navigation ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
}

.navigation li {
  margin-right: 20px;
}

.navigation a {
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
}

.navigation a:hover {
  opacity: 0.8;
}

/* Responsive Design */
@media (max-width: 768px) {
  .container {
    padding: 0 10px;
  }
  
  .navigation ul {
    flex-direction: column;
  }
  
  .navigation li {
    margin-right: 0;
    margin-bottom: 10px;
  }
}

/* Additional Theme-Specific Styles */
${theme === StyleTheme.NEUMORPHIC ? `
.card, .btn, input, select, textarea {
  background: #E0E5EC;
  box-shadow: 9px 9px 16px rgba(163, 177, 198, 0.6), -9px -9px 16px rgba(255, 255, 255, 0.5);
  border: none;
}

.btn:hover {
  box-shadow: 6px 6px 10px rgba(163, 177, 198, 0.6), -6px -6px 10px rgba(255, 255, 255, 0.5);
}

input:focus, textarea:focus, select:focus {
  box-shadow: inset 2px 2px 5px rgba(163, 177, 198, 0.6), inset -2px -2px 5px rgba(255, 255, 255, 0.5);
}
` : ''}

${theme === StyleTheme.GLASSMORPHIC ? `
.card, .navigation, .header, .footer {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.btn {
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: var(--text-color);
}
` : ''}

${theme === StyleTheme.GRADIENT ? `
.btn {
  background: var(--primary-color);
  color: white;
}

.btn-secondary {
  background: var(--secondary-color);
}

.btn-accent {
  background: var(--accent-color);
}

.header {
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  padding: 30px 0;
  border-radius: 0 0 var(--border-radius) var(--border-radius);
}

.header h1, .header h2, .header h3 {
  color: white;
}
` : ''}
`;
}

// Apply animation and styling to a component
export function applyAnimationAndStyle(
  html: string,
  componentType: string,
  animConfig?: Partial<AnimationConfig>,
  theme: StyleTheme = StyleTheme.DEFAULT
): string {
  const animClass = getAnimationClass(componentType, animConfig);
  
  // Add animation class to the component
  if (animClass) {
    // Find the first HTML tag and add the animation class
    const tagRegex = /(<\w+)([^>]*)(>)/;
    html = html.replace(tagRegex, `$1$2 class="${animClass}"$3`);
  }
  
  return html;
}

// Made with Bob
