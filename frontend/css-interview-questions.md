# 🎯 CSS Interview Questions

## 🟢 Easy Questions

### 1. Block vs Inline vs Inline-Block
**Q: What's the difference between `block`, `inline`, and `inline-block`?**

**A:** 
- **`block`**: Full width, new line, respects width/height
- **`inline`**: Content width only, no new line, ignores width/height  
- **`inline-block`**: Content width + respects width/height, no new line

```css
.block { display: block; width: 200px; height: 100px; }
.inline { display: inline; width: 200px; height: 100px; /* ignored */ }
.inline-block { display: inline-block; width: 200px; height: 100px; }
```

### 2. SVG Styling
**Q: Are you familiar with styling SVG?**

**A:** Yes! SVG can be styled with CSS:

```css
svg { width: 100px; height: 100px; }
circle { fill: #007bff; stroke: #0056b3; stroke-width: 2; }
.icon { fill: currentColor; transition: fill 0.3s ease; }
```

### 3. JavaScript CSS Manipulation
**Q: How do you manipulate CSS styles using JavaScript?**

**A:** Multiple approaches:

```javascript
// Direct manipulation
element.style.backgroundColor = 'red';

// CSS custom properties
element.style.setProperty('--primary-color', '#007bff');

// ClassList
element.classList.add('active');

// Computed styles
const fontSize = window.getComputedStyle(element).fontSize;
```

## 🟡 Medium Questions

### 1. CSS Box Model
**Q: Explain the box model and box-sizing values.**

**A:** Content + Padding + Border + Margin:

```css
/* content-box (default) */
.default { width: 200px; padding: 20px; border: 5px; }
/* Total width = 200 + 40 + 10 = 250px */

/* border-box */
.border-box { box-sizing: border-box; width: 200px; }
/* Total width = 200px (includes padding and border) */
```

### 2. CSS Display Property
**Q: What is the CSS `display` property and examples?**

**A:** Controls element rendering:

```css
.block { display: block; }
.flex { display: flex; }
.grid { display: grid; }
.none { display: none; }
.inline-block { display: inline-block; }
```

### 3. CSS Positioning
**Q: Difference between positioning values?**

**A:** Five types:

```css
.static { position: static; } /* Default, ignores top/left */
.relative { position: relative; top: 20px; } /* From normal position */
.absolute { position: absolute; top: 0; } /* Nearest positioned ancestor */
.fixed { position: fixed; top: 20px; } /* Viewport */
.sticky { position: sticky; top: 0; } /* Sticks when scrolling */
```

### 4. Responsive vs Mobile-First
**Q: Responsive vs Mobile-First strategy?**

**A:** 
- **Responsive**: Adapts to all screen sizes
- **Mobile-First**: Start mobile, enhance for larger screens

```css
/* Mobile-first */
.container { width: 100%; }
@media (min-width: 768px) { .container { width: 750px; } }
@media (min-width: 1200px) { .container { width: 1170px; } }
```

### 5. CSS Media Queries
**Q: Examples of `@media` properties other than `screen`?**

**A:** Various types and features:

```css
@media print { /* Print styles */ }
@media (orientation: landscape) { /* Landscape mode */ }
@media (prefers-color-scheme: dark) { /* Dark mode */ }
@media (hover: hover) { /* Hover capability */ }
@media (pointer: fine) { /* Mouse/trackpad */ }
```

### 6. CSS Floats
**Q: How do floats work?**

**A:** Remove elements from normal document flow:

```css
.float-left { float: left; width: 200px; }
.float-right { float: right; width: 200px; }

/* Clear floats */
.clearfix::after { content: ""; display: table; clear: both; }
```

### 7. CSS Pseudo-elements
**Q: What are pseudo-elements and their uses?**

**A:** Generated content:

```css
.tooltip::before { content: "Info: "; color: #007bff; }
.quote::after { content: """; font-size: 2rem; }
.article::first-line { font-weight: bold; }
.article::first-letter { font-size: 3rem; float: left; }
.text::selection { background-color: #007bff; color: white; }
```

### 8. CSS Preprocessors
**Q: Advantages/disadvantages of CSS preprocessors?**

**A:** 
**Advantages**: Variables, mixins, nesting, functions
**Disadvantages**: Build step, learning curve, debugging complexity

```scss
$primary-color: #007bff;
@mixin button-style($bg-color) {
  background-color: $bg-color;
  &:hover { background-color: darken($bg-color, 10%); }
}
```

### 9. CSS Grid Systems
**Q: Grid system preferences?**

**A:** Modern CSS Grid vs traditional frameworks:

```css
/* CSS Grid */
.grid-system { display: grid; grid-template-columns: repeat(12, 1fr); }
.col-6 { grid-column: span 6; }

/* Traditional */
.row { display: flex; flex-wrap: wrap; }
.col { flex: 1; }
```

### 10. CSS Flexbox and Grid
**Q: Experience with Flexbox and Grid?**

**A:** Modern layout systems:

```css
/* Flexbox - one-dimensional */
.flex-container { display: flex; justify-content: space-between; }

/* Grid - two-dimensional */
.grid-container { 
  display: grid; 
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
}
```

### 11. CSS Selector Specificity
**Q: How does CSS specificity work?**

