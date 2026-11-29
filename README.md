# 🚢 TradeBridge — AI-Powered China to India Import & Logistics Platform

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20Demo-Visit%20Website-brightgreen?style=for-the-badge&logo=vercel)](https://srikhyathi.github.io/importnow-clone/)
[![Built With](https://img.shields.io/badge/Tech-Three.js%20%7C%20WebGL%20%7C%20HTML5%20%7C%20CSS3-orange?style=for-the-badge)](https://threejs.org/)

> **🌐 Live Website:** [https://srikhyathi.github.io/importnow-clone/](https://srikhyathi.github.io/importnow-clone/)

An advanced, production-grade, real-world China to India import platform built with cutting-edge WebGL physics, AI-orchestrated architecture, and living 3D simulations.

---

## 🏗️ End-to-End Import Pipeline Architecture

<table>
  <tr>
    <td align="center" style="background:#f8fafc;border:2px solid #94a3b8;border-radius:8px;padding:10px"><b>🏭 Indian Business<br/>Requirement</b><br/><sub>Specification · MOQ · Target Cost</sub></td>
    <td align="center">➡️</td>
    <td align="center" style="background:#fee2e2;border:2px solid #ef4444;border-radius:8px;padding:10px"><b>🔍 Factory Sourcing</b><br/><sub>Yiwu · Guangzhou · Shenzhen · Foshan</sub></td>
    <td align="center">➡️</td>
    <td align="center" style="background:#fef3c7;border:2px solid #f59e0b;border-radius:8px;padding:10px"><b>✅ On-Ground<br/>Verification</b><br/><sub>Factory Audit · Sample Inspection</sub></td>
  </tr>
  <tr><td colspan="5" align="center">⬇️</td></tr>
  <tr>
    <td align="center" style="background:#dcfce7;border:2px solid #22c55e;border-radius:8px;padding:10px"><b>🚪 Last-Mile Delivery</b><br/><sub>Warehouse / Factory across India</sub></td>
    <td align="center">⬅️</td>
    <td align="center" style="background:#ffedd5;border:2px solid #f97316;border-radius:8px;padding:10px"><b>🛃 Customs Clearance<br/>& Taxation</b><br/><sub>Bill of Entry · BCD · IGST</sub></td>
    <td align="center">⬅️</td>
    <td align="center" style="background:#dbeafe;border:2px solid #3b82f6;border-radius:8px;padding:10px"><b>🚢 Shanghai Hub<br/>Consolidation</b><br/><sub>Container Stuffing · Customs Sealing</sub></td>
  </tr>
  <tr><td colspan="5" align="center">⬆️ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ⬇️</td></tr>
  <tr>
    <td colspan="2"></td>
    <td align="center" style="background:#e0e7ff;border:2px solid #6366f1;border-radius:8px;padding:10px"><b>🌊 Sea Transit — Days 14–32</b><br/><sub>Shanghai → South China Sea → Malacca Strait → Bay of Bengal</sub></td>
    <td align="center">➡️</td>
    <td align="center" style="background:#f3e8ff;border:2px solid #a855f7;border-radius:8px;padding:10px"><b>⚓ Indian Port Ingestion</b><br/><sub>Nhava Sheva / Chennai Terminal</sub></td>
  </tr>
</table>

```mermaid
flowchart TD
    Start["🏭 Indian Business Requirement<br/>(Specification · Target Landed Cost · MOQ)"] --> Sourcing["🔍 1. Hub-Specific Factory Sourcing<br/>(Yiwu · Guangzhou · Shenzhen · Foshan)"]
    Sourcing --> Verification["✅ 2. On-Ground Verification<br/>(Factory Audit · Sample Inspection · License Check)"]
    Verification --> Warehouse["📦 3. Shanghai Hub Consolidation<br/>(Container Stuffing · Quality Video Logs · Customs Sealing)"]
    Warehouse --> Ocean["🌊 4. Sea Transit — Days 14 to 32<br/>(Shanghai Port → South China Sea → Malacca Strait → Bay of Bengal)"]
    Ocean --> PortIndia["⚓ 5. Indian Port Ingestion<br/>(Nhava Sheva / Chennai Port Terminal Discharge)"]
    PortIndia --> Customs["🛃 6. Customs Clearance & Taxation<br/>(Bill of Entry · Basic Customs Duty · Social Welfare Surcharge · IGST)"]
    Customs --> Delivery["🚚 7. Last-Mile Doorstep Delivery<br/>(Direct Delivery to Warehouse / Factory across India)"]

    style Start fill:#f8fafc,stroke:#94a3b8,stroke-width:3px,color:#1e293b
    style Sourcing fill:#fee2e2,stroke:#ef4444,stroke-width:3px,color:#7f1d1d
    style Verification fill:#fef3c7,stroke:#f59e0b,stroke-width:3px,color:#78350f
    style Warehouse fill:#dbeafe,stroke:#3b82f6,stroke-width:3px,color:#1e3a5f
    style Ocean fill:#e0e7ff,stroke:#6366f1,stroke-width:3px,color:#1e1b4b
    style PortIndia fill:#f3e8ff,stroke:#a855f7,stroke-width:3px,color:#3b0764
    style Customs fill:#ffedd5,stroke:#f97316,stroke-width:3px,color:#7c2d12
    style Delivery fill:#dcfce7,stroke:#22c55e,stroke-width:3px,color:#14532d
```

---

## 🛠️ AI Tools & Technology Stack

```mermaid
flowchart LR
    subgraph AI_Orchestration["AI Design & Synthesis Tools"]
        A1["ChatGPT / Claude 3.5"] -->|"Prompt Architecture & Content Strategy"| B1["Cursor / Bolt IDE"]
        B1 -->|"Component Layout & Responsive Code"| C1["Antigravity AI Agent"]
    end

    subgraph Client_Core["Front-End Rendering Engine"]
        C1 --> D1["Vanilla ES6+ JavaScript<br/>(Zero Framework Overhead)"]
        C1 --> D2["Three.js (r160) WebGL Engine"]
        C1 --> D3["Modern CSS3 Tokens & Grid"]
    end

    subgraph Deploy_Delivery["Automated CI/CD Delivery"]
        D1 & D2 & D3 --> E1["GitHub Actions CI/CD"]
        E1 --> E2["GitHub Pages Production Host"]
    end
```

| Tool / Technology | Role in Project | Engineering Benefit |
| :--- | :--- | :--- |
| **ChatGPT & Claude** | Architecture, trade math formulas & content structuring | Rapid generation of domain-accurate import logistics schemas and duty estimation equations. |
| **Cursor / Bolt** | Code generation & UI component prototyping | Accelerating responsive grid layouts, frosted glass navigation, and bento cards. |
| **Antigravity AI Assistant** | Orchestration, debugging, and WebGL physics synthesis | Designing custom 3D particle shaders, bow spray vectors, and scroll-linked camera matrices. |
| **Three.js (WebGL)** | Real-world interactive 3D simulations | Powers the rotating Earth globe and the dynamic container vessel voyage with wave physics. |
| **Vanilla HTML5 / CSS3 / JS** | Runtime core | Ultra-lightweight footprint, zero npm/framework bloat, sub-second First Contentful Paint. |

---

## ⚡ 3D Real-World Physics & Animation Engine

This platform integrates **living, physical 3D simulations** that mirror real-world maritime logistics and global geography.

```mermaid
flowchart TD
    subgraph Globe_Engine["Hero 3D Earth Globe Engine"]
        G1["Canvas-Mapped Continents & Topography"] --> G2["Day/Night Lighting & Ambient Occlusion"]
        G2 --> G3["Rayleigh Atmospheric Blue Rim Scattering"]
        G3 --> G4["Pulsing Port Rings & Quadratic Bezier Trade Arcs"]
        G4 --> G5["Interactive Drag-to-Rotate + Hover Projection"]
    end

    subgraph Voyage_Engine["How It Works — 3D Maritime Voyage"]
        V1["Multi-Frequency Sine/Cosine Gerstner Ocean Waves"] --> V2["Sculpted Hull Mesh with Anti-Fouling Red Keel"]
        V2 --> V3["Multi-Tier Color-Coded Shipping Containers"]
        V3 --> V4["Dual-Phase Billowing Smoke & Bow Water Spray Particles"]
        V4 --> V5["Scroll-Coupled Camera Arc: Shanghai Port to Chennai Port"]
    end
```

### 1. Interactive 3D Earth Globe (`#globe`)
- **Realistic Geometry:** Spherical projection with detailed landmass geography, day/night lighting gradients, and deep atmospheric rim glow.
- **Active Trade Lanes:** Quad-bezier curve sea and air transit lanes linking Chinese production hubs (**Shanghai, Yiwu, Guangzhou, Shenzhen**) directly to Indian commercial ports (**Nhava Sheva, Chennai, Hyderabad, Vizag**).
- **Live Interaction:** Smooth inertial drag-to-rotate with auto-resumption and real-time screen-space 2D city tag projections.

### 2. Scroll-Driven 3D Container Vessel Voyage (`#sea`)
- **Procedural Ocean Dynamics:** 4-frequency wave generator modulating 12,800 mesh vertices dynamically to simulate authentic ocean swells.
- **Vessel Anatomy:** Scaled 46m container ship featuring anti-fouling red bottom paint, navy topsides, white navigation bridge, rotating radar mast, and colorful 3-tier container bay stacks.
- **Fluid & Smoke Particle Physics:** 180 continuous billowing diesel exhaust particles from the funnel and 120 dynamic bow water spray particles reacting to ship forward momentum.
- **Cinematic Camera Choreography:** Camera swoops from Shanghai dockside gantry crane loading to open-sea horizon and final Indian harbor berthing.

### 3. Instant Landed Cost Estimator
- Instantaneous client-side computation comparing **Sea Freight (FCL/LCL)** vs. **Express Air Cargo**, calculating CIF value, statutory customs duties, and Indian IGST with dynamic delivery ETAs.

---

## 📑 Complete Section Breakdown

All 13 sections of the platform are meticulously built and enhanced:

1. **Header & Navigation:** Frosted glass navbar with scroll detection, animated status indicator, responsive mobile drawer menu, and direct CTA.
2. **Hero Section:** High-impact value proposition, interactive 3D Globe with city pins, and live supply metrics bar.
3. **Trade Route Ticker:** Infinite CSS hardware-accelerated ticker showcasing active industrial corridors.
4. **Core Services (6 Cards):** Sourcing, factory audits, sample verification, container inspection, customs clearance, and DDP doorstep delivery.
5. **How It Works (Voyage Journey):** Scroll-driven 3D ocean vessel progression with clickable milestone step cards.
6. **What We Import:** 6 categorized product cards with sourcing city badges (Machinery, EV/Batteries, Electronics, Home Decor, Fitness, Toys).
7. **Shanghai Trust & License:** Authentic Chinese business entity verification showcase with 3D perspective mouse-tilt card physics.
8. **China Business Trips & Canton Fair:** Bento-style grid with guided itineraries, translator support, and phase schedules.
9. **Portfolio & Case Studies:** Verified delivery stories with volume metrics, cargo types, and turnaround times.
10. **Client Testimonials:** Real client reviews and corporate testimonials.
11. **Import Guides & Knowledge Hub:** Multi-page blog architecture (`blog.html` and dynamic `post.html?p=...`).
12. **FAQ Accordion:** Clean, accessible question-and-answer accordion addressing tariffs, IEC codes, and sample policies.
13. **Instant Quote & WhatsApp Dispatcher:** Form with real-time landed cost estimation and pre-formatted WhatsApp chat dispatch.

---

## 🚀 Running the Project Locally

No build tools, compilation, or package installations are required.

```bash
# 1. Clone the repository
git clone https://github.com/srikhyathi/importnow-clone.git

# 2. Navigate to the project directory
cd importnow-clone

# 3. Launch directly in your browser
start index.html       # Windows
open index.html        # macOS
xdg-open index.html    # Linux
```
