# 🎨 CSS Advanced - Complete Knowledge Map

## 🧠 Mindmap Overview
```
CSS Advanced
├── 🎯 Layout Systems
│   ├── Flexbox → One-dimensional layout
│   ├── Grid → Two-dimensional layout
│   ├── CSS Columns → Multi-column text layout
│   └── Positioning → Absolute, relative, fixed
├── 🎭 Advanced Selectors
│   ├── Pseudo-classes → :hover, :focus, :nth-child
│   ├── Pseudo-elements → ::before, ::after, ::first-line
│   ├── Attribute Selectors → [attr], [attr=value]
│   └── Combinators → Descendant, child, adjacent
├── ⚡ Animations & Transitions
│   ├── Transitions → Property changes over time
│   ├── Animations → Keyframe-based animations
│   ├── Transforms → 2D/3D transformations
│   └── Performance → Hardware acceleration
├── 🎨 Modern CSS Features
│   ├── CSS Variables → Custom properties
│   ├── CSS Functions → calc(), var(), clamp()
│   ├── Logical Properties → Writing mode support
│   └── Container Queries → Component-based styling
├── 🚀 Performance & Optimization
│   ├── Critical CSS → Above-the-fold styles
│   ├── CSS-in-JS → Dynamic styling
│   ├── CSS Modules → Scoped styles
│   └── PostCSS → CSS processing tools
└── 🎯 Interview Questions
    ├── Easy → Basic concepts
    ├── Medium → Intermediate topics
    └── Hard → Advanced concepts
```