**A:** Hierarchy (highest to lowest):

```css
/* 1. Inline styles */
/* 2. ID selectors */
#header { } /* 0,1,0,0 */

/* 3. Class selectors, attributes, pseudo-classes */
.header { } /* 0,0,1,0 */

/* 4. Element selectors, pseudo-elements */
div { } /* 0,0,0,1 */

/* 5. Universal selector */
* { } /* 0,0,0,0 */
```

### 12. Content Hiding Techniques
**Q: Ways to visually hide content for screen readers?**

**A:** Multiple approaches:

```css
/* Screen reader only */
.sr-only {
  position: absolute; width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}

/* Hidden from all */
.hidden { display: none; }
```

## 🔴 Hard Questions

### 1. Block Formatting Context (BFC)
**Q: What is BFC and how does it work?**

**A:** CSS rendering context that creates isolated environment:

```css
/* Creating BFC */
.bfc { 
  display: flex; /* or grid, table, overflow: hidden, etc. */
  position: absolute; /* or fixed */
  float: left; /* or right */
}
```

**Characteristics**: Contains floats, prevents margin collapse, isolates content

### 2. CSS Z-Index and Stacking Context
**Q: How does z-index and stacking context work?**

**A:** Z-index only works within same stacking context:

```css
.stacking-context { position: relative; z-index: 1; }
.overlay { position: absolute; z-index: 1000; /* Relative to parent */ }
```

### 3. CSS Sprites Implementation
**Q: How to implement CSS sprites?**

**A:** Combine multiple images into one:

```css
.icon { background-image: url('sprites.png'); background-repeat: no-repeat; }
.icon-home { width: 32px; height: 32px; background-position: 0 0; }
.icon-user { width: 32px; height: 32px; background-position: -32px 0; }
```

### 4. CSS Selector Matching
**Q: How do browsers match CSS selectors?**

**A:** Right-to-left parsing for efficiency:

```css
/* Browser parses: a → li → .item → .nav → .container */
.container .nav .item li a { }

/* More efficient */
.container a { }
```

### 5. Retina Graphics Support
**Q: Experience with retina graphics?**

**A:** High DPI display support:

```css
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .retina-image { background-image: url('image@2x.png'); }
}
```

### 6. Feature-Constrained Browser Support
**Q: How to serve pages for older browsers?**

**A:** Progressive enhancement:

```css
.container { display: block; /* Fallback */ }
@supports (display: grid) { .container { display: grid; } }
```

### 7. Responsive vs Adaptive Design
**Q: Difference between responsive and adaptive design?**

**A:** 
**Responsive**: Fluid layouts that adapt continuously
**Adaptive**: Fixed breakpoints with different layouts

```css
/* Responsive */
.responsive { width: 90%; max-width: 1200px; }

/* Adaptive */
.adaptive { width: 320px; }
@media (min-width: 768px) { .adaptive { width: 768px; } }
```

### 8. Browser-Specific Styling Issues
**Q: How to fix browser-specific CSS issues?**

**A:** Multiple approaches:

```css
/* Vendor prefixes */
.flexbox { display: -webkit-box; display: -ms-flexbox; display: flex; }

/* Feature detection */
@supports (display: grid) { .grid-layout { } }

/* Browser hacks (use sparingly) */
@media screen\9 { .ie-only { } }
```

### 9. Translate vs Absolute Positioning
**Q: When to use `translate()` vs `absolute` positioning?**

**A:** 
**Transform**: Better performance, uses GPU, no document flow change
**Absolute**: Layout positioning, can cause reflow

```css
/* Transform for animations */
.hover-effect:hover { transform: translateY(-5px); }

/* Absolute for layout */
.modal { position: absolute; top: 50%; left: 50%; }
```

### 10. CSS Reset vs Normalize
**Q: Difference between CSS reset and normalize?**

**A:** 
**CSS Reset**: Removes all default styles
**CSS Normalize**: Preserves useful defaults, fixes inconsistencies

```css
/* Reset - removes everything */
* { margin: 0; padding: 0; border: 0; }

/* Normalize - fixes inconsistencies */
html { line-height: 1.15; }
body { margin: 0; }
```

## 📚 Quick Reference

### CSS Properties Cheat Sheet
```css
/* Layout */
display: flex | grid | block | inline | inline-block;
position: static | relative | absolute | fixed | sticky;
box-sizing: content-box | border-box;

/* Flexbox */
justify-content: flex-start | center | flex-end | space-between;
align-items: stretch | flex-start | center | flex-end | baseline;

/* Grid */
grid-template-columns: repeat(3, 1fr);
gap: 20px;

/* Transforms */
transform: translate(10px, 20px) rotate(45deg) scale(1.2);

/* Transitions */
transition: property duration timing-function delay;

/* Media Queries */
@media (min-width: 768px) { }
@media (orientation: landscape) { }
```

### Performance Tips
1. Use `transform` and `opacity` for animations
2. Avoid expensive properties like `position` changes
3. Use efficient selectors
4. Implement critical CSS
5. Use CSS containment when possible

## 🔗 Resources
- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [CSS Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
- [CSS Interview Questions](https://github.com/h5bp/Front-end-Developer-Interview-Questions#css-questions) 