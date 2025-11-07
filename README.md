# Showroom — Landing Page

A modern, responsive landing page for a car showroom, featuring dark/light theme, animations, and a complete user journey from hero to contact. Built with HTML5, CSS3, JavaScript and Bootstrap 5.

## Features

### Visual Design
- **Hero Carousel**: Auto-playing slideshow featuring services with parallax captions
- **Dark/Light Theme**: System-aware theme with toggle (persists in localStorage)
- **Animations**: 
  - Reveal-on-scroll sections using IntersectionObserver
  - Smooth zoom-in effects on hero text
  - Subtle hover interactions on cards
- **Responsive Design**: Mobile-friendly layout with optimized spacing

### Content Sections
- **Services**: Card-based layout with icons and hover effects
- **About**: Company overview with key features list
- **Pricing**: 
  - Featured deals with sale badges
  - Highlighted "Best Value" options
  - Clear price comparisons with strikethrough styling
- **Contact**: 
  - Social media links (Facebook)
  - Direct phone number
  - Interactive map embed
  - Multiple contact CTAs

### Technical Details
- **Performance**: 
  - Optimized image loading with proper alt texts
  - Smooth animations using CSS transforms
  - Debounced scroll handlers
- **Accessibility**: 
  - Semantic HTML structure
  - ARIA labels where needed
  - Pause carousel on hover
  - Focus-visible outlines

## Quick Start

1. Clone or download the project files
2. Open `index.html` in your browser:
   ```powershell
   Start-Process 'index.html'
   ```
   Or simply double-click the file in Explorer

## Structure
```
.
├── index.html      # Main HTML with all sections
├── css/
│   └── style.css   # Custom styles and theme variables
├── js/
│   └── script.js   # Interactions and animations
└── README.md       # This documentation
```

## Customization

### Images
Currently using Unsplash CDN URLs. To use local images:
1. Download desired images
2. Place them in an `images/` directory
3. Update image `src` attributes in `index.html`

### Colors
Theme colors are defined as CSS variables in `style.css`:
- Light theme: `--bg`, `--text`, `--accent`, etc.
- Dark theme: Inside `[data-theme='dark']`

### Content
Edit text directly in `index.html`. Key sections are clearly commented.
