# Rishi Kumar's Premium Developer Portfolio

A responsive, high-performance, and visually striking single-page developer portfolio designed and built using semantic HTML5, modern vanilla CSS3, and Vanilla JavaScript.

## Features

- **Dark & Light Themes**: Seamlessly toggles theme states with high-contrast color accessibility and persistent settings saved to `localStorage`.
- **Glassmorphic Aesthetic**: Modern interface design featuring ambient background gradients, responsive glass grids, and custom hover states.
- **Scroll Sync Highlights**: Automatic viewport scanning that keeps navigation highlights aligned with your scroll location.
- **Micro-Animations**: Custom particle drift animations, scroll-triggered fade-ins, and animated technology skill meters.
- **Interactive Cursor Glow**: Dynamic neon light trail that floats underneath the mouse pointer on desktop screens.
- **Dynamic Typing Banner**: Smoothly cycles through key titles in the Hero header area.
- **Client-Side Project Filtering**: Instant grid updates based on taxonomy filters (e.g., Machine Learning, Data Analytics).
- **Asynchronous Form Simulation**: Smooth validation and loader animations for the glass contact form.

## Directory Structure

```text
portfolio/
├── index.html     # Semantic structure and core metadata
├── style.css      # Theme variables, layouts, media queries, and animations
├── script.js     # User interaction, ScrollObserver, filters, and theme sync
└── README.md      # Instructions & technical details
```

## Previewing and Hosting Locally

You can open the `index.html` file directly in any modern browser. However, to fully test all features and prevent CORS or asset path issues, it is recommended to run the project using a local web server:

### Option 1: Python (Built-in)
If you have Python installed, open your command terminal in this directory and execute:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option 2: Node.js (Live Server / HTTP Server)
If you have Node.js and `npm` installed, you can launch a local server instantly:
```bash
npx http-server
```
or install `live-server` globally and run it:
```bash
npm install -g live-server
live-server
```

## How to Customize

- **Modify Text Content**: Search inside [index.html](index.html) to edit text, dates, institutions, certifications, and details.
- **Adjust Skill Levels**: Update the inline styles in [index.html](index.html#L200) (e.g. `style="width: 90%"` or equivalent progress meters) to fine-tune your tech stack meters.
- **Edit Animation & Color Styles**: Customize colors, gradients, and font sizes by altering the CSS variables at the top of [style.css](style.css).
- **Edit Carousel Headings**: Change the words typed in the Hero section by altering the `words` array in [script.js](script.js).
