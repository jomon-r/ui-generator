# Animation and Styling System Guide

This guide explains how to use the animation and styling system in the UI Generator.

## Overview

The UI Generator now includes a comprehensive animation and styling system that allows you to:

- Apply various animation effects to UI components
- Choose from multiple style themes
- Customize animation timing and delays
- Enable responsive design and dark mode support

## Style Themes

The following style themes are available:

| Theme | Description |
|-------|-------------|
| `MODERN` | Clean, modern design with rounded corners and subtle shadows |
| `MINIMAL` | Minimalist design with less visual elements |
| `COLORFUL` | Vibrant colors and playful design elements |
| `DARK` | Dark mode with light text on dark backgrounds |
| `LIGHT` | Light mode with dark text on light backgrounds |
| `GRADIENT` | Uses gradient backgrounds for buttons and elements |
| `NEUMORPHIC` | Soft UI style with embossed and debossed elements |
| `GLASSMORPHIC` | Frosted glass effect with transparency and blur |
| `RETRO` | Vintage-inspired design with bold colors |
| `CORPORATE` | Professional design suitable for business applications |
| `PLAYFUL` | Fun and engaging design with rounded shapes |
| `ELEGANT` | Sophisticated design with refined typography |

## Animation Types

The following animation types are available:

| Animation | Description |
|-----------|-------------|
| `FADE_IN` | Element fades in from transparent to opaque |
| `SLIDE_UP` | Element slides up from below |
| `SLIDE_DOWN` | Element slides down from above |
| `SLIDE_LEFT` | Element slides in from the right |
| `SLIDE_RIGHT` | Element slides in from the left |
| `ZOOM_IN` | Element scales up from smaller size |
| `ZOOM_OUT` | Element scales down from larger size |
| `BOUNCE` | Element bounces into place |
| `PULSE` | Element pulsates with size changes |
| `FLIP` | Element flips into view |
| `SHAKE` | Element shakes horizontally |
| `ROTATE` | Element rotates into place |
| `SWING` | Element swings into place |
| `TADA` | Element scales and rotates slightly |
| `WOBBLE` | Element wobbles into place |
| `JELLO` | Element distorts with a jelly-like effect |
| `HEARTBEAT` | Element pulsates like a heartbeat |

## Animation Timing

The following animation timing options are available:

| Timing | Duration |
|--------|----------|
| `FAST` | 0.3 seconds |
| `MEDIUM` | 0.5 seconds |
| `SLOW` | 0.8 seconds |
| `VERY_SLOW` | 1.2 seconds |

## Usage

### In the UI Generator

When generating UI components, you can specify animation and styling options:

```typescript
const components = generateUIFromText("Create a login form", {
  styleTheme: StyleTheme.MODERN,
  includeAnimations: true,
  responsiveDesign: true,
  darkMode: false,
  customFonts: ['Roboto', 'Open Sans']
});
```

### In the Code Generator

When generating HTML, CSS, and JavaScript code, you can specify animation and styling options:

```typescript
const code = generateCode(tokens, {
  styleTheme: StyleTheme.MODERN,
  includeAnimations: true,
  responsiveDesign: true,
  darkMode: false,
  customFonts: ['Roboto', 'Open Sans']
});
```

## Default Animations by Component Type

Different component types have default animations assigned to them:

| Component Type | Default Animation |
|----------------|-------------------|
| `header` | `SLIDE_DOWN` |
| `button` | `ZOOM_IN` |
| `form` | `FADE_IN` |
| `image` | `ZOOM_IN` |
| `card` | `SLIDE_UP` |
| `text` | `FADE_IN` |
| `navigation` | `SLIDE_LEFT` |
| `footer` | `SLIDE_UP` |

## Customizing Animations

You can customize animations for specific components by modifying their metadata:

```typescript
// Get components
const components = generateUIFromText("Create a card with title Hello");

// Customize animation for the first component
if (components[0].metadata && components[0].metadata.animation) {
  components[0].metadata.animation.type = AnimationType.BOUNCE;
  components[0].metadata.animation.timing = AnimationTiming.SLOW;
  components[0].metadata.animation.delay = 500;
  components[0].metadata.animation.repeat = true;
}
```

## Responsive Design

When the `responsiveDesign` option is enabled, the generated CSS includes media queries for different screen sizes:

- Mobile: < 576px
- Tablet: 577px - 768px
- Small Desktop: 769px - 992px
- Large Desktop: > 993px

## Dark Mode

When the `darkMode` option is enabled, the generated CSS includes styles for dark mode using the `prefers-color-scheme` media query.

## Custom Fonts

You can specify custom fonts to be included in the generated HTML:

```typescript
const components = generateUIFromText("Create a header", {
  customFonts: ['Montserrat', 'Lato']
});
```

This will include the specified Google Fonts in the generated HTML.