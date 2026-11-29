/* =============================================
   ImportNow — Interactive Script
   ============================================= */

/* ── Scroll Progress & Nav State ── */
const progressBar = document.getElementById('progress');
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const pct = total > 0 ? scrolled / total : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${pct})`;
  if (nav) nav.classList.toggle('scrolled', scrolled > 12);
}, { passive: true });

/* ── Mobile Burger Menu ── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

/* ── Scroll Reveal (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.rv').forEach(el => revealObserver.observe(el));

/* ── Active Nav Link Highlight ── */
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const navSections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  },
  { threshold: 0.35 }
);
navSections.forEach(s => navObserver.observe(s));

/* ── Card Hover Radial Spotlight ── */
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
    card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
  });
});

/* ── Shanghai Licence 3D Tilt ── */
const licenseCard = document.getElementById('licenseCard');
if (licenseCard) {
  licenseCard.addEventListener('mousemove', e => {
    const r = licenseCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    licenseCard.style.transform = `rotateY(${-10 + x * 14}deg) rotateX(${4 - y * 12}deg)`;
  });
  licenseCard.addEventListener('mouseleave', () => {
    licenseCard.style.transform = 'rotateY(-10deg) rotateX(4deg)';
  });
}

/* ── Hero Interactive 3D Earth Globe (#globe) ── */
(function initGlobe() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const labelsEl = document.getElementById('globeLabels');
  const labels = labelsEl ? labelsEl.querySelectorAll('.glabel') : [];

  let w = 0, h = 0, cx = 0, cy = 0, r = 0;
  let rotLon = 96;
  let dragging = false, lastX = 0;

  canvas.addEventListener('pointerdown', e => {
    dragging = true;
    lastX = e.clientX;
  });
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    rotLon -= (e.clientX - lastX) * 0.35;
    lastX = e.clientX;
  });
  window.addEventListener('pointerup', () => { dragging = false; });

  function resize() {
    const box = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = box.clientWidth;
    h = box.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = w * 0.56;
    cy = h * 0.52;
    r = Math.min(w, h) * 0.36;
  }
  resize();
  window.addEventListener('resize', resize);

  // Simplified continent outlines [lat, lon]
  const continents = [
    // Eurasia + India + China
    [[68,28],[70,60],[68,105],[66,145],[60,165],[52,140],[40,128],[35,120],[22,114],[18,108],[10,104],[1,103],[8,98],[16,96],[22,90],[20,86],[13,80],[8,77],[20,72],[24,68],[25,58],[28,48],[14,44],[20,38],[31,33],[36,28],[42,28],[46,18],[54,10],[60,5],[68,28]],
    // Africa
    [[35,-5],[36,10],[32,32],[20,38],[12,44],[10,50],[-2,41],[-15,40],[-26,33],[-34,20],[-22,14],[-5,12],[5,2],[5,-8],[15,-17],[28,-13],[35,-5]],
    // Australia
    [[-12,130],[-14,142],[-25,153],[-37,150],[-38,140],[-32,126],[-34,115],[-22,114],[-12,130]],
    // Japan / Islands
    [[44,145],[38,141],[33,130],[36,136],[44,145]]
  ];

  const cities = [
    { lat: 29.3, lon: 120.1, cn: true },  // Yiwu
    { lat: 31.2, lon: 121.5, cn: true },  // Shanghai
    { lat: 23.1, lon: 113.3, cn: true },  // Guangzhou
    { lat: 18.9, lon: 72.9,  cn: false }, // Nhava Sheva
    { lat: 17.4, lon: 78.5,  cn: false }, // Hyderabad
    { lat: 13.1, lon: 80.3,  cn: false }, // Chennai
  ];

  function project(lat, lon, centerLon) {
    const phi = lat * Math.PI / 180;
    const lam = (lon - centerLon) * Math.PI / 180;
    const tilt = 22 * Math.PI / 180;

    const x = Math.cos(phi) * Math.sin(lam);
    const y0 = Math.sin(phi);
    const z0 = Math.cos(phi) * Math.cos(lam);

    const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
    const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
    return { x: cx + x * r, y: cy - y * r, z };
  }

  function drawArcWithPulse(a, b, phase) {
    if (!a || !b || a.z < -0.05 || b.z < -0.05) return;
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2 - r * 0.24;

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(mx, my, b.x, b.y);
    ctx.strokeStyle = 'rgba(227,36,27,0.85)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Moving shipment pulse dot along quadratic Bezier
    const u = phase % 1;
    const px = (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * mx + u * u * b.x;
    const py = (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * my + u * u * b.y;
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ff3b30';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  let pulseT = 0;
  function frame() {
    ctx.clearRect(0, 0, w, h);
    pulseT += 0.008;
    if (!dragging) rotLon += 0.08;

    // Outer atmospheric glow
    const halo = ctx.createRadialGradient(cx, cy, r * 0.88, cx, cy, r * 1.24);
    halo.addColorStop(0, 'rgba(30,58,95,0.18)');
    halo.addColorStop(0.5, 'rgba(227,36,27,0.06)');
    halo.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
    ctx.fill();

    // Ocean sphere with 3D lighting
    const ocean = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.32, r * 0.08, cx, cy, r);
    ocean.addColorStop(0, '#2c5282');
    ocean.addColorStop(0.55, '#1a365d');
    ocean.addColorStop(1, '#0b192c');
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = ocean;
    ctx.fill();

    // Clip to sphere for grid + continents
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    // Subtle lat/lon grid
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let started = false;
      for (let lon = 0; lon <= 360; lon += 4) {
        const p = project(lat, lon, rotLon);
        if (p.z >= 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else started = false;
      }
      ctx.stroke();
    }
    for (let lon = 0; lon < 360; lon += 30) {
      ctx.beginPath();
      let started = false;
      for (let lat = -80; lat <= 80; lat += 4) {
        const p = project(lat, lon, rotLon);
        if (p.z >= 0) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else started = false;
      }
      ctx.stroke();
    }

    // Continents
    continents.forEach(poly => {
      ctx.beginPath();
      let started = false;
      poly.forEach(([lat, lon]) => {
        const p = project(lat, lon, rotLon);
        if (p.z >= -0.15) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        }
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.32)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    ctx.restore();

    // Rim highlight
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Trade arcs + pulses
    const pts = cities.map(c => project(c.lat, c.lon, rotLon));
    drawArcWithPulse(pts[1], pts[3], pulseT);
    drawArcWithPulse(pts[1], pts[5], pulseT + 0.35);
    drawArcWithPulse(pts[2], pts[4], pulseT + 0.65);
    drawArcWithPulse(pts[0], pts[4], pulseT + 0.2);

    // City dots & HTML labels
    cities.forEach((c, i) => {
      const p = pts[i];
      const lbl = labels[i];
      if (p.z < 0.05) {
        if (lbl) lbl.style.display = 'none';
        return;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = c.cn ? '#e3241b' : '#ffffff';
      ctx.fill();
      ctx.strokeStyle = c.cn ? '#fff' : '#0a0a0a';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (lbl) {
        lbl.style.display = 'inline-flex';
        lbl.style.left = p.x + 'px';
        lbl.style.top = (p.y - 22) + 'px';
        lbl.style.opacity = Math.min(1, p.z * 2.2).toFixed(2);
      }
    });

    requestAnimationFrame(frame);
  }
  frame();
})();

/* ── 3D Shipment Journey (#journey + Three.js r160) ── */
(function initJourney() {
  const section = document.getElementById('journey');
  const canvas = document.getElementById('sea');
  const steps = document.querySelectorAll('#jSteps .j-step');
  const jFill = document.getElementById('jFill');
  const jBoat = document.getElementById('jBoat');
  const jDay = document.getElementById('jday');
  if (!section || !canvas) return;

  let progress = 0;

  function onScroll() {
    const rect = section.getBoundingClientRect();
    const scrollable = section.offsetHeight - window.innerHeight;
    progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;

    const idx = Math.min(steps.length - 1, Math.floor(progress * steps.length));
    steps.forEach((s, i) => s.classList.toggle('on', i === idx));

    const pct = (progress * 100).toFixed(1) + '%';
    if (jFill) jFill.style.width = pct;
    if (jBoat) jBoat.style.left = pct;
    if (jDay && steps[idx]) jDay.textContent = steps[idx].dataset.day || '';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Click any step to jump to that stage
  steps.forEach((step, idx) => {
    step.addEventListener('click', () => {
      const scrollable = section.offsetHeight - window.innerHeight;
      const targetTop = section.offsetTop + (idx + 0.15) / steps.length * scrollable;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  if (typeof THREE !== 'undefined') {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0xdbe8f4, 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xdbe8f4, 0.011);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.2, 260);
    camera.position.set(-14, 9, 22);

    // Realistic sky + ocean bounce lighting
    const hemi = new THREE.HemisphereLight(0xeef6ff, 0x1b4965, 0.9);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff6e5, 1.8);
    sun.position.set(28, 42, 24);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 120;
    sun.shadow.camera.left = -40;
    sun.shadow.camera.right = 40;
    sun.shadow.camera.top = 30;
    sun.shadow.camera.bottom = -30;
    scene.add(sun);

    // High-res realistic ocean with sun speculars
    const seaGeo = new THREE.PlaneGeometry(240, 200, 96, 80);
    seaGeo.rotateX(-Math.PI / 2);
    const seaMat = new THREE.MeshStandardMaterial({
      color: 0x134e6f,
      roughness: 0.18,
      metalness: 0.35
    });
    const seaMesh = new THREE.Mesh(seaGeo, seaMat);
    seaMesh.receiveShadow = true;
    scene.add(seaMesh);

    // Distant horizon islands / coastline silhouettes
    const coastMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95 });
    [-42, -12, 18, 46].forEach((cx, idx) => {
      const hill = new THREE.Mesh(new THREE.ConeGeometry(12 + idx * 2, 5 + (idx % 2) * 3, 7), coastMat);
      hill.position.set(cx, 1.5, -48 - (idx % 3) * 8);
      hill.scale.set(2.4, 1, 1.2);
      scene.add(hill);
    });

    // Detailed Port (Quay, Stacked Yard Containers, Gantry Cranes)
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
    const craneRed = new THREE.MeshStandardMaterial({ color: 0xe3241b, roughness: 0.38, metalness: 0.25 });
    const yardColors = [0x1d4ed8, 0xe3241b, 0x047857, 0xd97706, 0x334155];

    function createPort(xPos, flip) {
      const group = new THREE.Group();
      // Concrete quay deck
      const pier = new THREE.Mesh(new THREE.BoxGeometry(16, 2.2, 22), concreteMat);
      pier.position.set(xPos, 0.7, -8.5);
      pier.receiveShadow = true;
      pier.castShadow = true;
      group.add(pier);

      // Quay edge safety trim
      const edge = new THREE.Mesh(new THREE.BoxGeometry(16.1, 0.28, 0.4), darkSteel);
      edge.position.set(xPos, 1.85, 2.4);
      group.add(edge);

      // Yard container stacks
      for (let i = 0; i < 4; i++) {
        for (let h = 0; h < 2; h++) {
          const box = new THREE.Mesh(
            new THREE.BoxGeometry(2.6, 1.0, 1.2),
            new THREE.MeshStandardMaterial({ color: yardColors[(i + h) % yardColors.length], roughness: 0.6 })
          );
          box.position.set(xPos - 4.5 + i * 3, 2.3 + h * 1.05, -13);
          box.castShadow = true;
          group.add(box);
        }
      }

      // Two realistic ship-to-shore red gantry cranes
      [-3.5, 3.5].forEach(offset => {
        const crane = new THREE.Group();
        const cx = xPos + offset;
        [-1.8, 1.8].forEach(lx => {
          [-2.2, 1.2].forEach(lz => {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.38, 10.5, 0.38), craneRed);
            leg.position.set(cx + lx, 6.8, -5.5 + lz);
            leg.castShadow = true;
            crane.add(leg);
          });
        });
        // Top cross-beam & boom extending over ship
        const topBeam = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.65, 16), craneRed);
        topBeam.position.set(cx, 12.1, -2.5);
        topBeam.castShadow = true;
        crane.add(topBeam);

        // Operator cab & hanging spreader cables
        const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 1.3), new THREE.MeshStandardMaterial({ color: 0xffffff }));
        cab.position.set(cx, 11.2, 1.2);
        crane.add(cab);

        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 4.2, 6), darkSteel);
        cable.position.set(cx, 9.5, 1.8);
        crane.add(cable);

        group.add(crane);
      });

      if (flip) group.scale.x = 1;
      scene.add(group);
    }
    createPort(-26, false);
    createPort(26, true);

    // Sculpted Realistic Container Ship ("IMPORTNOW")
    const ship = new THREE.Group();

    // Sculpted hull using ExtrudeGeometry (pointed bow, flat stern)
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-6.2, -1.7);
    hullShape.lineTo(4.0, -1.7);
    hullShape.quadraticCurveTo(6.2, -1.4, 7.2, 0);
    hullShape.quadraticCurveTo(6.2, 1.4, 4.0, 1.7);
    hullShape.lineTo(-6.2, 1.7);
    hullShape.closePath();

    const upperHullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 1.55,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.12,
      bevelSegments: 2
    });
    upperHullGeo.rotateX(Math.PI / 2);
    const upperHull = new THREE.Mesh(
      upperHullGeo,
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.2 })
    );
    upperHull.position.y = 1.85;
    upperHull.castShadow = true;
    upperHull.receiveShadow = true;
    ship.add(upperHull);

    // Red anti-fouling lower hull
    const lowerHullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.65, bevelEnabled: false });
    lowerHullGeo.rotateX(Math.PI / 2);
    const lowerHull = new THREE.Mesh(
      lowerHullGeo,
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.45 })
    );
    lowerHull.position.y = 0.45;
    ship.add(lowerHull);

    // Painted "IMPORTNOW" hull nameplate
    const brandCanvas = document.createElement('canvas');
    brandCanvas.width = 512;
    brandCanvas.height = 96;
    const bctx = brandCanvas.getContext('2d');
    bctx.fillStyle = '#0f172a';
    bctx.fillRect(0, 0, 512, 96);
    bctx.fillStyle = '#ffffff';
    bctx.font = 'bold 46px Sora, sans-serif';
    bctx.textAlign = 'center';
    bctx.textBaseline = 'middle';
    bctx.fillText('IMPORTNOW', 256, 48);
    const brandTex = new THREE.CanvasTexture(brandCanvas);
    const brandPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 0.9),
      new THREE.MeshBasicMaterial({ map: brandTex })
    );
    brandPlate.position.set(0.2, 1.25, 1.84);
    ship.add(brandPlate);

    // Deck surface
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(9.6, 0.12, 3.1),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
    );
    deck.position.set(-0.6, 1.95, 0);
    ship.add(deck);

    // Multi-tier Bridge Superstructure + Windows + Radar + Funnel
    const bridgeBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 2.8, 2.9),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    bridgeBase.position.set(-4.3, 3.35, 0);
    bridgeBase.castShadow = true;
    ship.add(bridgeBase);

    const bridgeWing = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.65, 3.6),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 })
    );
    bridgeWing.position.set(-4.2, 4.7, 0);
    ship.add(bridgeWing);

    const bridgeGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.44, 0.3, 3.3),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.1, metalness: 0.8 })
    );
    bridgeGlass.position.set(-4.18, 4.75, 0);
    ship.add(bridgeGlass);

    // Red & Black Funnel
    const funnel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.5, 1.4, 12),
      craneRed
    );
    funnel.position.set(-5.1, 4.9, 0);
    ship.add(funnel);
    const funnelTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.4, 0.35, 12),
      darkSteel
    );
    funnelTop.position.set(-5.1, 5.65, 0);
    ship.add(funnelTop);

    // Radar mast
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.8, 8), darkSteel);
    mast.position.set(-4.1, 5.8, 0);
    ship.add(mast);

    // Realistic stacked cargo containers (3 tiers)
    const boxColors = [0xe3241b, 0x1d4ed8, 0x0f766e, 0xd97706, 0x334155, 0x0369a1];
    for (let bx = -2.4; bx <= 3.4; bx += 1.45) {
      for (let by = 0; by < 3; by++) {
        for (let bz = -0.95; bz <= 0.95; bz += 0.95) {
          if (by === 2 && (bx > 2.2 || bx < -1.5)) continue; // realistic tapered stack
          const c = new THREE.Mesh(
            new THREE.BoxGeometry(1.36, 0.72, 0.88),
            new THREE.MeshStandardMaterial({
              color: boxColors[Math.abs(Math.round(bx * 5 + by * 3 + bz * 7)) % boxColors.length],
              roughness: 0.55,
              metalness: 0.1
            })
          );
          c.position.set(bx, 2.38 + by * 0.74, bz);
          c.castShadow = true;
          c.receiveShadow = true;
          ship.add(c);
        }
      }
    }

    // White foam wake behind stern
    const wakeMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 });
    const wake = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.4), wakeMat);
    wake.rotation.x = -Math.PI / 2;
    wake.position.set(-10.5, 0.25, 0);
    ship.add(wake);

    ship.position.set(-22, 0, 3.2);
    scene.add(ship);

    function resizeSea() {
      const box = canvas.parentElement;
      renderer.setSize(box.clientWidth, box.clientHeight, false);
      camera.aspect = box.clientWidth / box.clientHeight;
      camera.updateProjectionMatrix();
    }
    resizeSea();
    window.addEventListener('resize', resizeSea);

    let time = 0;
    const posAttr = seaGeo.attributes.position;
    function animate() {
      time += 0.022;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vz = posAttr.getZ(i);
        const wave =
          Math.sin(vx * 0.22 + time) * 0.22 +
          Math.cos(vz * 0.3 + time * 0.85) * 0.16 +
          Math.sin((vx + vz) * 0.15 - time * 1.1) * 0.1;
        posAttr.setY(i, wave);
      }
      posAttr.needsUpdate = true;
      seaGeo.computeVertexNormals();

      const targetX = -21 + progress * 42;
      const speed = Math.abs(targetX - ship.position.x);
      ship.position.x += (targetX - ship.position.x) * 0.07;
      ship.position.y = Math.sin(time * 1.3) * 0.14;
      ship.rotation.z = Math.sin(time * 1.0) * 0.018;
      ship.rotation.x = Math.cos(time * 0.8) * 0.012;

      // Wake intensity scales when sailing
      wakeMat.opacity = Math.min(0.6, 0.18 + speed * 0.15);

      // Cinematic camera arc from port -> open ocean -> destination
      camera.position.x = ship.position.x + 7 - progress * 2;
      camera.position.y = 7.2 + Math.sin(progress * Math.PI) * 3.5;
      camera.position.z = 17.5 + Math.sin(progress * Math.PI) * 4;
      camera.lookAt(ship.position.x - 1.2, 2.0, 0);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();
  }
})();

/* ── Instant Landed Cost Estimator ── */
(function initEstimator() {
  const valEl = document.getElementById('estValue');
  const modeEl = document.getElementById('estMode');
  const totalEl = document.getElementById('estTotal');
  const etaEl = document.getElementById('estEta');
  if (!valEl || !modeEl || !totalEl || !etaEl) return;

  function calc() {
    const base = Math.max(0, Number(valEl.value) || 0);
    const isAir = modeEl.value === 'air';
    const multiplier = isAir ? 1.55 : 1.38; // freight + customs duty + GST estimate
    const landed = Math.round(base * multiplier);
    totalEl.textContent = '₹' + landed.toLocaleString('en-IN');
    etaEl.textContent = isAir ? 'ETA: 7–10 days' : 'ETA: 30–35 days';
  }
  valEl.addEventListener('input', calc);
  modeEl.addEventListener('change', calc);
  calc();
})();

/* ── WhatsApp Quote Form ── */
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('fname')?.value || '';
    const city    = document.getElementById('fcity')?.value || '';
    const product = document.getElementById('fproduct')?.value || '';
    const qty     = document.getElementById('fqty')?.value || '';
    const budget  = document.getElementById('fbudget')?.value || '';
    const details = document.getElementById('fdetails')?.value || '';

    const msg =
      `Hi ImportNow! I'd like a free sourcing quote.\n\n` +
      `Name: ${name}\nCity: ${city}\nProduct: ${product}\nQuantity: ${qty}\nBudget: ${budget}\nDetails: ${details}`;

    window.open(`https://wa.me/919989724320?text=${encodeURIComponent(msg)}`, '_blank');
  });
}
