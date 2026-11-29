<div align="center">

# ImportNow

### China-to-India sourcing, shipping, and import support

A responsive website concept for presenting ImportNow’s sourcing and logistics services, with an animated 3D globe and a scroll-led shipping journey.

[**View the live site →**](https://srikhyathi.github.io/ImportNow/)

</div>

---

## What’s inside

- **Animated 3D globe** built with Three.js, with India–China routes, port markers, and city labels.
- **Scroll-driven shipping journey** with a 3D vessel and animated ocean scene.
- **Pinned navigation** that becomes a translucent glass bar while scrolling, with a light/dark theme switch.
- **Responsive service pages** for sourcing, inspections, shipping, product categories, China trips, FAQs, and import guides.
- **WhatsApp quote form** that opens a pre-filled message for the customer to send.

## Architecture

### Website flow

```mermaid
flowchart LR
    Visitor --> Home[index.html]
    Visitor --> Guides[blog.html]
    Guides --> Posts[assets/posts.js]
    Posts --> Article[post.html]
    Home --> Site[assets/site.js]
    Home --> Globe[assets/globe.js]
    Home --> Voyage[assets/voyage.js]
    Home --> Styles[assets/site.css]
    Site --> Quote[Quote form]
    Quote --> WhatsApp[Pre-filled WhatsApp message]
```

### Import process shown on the site

```mermaid
flowchart LR
    Need[Product and order requirements] --> Source[Find suitable suppliers]
    Source --> Verify[Factory checks and sample review]
    Verify --> Consolidate[Prepare and consolidate cargo in China]
    Consolidate --> Freight[Sea or air freight]
    Freight --> India[Arrival at an Indian port]
    India --> Customs[Customs clearance]
    Customs --> Delivery[Delivery to the customer]
```

## Built with

| Area | Tools |
| --- | --- |
| Markup and styling | HTML, CSS |
| Interactions | JavaScript (ES modules) |
| 3D scenes | Three.js and WebGL |
| Hosting | GitHub Pages |

The site is static and has no package-install or build step. Three.js and the fonts load from CDNs, so an internet connection is needed to see the complete design.

## Run locally

In PowerShell, clone the repository and start Python’s built-in web server:

```powershell
git clone https://github.com/srikhyathi/ImportNow.git
cd ImportNow
py -m http.server 8123
```

Open [http://localhost:8123](http://localhost:8123) in your browser. When you’re finished, stop the server with `Ctrl+C`.

The globe and voyage scenes use JavaScript modules, so run the site through the local server instead of opening `index.html` directly.

## Project files

```text
.
├── index.html       # Main landing page
├── blog.html        # Import guides index
├── post.html        # Individual guide template
└── assets/
    ├── globe.js     # Three.js globe and route animation
    ├── voyage.js    # Scroll-driven vessel scene
    ├── site.js      # Navigation, theme, page content, and interactions
    ├── posts.js     # Guide content
    └── site.css     # Layout, themes, and animation styles
```

## Deployment

The live demo is hosted with GitHub Pages from this repository. Changes pushed to `main` are published by GitHub Pages.

## Content note

This is a front-end concept preview. Review the example claims, testimonials, and guide content with ImportNow before using them as public business information. The quote form prepares a WhatsApp message; it does not send data to a server.