## 📋 Table of Contents
- [Layout Systems](#layout-systems)
- [Advanced Selectors](#advanced-selectors)
- [Animations & Transitions](#animations--transitions)
- [Modern CSS Features](#modern-css-features)
- [Performance & Optimization](#performance--optimization)
- [CSS Interview Questions](#css-interview-questions)
  - [Easy Questions](#easy-questions)
  - [Medium Questions](#medium-questions)
  - [Hard Questions](#hard-questions)

## 🎯 Layout Systems

### Flexbox
Flexbox cho one-dimensional layout:

```css
/* Basic flexbox container */
.flex-container {
  display: flex;
  flex-direction: row; /* row, row-reverse, column, column-reverse */
  justify-content: space-between; /* flex-start, center, flex-end, space-around */
  align-items: center; /* stretch, flex-start, center, flex-end, baseline */
  flex-wrap: wrap; /* nowrap, wrap, wrap-reverse */
  gap: 20px; /* Space between flex items */
}

/* Flexbox items */
.flex-item {
  flex: 1; /* flex-grow: 1, flex-shrink: 1, flex-basis: 0% */
  flex-grow: 0; /* Don't grow */
  flex-shrink: 1; /* Allow shrinking */
  flex-basis: auto; /* Initial size */
  
  /* Shorthand: flex: <grow> <shrink> <basis> */
  flex: 0 1 200px; /* Don't grow, allow shrink, start at 200px */
}

/* Responsive flexbox */
.responsive-flex {
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .responsive-flex {
    flex-direction: row;
  }
}

/* Centering with flexbox */
.center-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* Navigation with flexbox */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

/* Card layout */
.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 300px; /* Grow, shrink, basis */
  min-width: 0; /* Allow shrinking below content size */
}
```

### CSS Grid
Grid cho two-dimensional layout:

```css
/* Basic grid container */
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  grid-template-rows: 100px 200px; /* 2 rows with specific heights */
  gap: 20px; /* Grid gap */
  grid-template-areas: 
    "header header header"
    "sidebar main main"
    "footer footer footer";
}

/* Grid areas */
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }

/* Responsive grid */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

/* Grid with named lines */
.named-grid {
  display: grid;
  grid-template-columns: [sidebar-start] 200px [main-start] 1fr [main-end];
  grid-template-rows: [header-start] 80px [content-start] 1fr [footer-start] 60px;
}

.sidebar {
  grid-column: sidebar-start;
  grid-row: header-start / footer-start;
}

.main {
  grid-column: main-start / main-end;
  grid-row: content-start / footer-start;
}

/* Auto-filling grid */
.auto-fill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

/* Grid alignment */
.aligned-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: center; /* Align items horizontally */
  align-items: center; /* Align items vertically */
  justify-content: center; /* Align grid in container */
  align-content: center; /* Align grid in container */
}
```

### CSS Columns
Multi-column text layout:

```css
/* Basic columns */
.column-text {
  column-count: 3;
  column-gap: 2rem;
  column-rule: 1px solid #ccc;
  column-width: 200px; /* Alternative to column-count */
}

/* Column breaks */
.column-break {
  break-inside: avoid; /* Prevent breaking */
  break-before: column; /* Force break before */
  break-after: column; /* Force break after */
}

/* Column spans */
.span-all {
  column-span: all; /* Span all columns */
}

/* Responsive columns */
.responsive-columns {
  column-count: 1;
  column-gap: 1rem;
}

@media (min-width: 768px) {
  .responsive-columns {
    column-count: 2;
    column-gap: 2rem;
  }
}

@media (min-width: 1200px) {
  .responsive-columns {
    column-count: 3;
    column-gap: 3rem;
  }
}
```

## 🎭 Advanced Selectors

### Pseudo-classes
Dynamic state selectors:

```css
/* Basic pseudo-classes */
.button:hover {
  background-color: #007bff;
  transform: translateY(-2px);
  transition: all 0.3s ease;
}

.button:focus {
  outline: 2px solid #007bff;
  outline-offset: 2px;
}

.button:active {
  transform: translateY(0);
}

/* Form pseudo-classes */
.input:valid {
  border-color: #28a745;
}

.input:invalid {
  border-color: #dc3545;
}

.input:required {
  border-width: 2px;
}

/* Structural pseudo-classes */
.list-item:nth-child(odd) {
  background-color: #f8f9fa;
}

.list-item:nth-child(even) {
  background-color: #ffffff;
}

.list-item:first-child {
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}

.list-item:last-child {
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
}

/* State pseudo-classes */
.checkbox:checked + label {
  color: #007bff;
  font-weight: bold;
}

.radio:checked + label::before {
  content: "✓ ";
  color: #28a745;
}

/* Link pseudo-classes */
.link:link {
  color: #007bff;
}

.link:visited {
  color: #6f42c1;
}

.link:hover {
  color: #0056b3;
  text-decoration: underline;
}

.link:active {
  color: #004085;
}
```

### Pseudo-elements
Generated content:

```css
/* Basic pseudo-elements */
.quote::before {
  content: """;
  font-size: 3rem;
  color: #007bff;
  float: left;
  margin-right: 0.5rem;
  line-height: 1;
}

.quote::after {
  content: """;
  font-size: 3rem;
  color: #007bff;
  float: right;
  margin-left: 0.5rem;
  line-height: 1;
}

/* First line and letter */
.article::first-line {
  font-weight: bold;
  color: #333;
}

.article::first-letter {
  font-size: 4rem;
  float: left;
  margin-right: 0.5rem;
  line-height: 1;
  color: #007bff;
}

/* Selection styling */
.text::selection {
  background-color: #007bff;
  color: white;
}

/* Placeholder styling */
.input::placeholder {
  color: #6c757d;
  font-style: italic;
}

/* Marker styling (for lists) */
.list-item::marker {
  color: #007bff;
  font-weight: bold;
}

/* Custom bullet points */
.custom-list {
  list-style: none;
}

.custom-list li::before {
  content: "▶";
  color: #007bff;
  margin-right: 0.5rem;
}

/* Tooltip with pseudo-element */
.tooltip {
  position: relative;
}

.tooltip::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background-color: #333;
  color: white;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 0.875rem;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.tooltip:hover::after {
  opacity: 1;
  visibility: visible;
}
```

### Attribute Selectors
Selecting by attributes:

```css
/* Basic attribute selectors */
[type="text"] {
  border: 1px solid #ccc;
}

[type^="text"] { /* Starts with */
  border: 1px solid #007bff;
}

[type$="text"] { /* Ends with */
  border: 1px solid #28a745;
}

[type*="text"] { /* Contains */
  border: 1px solid #ffc107;
}

/* Multiple attributes */
[type="text"][required] {
  border-color: #dc3545;
}

/* Partial attribute matching */
[class~="btn"] { /* Contains word */
  display: inline-block;
  padding: 0.5rem 1rem;
}

[class|="btn"] { /* Starts with word or word- */
  background-color: #007bff;
  color: white;
}

/* Case sensitivity */
[type="text" i] { /* Case insensitive */
  border: 2px solid #007bff;
}

/* Practical examples */
/* External links */
a[href^="http"]::after {
  content: " ↗";
  color: #6c757d;
}

/* File downloads */
a[href$=".pdf"]::before {
  content: "📄 ";
}

a[href$=".zip"]::before {
  content: "📦 ";
}

/* Form validation */
input[required] {
  border-left: 4px solid #dc3545;
}

input[pattern] {
  border-left: 4px solid #ffc107;
}
```

## ⚡ Animations & Transitions

### CSS Transitions
Smooth property changes:

```css
/* Basic transitions */
.button {
  background-color: #007bff;
  transition: background-color 0.3s ease;
}

.button:hover {
  background-color: #0056b3;
}

/* Multiple properties */
.card {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: 
    transform 0.3s ease,
    box-shadow 0.3s ease,
    background-color 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  background-color: #f8f9fa;
}

/* Transition timing functions */
.ease-in {
  transition-timing-function: ease-in;
}

.ease-out {
  transition-timing-function: ease-out;
}

.ease-in-out {
  transition-timing-function: ease-in-out;
}

.cubic-bezier {
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Delayed transitions */
.delayed {
  transition-delay: 0.2s;
}

.staggered > * {
  transition-delay: calc(var(--index) * 0.1s);
}

/* Conditional transitions */
.conditional {
  transition: opacity 0.3s ease;
}

.conditional:hover {
  opacity: 0.8;
}

.conditional:focus {
  opacity: 1;
  transition: opacity 0.1s ease; /* Faster transition */
}
```

### CSS Animations
Keyframe-based animations:

```css
/* Basic keyframe animation */
@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.slide-in {
  animation: slideIn 0.5s ease-out;
}

/* Complex keyframe animation */
@keyframes bounce {
  0%, 20%, 53%, 80%, 100% {
    transform: translateY(0);
  }
  40%, 43% {
    transform: translateY(-30px);
  }
  70% {
    transform: translateY(-15px);
  }
  90% {
    transform: translateY(-4px);
  }
}

.bounce {
  animation: bounce 1s ease-in-out;
}

/* Animation properties */
.animated {
  animation-name: slideIn;
  animation-duration: 0.5s;
  animation-timing-function: ease-out;
  animation-delay: 0.2s;
  animation-iteration-count: 3;
  animation-direction: alternate;
  animation-fill-mode: both;
  animation-play-state: running;
}

/* Shorthand */
.animated-shorthand {
  animation: slideIn 0.5s ease-out 0.2s 3 alternate both;
}

/* Pause/play animation */
.animated:hover {
  animation-play-state: paused;
}

/* Infinite animation */
.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Staggered animations */
.staggered > * {
  animation: fadeIn 0.5s ease-out forwards;
  opacity: 0;
}

.staggered > *:nth-child(1) { animation-delay: 0.1s; }
.staggered > *:nth-child(2) { animation-delay: 0.2s; }
.staggered > *:nth-child(3) { animation-delay: 0.3s; }
```

### CSS Transforms
2D and 3D transformations:

```css
/* 2D Transforms */
.scale {
  transform: scale(1.2);
}

.scale-x {
  transform: scaleX(1.5);
}

.scale-y {
  transform: scaleY(0.8);
}

.rotate {
  transform: rotate(45deg);
}

.translate {
  transform: translate(20px, 10px);
}

.translate-x {
  transform: translateX(20px);
}

.translate-y {
  transform: translateY(-10px);
}

.skew {
  transform: skew(10deg, 5deg);
}

/* Multiple transforms */
.multiple {
  transform: translate(20px, 10px) rotate(45deg) scale(1.2);
}

/* 3D Transforms */
.perspective {
  perspective: 1000px;
}

.rotate-3d {
  transform: rotateX(45deg) rotateY(45deg);
}

.translate-3d {
  transform: translate3d(20px, 10px, 50px);
}

.scale-3d {
  transform: scale3d(1.2, 0.8, 1.5);
}

/* Transform origin */
.origin-center {
  transform-origin: center;
}

.origin-top-left {
  transform-origin: top left;
}

.origin-custom {
  transform-origin: 25% 75%;
}

/* Hardware acceleration */
.hardware-accelerated {
  transform: translateZ(0);
  will-change: transform;
}

/* Transform with transitions */
.smooth-transform {
  transition: transform 0.3s ease;
}

.smooth-transform:hover {
  transform: scale(1.1) rotate(5deg);
}
```

## 🎨 Modern CSS Features

### CSS Variables (Custom Properties)
Dynamic CSS values:

```css
/* Root variables */
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --success-color: #28a745;
  --danger-color: #dc3545;
  --warning-color: #ffc107;
  --info-color: #17a2b8;
  
  --font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  --font-size-base: 1rem;
  --line-height-base: 1.5;
  
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 3rem;
  
  --border-radius: 0.375rem;
  --box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
  --transition: all 0.15s ease-in-out;
}

/* Using variables */
.button {
  background-color: var(--primary-color);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius);
  font-family: var(--font-family);
  transition: var(--transition);
}

.button:hover {
  background-color: color-mix(in srgb, var(--primary-color) 80%, black);
  transform: translateY(-2px);
  box-shadow: var(--box-shadow);
}

/* Fallback values */
.text {
  color: var(--text-color, #333);
  font-size: var(--font-size, 1rem);
}

/* Dynamic variables */
.theme-dark {
  --bg-color: #1a1a1a;
  --text-color: #ffffff;
  --border-color: #333333;
}

.theme-light {
  --bg-color: #ffffff;
  --text-color: #333333;
  --border-color: #e0e0e0;
}

/* Component-specific variables */
.card {
  --card-padding: var(--spacing-md);
  --card-border-radius: var(--border-radius);
  --card-shadow: var(--box-shadow);
  
  padding: var(--card-padding);
  border-radius: var(--card-border-radius);
  box-shadow: var(--card-shadow);
}

/* CSS variables in JavaScript */
:root {
  --scrollbar-width: 0px;
}

/* JavaScript can update this */
document.documentElement.style.setProperty('--scrollbar-width', '16px');
```

### CSS Functions
Built-in CSS functions:

```css
/* calc() function */
.responsive-width {
  width: calc(100% - 2rem);
  height: calc(100vh - 100px);
  margin: calc(var(--spacing-md) / 2);
}

/* min() and max() functions */
.responsive-text {
  font-size: min(4vw, 2rem);
  width: max(300px, 50%);
}

/* clamp() function */
.fluid-text {
  font-size: clamp(1rem, 4vw, 2rem);
  line-height: clamp(1.2, 1.5, 2);
}

/* var() function with fallbacks */
.text {
  color: var(--text-color, var(--fallback-color, #333));
}

/* attr() function */
.tooltip::after {
  content: attr(data-tooltip);
}

/* url() function */
.background {
  background-image: url('data:image/svg+xml,<svg>...</svg>');
}

/* color-mix() function */
.button-secondary {
  background-color: color-mix(in srgb, var(--primary-color) 20%, white);
}

.button-dark {
  background-color: color-mix(in srgb, var(--primary-color) 80%, black);
}

/* Custom property with calc */
:root {
  --header-height: 60px;
  --sidebar-width: 250px;
  --main-content-height: calc(100vh - var(--header-height));
  --main-content-width: calc(100vw - var(--sidebar-width));
}
```

### Logical Properties
Writing mode support:

```css
/* Logical properties for RTL support */
.text {
  margin-inline-start: 1rem; /* margin-left in LTR, margin-right in RTL */
  margin-inline-end: 1rem;   /* margin-right in LTR, margin-left in RTL */
  padding-block-start: 1rem; /* padding-top */
  padding-block-end: 1rem;   /* padding-bottom */
}

/* Logical sizing */
.container {
  width: fit-content;
  height: fit-content;
  min-width: min-content;
  max-width: max-content;
}

/* Logical borders */
.border {
  border-inline-start: 2px solid var(--primary-color);
  border-block-end: 1px solid var(--border-color);
}

/* Logical positioning */
.positioned {
  inset-block-start: 0;    /* top in horizontal writing mode */
  inset-inline-end: 0;     /* right in LTR, left in RTL */
}

/* Writing mode support */
.vertical-text {
  writing-mode: vertical-rl;
  text-orientation: mixed;
}

/* Logical flow */
.flow {
  display: flex;
  flex-direction: column;
}

[dir="rtl"] .flow {
  flex-direction: column-reverse;
}
```

## 🚀 Performance & Optimization

### Critical CSS
Above-the-fold styles:

```css
/* Critical CSS for above-the-fold content */
.critical {
  /* Inline critical styles */
  display: block;
  width: 100%;
  height: 100vh;
  background-color: #ffffff;
}

/* Non-critical styles loaded asynchronously */
.non-critical {
  /* These styles can be loaded later */
  animation: fadeIn 0.5s ease-out;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

/* CSS loading strategies */
/* 1. Inline critical CSS */
/* 2. Async load non-critical CSS */
/* 3. Preload important CSS files */

/* Preload critical resources */
<link rel="preload" href="critical.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="critical.css"></noscript>
```

### CSS-in-JS
Dynamic styling in JavaScript:

```css
/* CSS-in-JS example with styled-components approach */
/* This would be in JavaScript, but showing the CSS output */

.dynamic-button {
  background-color: var(--button-bg, #007bff);
  color: var(--button-color, white);
  padding: var(--button-padding, 0.5rem 1rem);
  border-radius: var(--button-radius, 0.375rem);
  transition: all 0.3s ease;
}

.dynamic-button:hover {
  background-color: var(--button-hover-bg, #0056b3);
  transform: translateY(-2px);
}

/* CSS custom properties for dynamic values */
:root {
  --theme-color: #007bff;
  --theme-hover: #0056b3;
}

/* JavaScript can update these */
document.documentElement.style.setProperty('--theme-color', newColor);
```

### CSS Modules
Scoped styles:

```css
/* CSS Modules automatically scope classes */
.button {
  background-color: #007bff;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
}

/* Generated class name: Button_button_abc123 */
/* This prevents style conflicts */

/* Composition with CSS Modules */
.common {
  /* Common styles */
}

.primary {
  composes: common;
  background-color: #007bff;
}

.secondary {
  composes: common;
  background-color: #6c757d;
}
```

### PostCSS
CSS processing tools:

```css
/* PostCSS can transform modern CSS to browser-compatible CSS */

/* Input (modern CSS) */
.custom-property {
  color: var(--primary-color);
}

/* Output (processed CSS) */
.custom-property {
  color: #007bff;
}

/* Autoprefixer example */
.flexbox {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* PostCSS adds vendor prefixes */
.flexbox {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
}
```

## 🎯 CSS Interview Questions

### 📚 Easy Questions

#### 1. Block vs Inline vs Inline-Block
**Q: What's the difference between `block`, `inline`, and `inline-block`?**

**A:** 
- **`display: block`**: 
  - Takes full width of parent
  - Starts on new line
  - Respects width/height properties
  - Examples: `<div>`, `<p>`, `<section>`
  
- **`display: inline`**: 
  - Only takes space needed for content
  - Doesn't start on new line
  - Ignores width/height properties
  - Examples: `<span>`, `<a>`, `<strong>`
  
- **`display: inline-block`**: 
  - Combines both behaviors
  - Takes only space needed (like inline)
  - Respects width/height (like block)
  - Doesn't start on new line
  - Perfect for horizontal navigation

```css
/* Examples */
.block-element {
  display: block;
  width: 200px;
  height: 100px;
  background: blue;
}

.inline-element {
  display: inline;
  width: 200px; /* Ignored */
  height: 100px; /* Ignored */
  background: red;
}

.inline-block-element {
  display: inline-block;
  width: 200px;
  height: 100px;
  background: green;
}
```

#### 2. SVG Styling
**Q: Are you familiar with styling SVG?**

**A:** Yes! SVG can be styled with CSS:

```css
/* Basic SVG styling */
svg {
  width: 100px;
  height: 100px;
}

/* Style SVG elements */
circle {
  fill: #007bff;
  stroke: #0056b3;
  stroke-width: 2;
}

rect {
  fill: #28a745;
  rx: 5; /* border-radius equivalent */
}

/* SVG with CSS classes */
.icon {
  fill: currentColor; /* Inherits text color */
  transition: fill 0.3s ease;
}

.icon:hover {
  fill: #007bff;
}

/* Responsive SVG */
.responsive-svg {
  width: 100%;
  height: auto;
  max-width: 300px;
}
```

#### 3. JavaScript CSS Manipulation
**Q: How do you manipulate CSS styles using JavaScript?**

**A:** Multiple approaches:

```javascript
// 1. Direct style manipulation
element.style.backgroundColor = 'red';
element.style.fontSize = '16px';

// 2. CSS custom properties
element.style.setProperty('--primary-color', '#007bff');

// 3. ClassList manipulation
element.classList.add('active');
element.classList.remove('inactive');
element.classList.toggle('visible');

// 4. Computed styles
const computedStyle = window.getComputedStyle(element);
const fontSize = computedStyle.fontSize;

// 5. CSS Object Model (CSSOM)
element.style.cssText = 'color: red; font-size: 16px;';

// 6. Dynamic stylesheet creation
const style = document.createElement('style');
style.textContent = '.dynamic { color: red; }';
document.head.appendChild(style);
```

### 📖 Medium Questions

#### 1. CSS Box Model
**Q: Explain the box model and different box-sizing values.**

**A:** The CSS box model consists of content, padding, border, and margin:

```css
/* Default box model (content-box) */
.default-box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
  /* Total width = 200 + (20*2) + (5*2) = 250px */
}

/* Border-box model */
.border-box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
  /* Total width = 200px (includes padding and border) */
}

/* Universal border-box */
* {
  box-sizing: border-box;
}
```

**Box Model Components:**
- **Content**: Actual content area
- **Padding**: Space between content and border
- **Border**: Line around padding
- **Margin**: Space outside border

#### 2. CSS Display Property
**Q: What is the CSS `display` property and examples?**

**A:** Controls how an element is rendered:

```css
/* Common display values */
.block { display: block; }
.inline { display: inline; }
.inline-block { display: inline-block; }
.flex { display: flex; }
.grid { display: grid; }
.none { display: none; }
.contents { display: contents; }
.table { display: table; }
.table-cell { display: table-cell; }

/* Flexbox example */
.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Grid example */
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
```

#### 3. CSS Positioning
**Q: Difference between positioning values?**

**A:** Five positioning types:

```css
/* Static (default) */
.static {
  position: static;
  top: 20px; /* Ignored */
}

/* Relative */
.relative {
  position: relative;
  top: 20px; /* Moves 20px from normal position */
  left: 20px;
}

/* Absolute */
.absolute {
  position: absolute;
  top: 0; /* Positioned relative to nearest positioned ancestor */
  right: 0;
}

/* Fixed */
.fixed {
  position: fixed;
  top: 20px; /* Positioned relative to viewport */
  right: 20px;
}

/* Sticky */
.sticky {
  position: sticky;
  top: 0; /* Sticks when scrolling reaches top */
}
```

#### 4. Responsive vs Mobile-First
**Q: Responsive vs Mobile-First strategy?**

**A:** 
- **Responsive Design**: Adapts to different screen sizes
- **Mobile-First**: Start with mobile, enhance for larger screens

```css
/* Mobile-first approach */
.container {
  width: 100%;
  padding: 1rem;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    width: 750px;
    margin: 0 auto;
  }
}

/* Desktop and up */
@media (min-width: 1200px) {
  .container {
    width: 1170px;
  }
}

/* Traditional responsive (not mobile-first) */
@media (max-width: 767px) {
  .container {
    width: 100%;
  }
}
```

#### 5. CSS Media Queries
**Q: Examples of `@media` properties other than `screen`?**

**A:** Various media types and features:

```css
/* Media types */
@media print { /* Print styles */ }
@media speech { /* Screen reader styles */ }
@media all { /* All devices */ }

/* Media features */
@media (orientation: landscape) { /* Landscape mode */ }
@media (orientation: portrait) { /* Portrait mode */ }
@media (prefers-color-scheme: dark) { /* Dark mode preference */ }
@media (prefers-reduced-motion: reduce) { /* Accessibility */ }
@media (hover: hover) { /* Devices with hover capability */ }
@media (pointer: fine) { /* Mouse/trackpad */ }
@media (pointer: coarse) { /* Touch devices */ }
@media (min-resolution: 2dppx) { /* High DPI displays */ }
```

#### 6. CSS Floats
**Q: How do floats work?**

**A:** Floats remove elements from normal document flow:

```css
/* Basic float */
.float-left {
  float: left;
  width: 200px;
  margin-right: 20px;
}

.float-right {
  float: right;
  width: 200px;
  margin-left: 20px;
}

/* Clear floats */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* Modern alternative to floats */
.flex-container {
  display: flex;
  gap: 20px;
}
```

#### 7. CSS Pseudo-elements
**Q: What are pseudo-elements and their uses?**

**A:** Generated content that doesn't exist in HTML:

```css
/* ::before and ::after */
.tooltip::before {
  content: "Info: ";
  color: #007bff;
}

.quote::after {
  content: """;
  font-size: 2rem;
  color: #6c757d;
}

/* ::first-line and ::first-letter */
.article::first-line {
  font-weight: bold;
  color: #333;
}

.article::first-letter {
  font-size: 3rem;
  float: left;
  margin-right: 0.5rem;
  color: #007bff;
}

/* ::selection */
.text::selection {
  background-color: #007bff;
  color: white;
}
```

#### 8. CSS Preprocessors
**Q: Advantages/disadvantages of CSS preprocessors?**

**A:** 
**Advantages:**
- Variables and mixins
- Nesting capabilities
- Mathematical operations
- Functions and loops
- Better organization

**Disadvantages:**
- Additional build step
- Learning curve
- Debugging complexity
- Browser dev tools show compiled CSS

```scss
// SCSS example
$primary-color: #007bff;
$border-radius: 0.375rem;

@mixin button-style($bg-color) {
  background-color: $bg-color;
  border-radius: $border-radius;
  padding: 0.5rem 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: darken($bg-color, 10%);
  }
}

.button {
  @include button-style($primary-color);
}
```

#### 9. CSS Grid Systems
**Q: Grid system preferences?**

**A:** Modern CSS Grid vs traditional frameworks:

```css
/* CSS Grid (modern approach) */
.grid-system {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
}

.col-1 { grid-column: span 1; }
.col-6 { grid-column: span 6; }
.col-12 { grid-column: span 12; }

/* Responsive grid */
@media (max-width: 768px) {
  .col-6 { grid-column: span 12; }
}

/* Traditional Bootstrap-like classes */
.row {
  display: flex;
  flex-wrap: wrap;
  margin: 0 -15px;
}

.col {
  flex: 1;
  padding: 0 15px;
}
```

#### 10. CSS Flexbox and Grid
**Q: Experience with Flexbox and Grid?**

**A:** Modern layout systems:

```css
/* Flexbox for one-dimensional layouts */
.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
}

/* Grid for two-dimensional layouts */
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  grid-template-areas: 
    "header header header"
    "sidebar main main"
    "footer footer footer";
  gap: 20px;
}

/* Combining both */
.page-layout {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.content {
  display: flex;
  gap: 20px;
}
```

#### 11. Media Queries Implementation
**Q: Experience with media queries?**

**A:** Responsive design implementation:

```css
/* Breakpoint system */
:root {
  --mobile: 480px;
  --tablet: 768px;
  --desktop: 1024px;
  --large: 1200px;
}

/* Mobile-first approach */
.container {
  width: 100%;
  padding: 1rem;
}

@media (min-width: 768px) {
  .container {
    width: 750px;
    margin: 0 auto;
  }
}

@media (min-width: 1024px) {
  .container {
    width: 970px;
  }
}

/* Container queries (modern) */
.card {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 200px 1fr;
  }
}
```

#### 12. CSS Performance Gotchas
**Q: CSS performance optimization tips?**

**A:** 
- **Avoid expensive properties**: `transform`, `opacity` over `position`
- **Use will-change**: Hint to browser about animations
- **Minimize reflows**: Batch DOM changes
- **Efficient selectors**: Avoid deep nesting
- **Critical CSS**: Inline above-the-fold styles

```css
/* Performance optimizations */
.optimized {
  /* Use transform instead of position changes */
  transform: translateX(100px);
  
  /* Hint to browser */
  will-change: transform;
  
  /* Hardware acceleration */
  transform: translateZ(0);
}

/* Avoid expensive selectors */
/* Bad */
.container div div div p { }

/* Good */
.container .content p { }
```

#### 13. CSS Preprocessor Experience
**Q: CSS preprocessor preferences?**

**A:** 
**Sass/SCSS**: Most popular, mature ecosystem
**Less**: Simpler syntax, good for beginners
**Stylus**: Most flexible, minimal syntax

```scss
// SCSS features
$variables: #007bff;
$spacing: 1rem;

@mixin responsive($breakpoint) {
  @if $breakpoint == tablet {
    @media (min-width: 768px) { @content; }
  }
}

.component {
  color: $variables;
  margin: $spacing;
  
  @include responsive(tablet) {
    margin: $spacing * 2;
  }
}
```

#### 14. CSS Frameworks
**Q: CSS frameworks used in production?**

**A:** 
**Bootstrap**: Most popular, comprehensive
**Tailwind CSS**: Utility-first, highly customizable
**Material-UI**: Google's design system
**Bulma**: Modern, no JavaScript dependency

```css
/* Tailwind CSS approach */
.button {
  @apply bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded;
}

/* Bootstrap approach */
.btn-primary {
  background-color: #007bff;
  border-color: #007bff;
  color: white;
}
```

#### 15. CSS Selector Specificity
**Q: How does CSS specificity work?**

**A:** Specificity determines which styles apply:

```css
/* Specificity hierarchy (highest to lowest) */
/* 1. Inline styles */
/* 2. ID selectors */
#header { } /* Specificity: 0,1,0,0 */

/* 3. Class selectors, attributes, pseudo-classes */
.header { } /* Specificity: 0,0,1,0 */
[type="text"] { } /* Specificity: 0,0,1,0 */
:hover { } /* Specificity: 0,0,1,0 */

/* 4. Element selectors, pseudo-elements */
div { } /* Specificity: 0,0,0,1 */
::before { } /* Specificity: 0,0,0,1 */

/* 5. Universal selector */
* { } /* Specificity: 0,0,0,0 */

/* Calculating specificity */
#header .nav li a { } /* 0,1,2,2 */
.header .nav li a { } /* 0,0,2,2 */
/* First rule wins due to ID selector */
```

#### 16. Content Hiding Techniques
**Q: Ways to visually hide content for screen readers?**

**A:** Multiple approaches for accessibility:

```css
/* Screen reader only */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Visually hidden but accessible */
.visually-hidden {
  position: absolute !important;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

/* Hidden from all */
.hidden {
  display: none;
}

/* Hidden from screen readers */
.aria-hidden {
  aria-hidden: "true";
}
```

#### 17. CSS Clearing Techniques
**Q: CSS clearing methods and when to use?**

**A:** Different approaches for different contexts:

```css
/* 1. Clearfix (most common) */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* 2. Overflow hidden */
.container {
  overflow: hidden;
}

/* 3. Clear property */
.clear-left { clear: left; }
.clear-right { clear: right; }
.clear-both { clear: both; }

/* 4. Modern flexbox approach */
.flex-container {
  display: flex;
  flex-wrap: wrap;
}

/* 5. Grid approach */
.grid-container {
  display: grid;
}
```

### 🚀 Hard Questions

#### 1. Block Formatting Context (BFC)
**Q: What is BFC and how does it work?**

**A:** BFC is a CSS rendering context that creates an isolated environment:

```css
/* Creating BFC */
.bfc {
  /* Any of these creates a BFC */
  display: flex;
  display: grid;
  display: table;
  overflow: hidden;
  overflow: auto;
  overflow: scroll;
  position: absolute;
  position: fixed;
  float: left;
  float: right;
}

/* BFC prevents margin collapse */
.container {
  overflow: hidden; /* Creates BFC */
}

.child {
  margin: 20px;
  /* Margins won't collapse with parent */
}
```

**BFC Characteristics:**
- Contains floating elements
- Prevents margin collapse
- Isolates content from outside
- Creates new stacking context

#### 2. CSS Z-Index and Stacking Context
**Q: How does z-index and stacking context work?**

**A:** Z-index only works within the same stacking context:

```css
/* Stacking context creation */
.stacking-context {
  position: relative;
  z-index: 1; /* Creates new stacking context */
}

/* Z-index only works within same context */
.overlay {
  position: absolute;
  z-index: 1000; /* Only relative to parent context */
}

/* Global stacking context */
.global-overlay {
  position: fixed;
  z-index: 9999; /* Global context */
}

/* Stacking context hierarchy */
.root { z-index: 1; }
  .child { z-index: 10; } /* Relative to root */
    .grandchild { z-index: 100; } /* Relative to child */
```

#### 3. CSS Sprites Implementation
**Q: How to implement CSS sprites?**

**A:** Combining multiple images into one for performance:

```css
/* CSS sprite implementation */
.icon {
  background-image: url('sprites.png');
  background-repeat: no-repeat;
  display: inline-block;
}

.icon-home {
  width: 32px;
  height: 32px;
  background-position: 0 0;
}

.icon-user {
  width: 32px;
  height: 32px;
  background-position: -32px 0;
}

.icon-settings {
  width: 32px;
  height: 32px;
  background-position: -64px 0;
}

/* Modern alternative with CSS */
.icon {
  background-image: url('icon.svg');
  background-size: contain;
}
```

#### 4. CSS Selector Matching
**Q: How do browsers match CSS selectors?**

**A:** Right-to-left parsing for efficiency:

```css
/* Browser parses right to left */
.container .nav .item a { }
/* 1. Find all <a> elements
   2. Check if parent has .item class
   3. Check if parent has .nav class
   4. Check if parent has .container class */

/* Efficient selectors */
.container a { } /* Better than .container .nav .item a */

/* Avoid universal selectors */
* { } /* Expensive - checks every element */

/* Use specific selectors */
#header { } /* Very fast - ID lookup */
.header { } /* Fast - class lookup */
div { } /* Slower - element lookup */
```

#### 5. Retina Graphics Support
**Q: Experience with retina graphics?**

**A:** High DPI display support:

```css
/* Retina image support */
.retina-image {
  background-image: url('image.png');
  background-size: 200px 100px;
}

/* High DPI media query */
@media (-webkit-min-device-pixel-ratio: 2),
       (min-resolution: 192dpi) {
  .retina-image {
    background-image: url('image@2x.png');
  }
}

/* Modern approach with srcset */
<img src="image.png" 
     srcset="image@2x.png 2x, image@3x.png 3x"
     alt="Responsive image">

/* CSS with image-set() */
.background {
  background-image: image-set(
    url('image.png') 1x,
    url('image@2x.png') 2x
  );
}
```

#### 6. Feature-Constrained Browser Support
**Q: How to serve pages for older browsers?**

**A:** Progressive enhancement strategies:

```css
/* Modern CSS with fallbacks */
.container {
  /* Fallback for older browsers */
  display: block;
  width: 100%;
  
  /* Modern layout */
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

/* CSS feature detection */
@supports (display: grid) {
  .container {
    display: grid;
  }
}

@supports not (display: grid) {
  .container {
    display: flex;
    flex-wrap: wrap;
  }
}

/* Polyfills and fallbacks */
.fallback {
  /* Provide alternative layout */
}
```

#### 7. Responsive vs Adaptive Design
**Q: Difference between responsive and adaptive design?**

**A:** 
**Responsive**: Fluid layouts that adapt continuously
**Adaptive**: Fixed breakpoints with different layouts

```css
/* Responsive (fluid) */
.responsive {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
}

/* Adaptive (fixed breakpoints) */
.adaptive {
  width: 320px; /* Mobile */
}

@media (min-width: 768px) {
  .adaptive {
    width: 768px; /* Tablet */
  }
}

@media (min-width: 1024px) {
  .adaptive {
    width: 1024px; /* Desktop */
  }
}
```

#### 8. Browser-Specific Styling Issues
**Q: How to fix browser-specific CSS issues?**

**A:** Multiple approaches:

```css
/* 1. CSS Reset/Normalize */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* 2. Vendor prefixes */
.flexbox {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
}

/* 3. Browser-specific hacks */
/* IE only */
@media screen\9 {
  .ie-only { }
}

/* Firefox only */
@-moz-document url-prefix() {
  .firefox-only { }
}

/* 4. Feature detection */
@supports (display: grid) {
  .grid-layout { }
}

/* 5. Modern approach - PostCSS autoprefixer */
.flexbox {
  display: flex; /* Autoprefixer adds vendor prefixes */
}
```

#### 9. Translate vs Absolute Positioning
**Q: When to use `translate()` vs `absolute` positioning?**

**A:** Performance and use case considerations:

```css
/* Transform (better performance) */
.animated {
  transform: translateX(100px);
  /* Uses GPU, better performance */
  /* Doesn't affect document flow */
}

/* Absolute positioning */
.positioned {
  position: absolute;
  left: 100px;
  /* Uses CPU, can cause reflow */
  /* Removes from document flow */
}

/* Use cases */
/* Transform: animations, hover effects */
.hover-effect:hover {
  transform: translateY(-5px);
}

/* Absolute: layout positioning */
.modal {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

#### 10. CSS Reset vs Normalize
**Q: Difference between CSS reset and normalize?**

**A:** 
**CSS Reset**: Removes all default styles
**CSS Normalize**: Preserves useful defaults, fixes inconsistencies

```css
/* CSS Reset (Eric Meyer's) */
html, body, div, span, applet, object, iframe,
h1, h2, h3, h4, h5, h6, p, blockquote, pre,
a, abbr, acronym, address, big, cite, code,
del, dfn, em, img, ins, kbd, q, s, samp,
small, strike, strong, sub, sup, tt, var,
b, u, i, center, dl, dt, dd, ol, ul, li,
fieldset, form, label, legend, table, caption,
tbody, tfoot, thead, tr, th, td {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}

/* CSS Normalize (preserves useful defaults) */
html {
  line-height: 1.15;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
}

/* Modern approach - CSS custom properties */
:root {
  --reset-margin: 0;
  --reset-padding: 0;
}
```

## 📚 Additional Resources
- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [CSS Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [CSS Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Container_Queries)
- [CSS Interview Questions](https://github.com/h5bp/Front-end-Developer-Interview-Questions#css-questions)
- [CSS Performance Best Practices](https://developer.mozilla.org/en-US/docs/Learn/Performance/CSS) 