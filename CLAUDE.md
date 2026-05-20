# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This is a static HTML/CSS/JS website. No build process is required.

**Common development tasks:**
- Open HTML files directly in a browser to view changes
- Edit CSS in `style.css` or the bootstrap files in the `css/` directory
- Edit JavaScript in `script.js`
- Images and other assets are stored in the `assets/` directory

**To run/test the site:**
1. Open any HTML file (index.html, galerija.html, proizvodi.html, prijatelji.html) in a web browser
2. After making changes, simply refresh the browser to see updates

## Project Structure

```
sajt-za-firmu-za-projektovanje-kuglana/
├── index.html              # Homepage
├── galerija.html           # Gallery page
├ proizvodi.html           # Products page
├ prijatelji.html          # Partners/references page
├── style.css              # Main custom stylesheet
├── script.js              # JavaScript for scroll animations and email links
├── css/                   # Bootstrap CSS files
│   ├── bootstrap.css
│   ├── bootstrap-grid.css
│   ├── _variables.scss    # Sass variables
│   └── ... (other bootstrap files)
├── assets/                # Images and media files
│   ├── ahv-bowling-logo.jpg
│   ├── header-kegle.jpg
│   ├── *.jpg              # Product and gallery images
│   └── bcgr-plavo.jpg     # Background image
└── sitemap.xml            # Sitemap for SEO
```

## Code Architecture

**Frontend Structure:**
- All pages use Bootstrap 5 for responsive layout
- Consistent navigation bar across all pages
- Footer with company information (address, contact, copyright)
- Main content area with sections for services, products, etc.

**Key Features:**
1. **Animated Elements:** Elements with class `.box` fade in when scrolled into view (handled in script.js)
2. **Image Galleries:** Product and gallery pages use modal popups (Bootstrap modals) to display enlarged images
3. **Email Links:** Click-to-email functionality for contact addresses (script.js)
4. **Responsive Design:** Bootstrap grid system ensures mobile-friendly layout

**Styling Approach:**
- Custom styles in `style.css` override/bootstrap enhancements
- Bootstrap handles layout, responsive breakpoints, and components (navbar, modals, buttons)
- Font Awesome 4.7.0 used for icons (loaded via CDN)

**JavaScript Functionality:**
- Scroll-based animation triggering for `.box` elements
- Mailto link handlers for email addresses
- Simple DOM manipulation for UI interactions

## Common Tasks

**Adding/Modifying Content:**
1. Update text content directly in HTML files
2. Add new images to `assets/` directory and reference them in HTML
3. Modify styles in `style.css` for custom changes
4. Use existing Bootstrap classes for layout modifications

**Adding New Pages:**
1. Copy an existing HTML file as a template
2. Update the navbar links in the new page to maintain navigation consistency
3. Ensure all pages link to the same CSS/JS files

**Image Optimization:**
- Images should be web-optimized before adding to `assets/`
- Use descriptive alt attributes for accessibility and SEO
- Gallery/thumbnails use Bootstrap's `img-thumbnail` class

## Maintenance Notes

- All HTML files share the same CSS and JS includes
- Navigation structure is consistent - update in one place to propagate
- Meta tags for SEO are present in each page's head section
- Bootstrap modals require corresponding `data-bs-target` attributes matching modal IDs