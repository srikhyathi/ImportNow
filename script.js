/* =============================================
   ImportNow — script.js  (Advanced Edition)
   - Three.js 3D Earth Globe (textured, stars,
     atmospheric glow, city pins, animated trade arcs)
   - Ultra-realistic 3D ship journey (sculpted hull,
     3-tier containers, funnel smoke particles,
     bow spray, cinematic camera arc)
   ============================================= */

/* ── Scroll Progress & Nav ── */
const progressBar = document.getElementById('progress');
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  const s = window.scrollY, t = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.transform = `scaleX(${t > 0 ? s / t : 0})`;
  if (nav) nav.classList.toggle('scrolled', s > 12);
}, { passive: true });

/* ── Mobile Burger ── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
}

/* ── Scroll Reveal ── */
new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } }),
  { threshold: 0.12 }
).observe && document.querySelectorAll('.rv').forEach(el =>
  new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); new IntersectionObserver(() => {}).disconnect(); } }), { threshold: 0.12 }).observe(el)
);

/* ── Card Hover Spotlight ── */
document.querySelectorAll('.card').forEach(c => c.addEventListener('mousemove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  c.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

/* ── Licence 3D Tilt ── */
const lic = document.getElementById('licenseCard');
if (lic) {
  lic.addEventListener('mousemove', e => {
    const r = lic.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    lic.style.transform = `rotateY(${-10 + x * 14}deg) rotateX(${4 - y * 12}deg)`;
  });
  lic.addEventListener('mouseleave', () => { lic.style.transform = 'rotateY(-10deg) rotateX(4deg)'; });
}

/* ── Active Nav ── */
document.querySelectorAll('section[id]').forEach(s =>
  new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) document.querySelectorAll('.nav-links a').forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)
    );
  }), { threshold: 0.35 }).observe(s)
);

/* ═══════════════════════════════════════════════
   THREE.JS 3D EARTH GLOBE  (#globe canvas)
   ─ Stars, textured ocean, continent land mass,
     atmospheric glow, city pins on sphere surface,
     animated trade-route arcs with pulsing dots,
     drag-to-rotate, HTML label overlay
═══════════════════════════════════════════════ */
(function initGlobe() {
  const canvas = document.getElementById('globe');
  if (!canvas || typeof THREE === 'undefined') return;
  const labelsEl = document.getElementById('globeLabels');
  const labels = labelsEl ? Array.from(labelsEl.querySelectorAll('.glabel')) : [];

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 150);
  camera.position.set(0, 0, 2.85);

  function resize() {
    const b = canvas.parentElement;
    renderer.setSize(b.clientWidth, b.clientHeight, false);
    camera.aspect = b.clientWidth / b.clientHeight;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  /* Lighting */
  scene.add(new THREE.AmbientLight(0x334488, 1.4));
  const sun = new THREE.DirectionalLight(0xfff8e7, 2.8);
  sun.position.set(5, 3, 5);
  scene.add(sun);
  const rimLight = new THREE.PointLight(0x1133ff, 0.6, 12);
  rimLight.position.set(-4, 2, -3);
  scene.add(rimLight);

  /* Stars */
  const sv = [];
  for (let i = 0; i < 2800; i++) sv.push(...new THREE.Vector3().randomDirection().multiplyScalar(55 + Math.random() * 45).toArray());
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.09, sizeAttenuation: true, transparent: true, opacity: 0.72 })));

  /* ── Build Earth texture procedurally ── */
  const W = 2048, H = 1024;
  const tc = document.createElement('canvas');
  tc.width = W; tc.height = H;
  const tctx = tc.getContext('2d');

  // Ocean gradient
  const og = tctx.createLinearGradient(0, 0, 0, H);
  og.addColorStop(0, '#0d2d5a');
  og.addColorStop(0.5, '#133b74');
  og.addColorStop(1, '#0a2244');
  tctx.fillStyle = og;
  tctx.fillRect(0, 0, W, H);

  // Ocean shimmer dots
  tctx.fillStyle = 'rgba(100,180,255,0.04)';
  for (let i = 0; i < 6000; i++) {
    tctx.beginPath();
    tctx.arc(Math.random() * W, Math.random() * H, Math.random() * 1.8, 0, Math.PI * 2);
    tctx.fill();
  }

  function toXY(lat, lon) {
    return [(lon + 180) / 360 * W, (90 - lat) / 180 * H];
  }

  function drawLand(pts, fill, stroke) {
    tctx.beginPath();
    pts.forEach(([lat, lon], i) => {
      const [x, y] = toXY(lat, lon);
      i === 0 ? tctx.moveTo(x, y) : tctx.lineTo(x, y);
    });
    tctx.closePath();
    if (fill) { tctx.fillStyle = fill; tctx.fill(); }
    if (stroke) { tctx.strokeStyle = stroke; tctx.lineWidth = 1.5; tctx.stroke(); }
  }

  const landFill = '#1e6b40';
  const landStroke = '#28904e';
  const hillFill = '#174f30';

  // All major landmasses
  const landmasses = [
    // Europe + Asia (Eurasia) – simplified
    [[70,30],[72,65],[68,110],[60,138],[50,142],[42,142],[35,136],[30,130],[24,118],[20,110],[10,104],[5,100],[8,98],[16,96],[22,90],[20,86],[14,80],[8,78],[20,72],[24,66],[28,56],[34,42],[38,36],[42,30],[46,24],[54,14],[60,8],[68,24],[70,30]],
    // India Peninsula
    [[28,72],[32,74],[36,76],[30,96],[24,92],[18,84],[13,80],[8,77],[10,78],[14,80],[22,88],[28,96],[35,76]],
    // Africa
    [[36,-4],[38,12],[30,32],[22,40],[12,44],[2,42],[-12,40],[-24,34],[-34,20],[-20,16],[-5,12],[6,2],[6,-8],[14,-17],[30,-12],[36,-4]],
    // North America
    [[68,-140],[72,-120],[70,-82],[58,-68],[46,-64],[36,-74],[26,-78],[20,-87],[14,-85],[8,-78],[14,-74],[22,-70],[34,-72],[42,-68],[50,-56],[60,-64],[68,-82],[72,-92],[68,-140]],
    // South America
    [[10,-72],[12,-68],[6,-60],[0,-50],[-6,-34],[-20,-42],[-35,-56],[-54,-64],[-54,-68],[-40,-62],[-24,-50],[-10,-38],[0,-50],[6,-52],[10,-62],[10,-72]],
    // Australia
    [[-12,130],[-14,142],[-24,154],[-38,150],[-38,140],[-32,126],[-22,114],[-20,118],[-12,130]],
    // Japan
    [[44,142],[38,142],[34,132],[36,136],[44,142]],
    // UK + Ireland
    [[56,-6],[58,-4],[60,0],[58,2],[52,2],[50,0],[52,-4],[56,-6]],
    // Greenland
    [[60,-44],[70,-52],[80,-52],[84,-30],[76,-22],[68,-30],[60,-44]],
    // Indonesia
    [[4,96],[4,106],[0,104],[-6,106],[-8,114],[-8,118],[-4,120],[0,112],[4,106]],
    // Sri Lanka
    [[10,80],[8,82],[6,82],[6,80],[10,80]],
    // Arabian Peninsula
    [[28,36],[24,38],[16,42],[14,50],[22,58],[26,56],[30,52],[24,50],[28,36]],
    // Madagascar
    [[-12,44],[-14,50],[-24,48],[-26,44],[-20,42],[-14,44],[-12,44]],
    // New Zealand
    [[-36,174],[-38,178],[-46,172],[-44,168],[-38,170],[-36,174]],
  ];
  landmasses.forEach((pts, i) => drawLand(pts, landFill, landStroke));

  // Ice caps
  drawLand([[80,-180],[90,0],[80,180],[80,-180]], 'rgba(220,235,255,0.65)', null);
  drawLand([[-80,-180],[-90,0],[-80,180],[-80,-180]], 'rgba(220,235,255,0.5)', null);

  // China highlight (subtle)
  drawLand([[40,76],[38,80],[34,80],[30,96],[24,98],[22,106],[26,118],[34,120],[40,120],[46,106],[50,90],[46,78],[40,76]], 'rgba(227,36,27,0.08)', 'rgba(227,36,27,0.12)');
  // India highlight
  drawLand([[28,68],[32,74],[28,96],[22,90],[18,84],[14,78],[8,76],[14,74],[28,68]], 'rgba(255,153,0,0.08)', 'rgba(255,153,0,0.12)');

  const earthTexture = new THREE.CanvasTexture(tc);

  /* Earth Sphere */
  const earthGeo = new THREE.SphereGeometry(1, 72, 72);
  const earthMat = new THREE.MeshPhongMaterial({
    map: earthTexture,
    specular: new THREE.Color(0x1a3a6e),
    shininess: 28,
    bumpScale: 0.006
  });
  const earth = new THREE.Mesh(earthGeo, earthMat);
  scene.add(earth);

  /* Cloud layer */
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = 1024; cloudCanvas.height = 512;
  const cctx = cloudCanvas.getContext('2d');
  cctx.fillStyle = 'transparent';
  cctx.clearRect(0, 0, 1024, 512);
  for (let i = 0; i < 350; i++) {
    const x = Math.random() * 1024, y = Math.random() * 512;
    const r = 20 + Math.random() * 60;
    const g = cctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    cctx.beginPath();
    cctx.ellipse(x, y, r, r * 0.4, Math.random() * Math.PI, 0, Math.PI * 2);
    cctx.fillStyle = g;
    cctx.fill();
  }
  const cloudTex = new THREE.CanvasTexture(cloudCanvas);
  const cloudSphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.012, 48, 48),
    new THREE.MeshPhongMaterial({ map: cloudTex, transparent: true, opacity: 0.55, depthWrite: false })
  );
  scene.add(cloudSphere);

  /* Atmospheric glow */
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(1.06, 48, 48),
    new THREE.MeshPhongMaterial({ color: 0x3366ff, transparent: true, opacity: 0.09, side: THREE.FrontSide, depthWrite: false })
  ));
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(1.14, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0x1144cc, transparent: true, opacity: 0.05, side: THREE.BackSide, depthWrite: false })
  ));

  /* ── City pins + arcs ── */
  const cities = [
    { lat: 29.3, lon: 120.1, cn: true  },
    { lat: 31.2, lon: 121.5, cn: true  },
    { lat: 23.1, lon: 113.3, cn: true  },
    { lat: 18.9, lon:  72.9, cn: false },
    { lat: 17.4, lon:  78.5, cn: false },
    { lat: 13.1, lon:  80.3, cn: false },
  ];

  function ll2v(lat, lon, r) {
    const phi = (90 - lat) * Math.PI / 180;
    const theta = (lon + 180) * Math.PI / 180;
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
  }

  // Pins
  const cnMat = new THREE.MeshBasicMaterial({ color: 0xe3241b });
  const inMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const pinGeo = new THREE.SphereGeometry(0.024, 10, 10);
  cities.forEach(c => {
    const pin = new THREE.Mesh(pinGeo, c.cn ? cnMat : inMat);
    pin.position.copy(ll2v(c.lat, c.lon, 1.025));
    earth.add(pin);

    // Pulsing ring around each pin
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.028, 0.044, 16),
      new THREE.MeshBasicMaterial({ color: c.cn ? 0xe3241b : 0xffffff, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
    );
    ring.position.copy(ll2v(c.lat, c.lon, 1.028));
    ring.lookAt(new THREE.Vector3(0, 0, 0));
    ring.rotateX(Math.PI / 2);
    ring.userData.pulse = Math.random() * Math.PI * 2;
    earth.add(ring);
  });

  // Trade arcs
  const arcPairs = [[1, 3], [1, 5], [2, 4], [0, 4]];
  const arcDots = [];
  arcPairs.forEach(([ci, di], idx) => {
    const start = ll2v(cities[ci].lat, cities[ci].lon, 1.025);
    const end = ll2v(cities[di].lat, cities[di].lon, 1.025);
    const mid = start.clone().add(end).normalize().multiplyScalar(1.38);
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = curve.getPoints(80);

    const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const arcMat = new THREE.LineBasicMaterial({ color: 0xe3241b, transparent: true, opacity: 0.75 });
    earth.add(new THREE.Line(arcGeo, arcMat));

    // Ship icon dot on arc
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff3b30 })
    );
    earth.add(dot);
    arcDots.push({ dot, curve, t: idx * 0.25 });
  });

  /* ── Drag to rotate ── */
  let drag = false, lastX = 0, rotY = 0, autoRot = true;
  canvas.addEventListener('pointerdown', e => { drag = true; lastX = e.clientX; autoRot = false; });
  window.addEventListener('pointermove', e => { if (!drag) return; rotY += (e.clientX - lastX) * 0.004; lastX = e.clientX; });
  window.addEventListener('pointerup', () => { drag = false; setTimeout(() => { autoRot = true; }, 2500); });

  /* ── Animate ── */
  let gTime = 0;
  function globeFrame() {
    gTime += 0.012;
    if (autoRot) rotY += 0.003;
    earth.rotation.y = rotY;
    cloudSphere.rotation.y = rotY * 0.96 + gTime * 0.0005;

    // Pulsing rings
    earth.children.forEach(ch => {
      if (ch.userData.pulse !== undefined) {
        ch.userData.pulse += 0.04;
        ch.material.opacity = 0.3 + Math.sin(ch.userData.pulse) * 0.25;
        const s = 1 + Math.sin(ch.userData.pulse) * 0.25;
        ch.scale.setScalar(s);
      }
    });

    // Arc dots travel
    arcDots.forEach(ad => {
      ad.t = (ad.t + 0.004) % 1;
      ad.dot.position.copy(ad.curve.getPoint(ad.t));
    });

    // HTML label overlay
    cities.forEach((c, i) => {
      const lbl = labels[i];
      if (!lbl) return;
      const wp = ll2v(c.lat, c.lon, 1.025).applyMatrix4(earth.matrixWorld);
      const sv = wp.clone().project(camera);
      const visible = wp.z > 0.1;
      if (!visible) { lbl.style.display = 'none'; return; }
      const box = canvas.parentElement;
      const px = (sv.x * 0.5 + 0.5) * box.clientWidth;
      const py = (-sv.y * 0.5 + 0.5) * box.clientHeight;
      lbl.style.display = 'inline-flex';
      lbl.style.left = px + 'px';
      lbl.style.top = (py - 24) + 'px';
      lbl.style.opacity = Math.min(1, (wp.z - 0.1) * 5).toFixed(2);
    });

    renderer.render(scene, camera);
    requestAnimationFrame(globeFrame);
  }
  globeFrame();
})();

/* ═══════════════════════════════════════════════
   ULTRA-REALISTIC 3D SHIPMENT JOURNEY
   ─ Sculpted container vessel, 3-tier containers,
     funnel smoke particles, bow spray,
     high-res ocean waves, detailed ports,
     cinematic scroll-linked camera arc
═══════════════════════════════════════════════ */
(function initJourney() {
  const section = document.getElementById('journey');
  const canvas  = document.getElementById('sea');
  const steps   = document.querySelectorAll('#jSteps .j-step');
  const jFill   = document.getElementById('jFill');
  const jBoat   = document.getElementById('jBoat');
  const jDay    = document.getElementById('jday');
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
  steps.forEach((s, idx) => s.addEventListener('click', () => {
    const scrollable = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: section.offsetTop + (idx + 0.15) / steps.length * scrollable, behavior: 'smooth' });
  }));

  if (typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0xc8d8e8, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xc8d8e8, 0.013);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.2, 280);
  camera.position.set(-12, 8, 20);

  // Sky gradient via background canvas texture
  const skyC = document.createElement('canvas');
  skyC.width = 2; skyC.height = 128;
  const skyCtx = skyC.getContext('2d');
  const sg = skyCtx.createLinearGradient(0, 0, 0, 128);
  sg.addColorStop(0, '#7ec8e3');
  sg.addColorStop(0.55, '#cce5f4');
  sg.addColorStop(1, '#dbe8f4');
  skyCtx.fillStyle = sg;
  skyCtx.fillRect(0, 0, 2, 128);
  scene.background = new THREE.CanvasTexture(skyC);

  // Lighting
  scene.add(new THREE.HemisphereLight(0xddeeff, 0x224466, 1.0));
  const sun = new THREE.DirectionalLight(0xfff8e0, 2.2);
  sun.position.set(30, 50, 25);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2; sun.shadow.camera.far = 150;
  sun.shadow.camera.left = -50; sun.shadow.camera.right = 50;
  sun.shadow.camera.top = 40; sun.shadow.camera.bottom = -40;
  scene.add(sun);

  // --- OCEAN ---
  const seaGeo = new THREE.PlaneGeometry(280, 220, 128, 100);
  seaGeo.rotateX(-Math.PI / 2);
  const seaC = document.createElement('canvas');
  seaC.width = 512; seaC.height = 512;
  const sc = seaC.getContext('2d');
  const seaGrad = sc.createLinearGradient(0, 0, 0, 512);
  seaGrad.addColorStop(0, '#174b78');
  seaGrad.addColorStop(0.5, '#123960');
  seaGrad.addColorStop(1, '#0d2b4a');
  sc.fillStyle = seaGrad;
  sc.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 800; i++) {
    sc.fillStyle = `rgba(80,160,230,${Math.random() * 0.06})`;
    sc.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 4 + 1, 1);
  }
  const seaTex = new THREE.CanvasTexture(seaC);
  seaTex.wrapS = seaTex.wrapT = THREE.RepeatWrapping;
  seaTex.repeat.set(8, 6);
  const seaMat = new THREE.MeshStandardMaterial({
    map: seaTex, roughness: 0.12, metalness: 0.45, envMapIntensity: 0.8
  });
  const seaMesh = new THREE.Mesh(seaGeo, seaMat);
  seaMesh.receiveShadow = true;
  scene.add(seaMesh);

  // Distant coastline hills
  const hillMat = new THREE.MeshStandardMaterial({ color: 0x4a7c59, roughness: 0.9 });
  [-50, -20, 10, 38, 65].forEach((cx, idx) => {
    [1, 1.6, 2.3].forEach((scale, si) => {
      const h = new THREE.Mesh(new THREE.ConeGeometry(14 + idx, 6 + si * 3, 7), hillMat);
      h.position.set(cx + si * 8, 2 + si, -55 - idx * 6);
      h.scale.set(scale, 1, 0.9);
      scene.add(h);
    });
  });

  // ---- PORTS ----
  const concMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.88 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 });
  const craneMat = new THREE.MeshStandardMaterial({ color: 0xe3241b, roughness: 0.35, metalness: 0.3 });
  const yardCols = [0x1d4ed8, 0xe3241b, 0x047857, 0xd97706, 0x334155, 0x0ea5e9];

  function buildPort(px) {
    // Quay
    const q = new THREE.Mesh(new THREE.BoxGeometry(18, 2.4, 26), concMat);
    q.position.set(px, 0.8, -10); q.castShadow = true; q.receiveShadow = true;
    scene.add(q);

    // Container yard (3 stacks of 2)
    for (let i = 0; i < 5; i++) for (let h = 0; h < 2; h++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.1, 1.3),
        new THREE.MeshStandardMaterial({ color: yardCols[(i + h * 2) % yardCols.length], roughness: 0.6 }));
      b.position.set(px - 5.5 + i * 2.9, 2.6 + h * 1.15, -18); b.castShadow = true;
      scene.add(b);
    }

    // 2 large STS gantry cranes
    [-4, 4].forEach(ox => {
      const cg = new THREE.Group();
      // Legs (4-legged portal)
      [[-2.2, -2.5], [2.2, -2.5], [-2.2, 1.0], [2.2, 1.0]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.42, 12, 0.42), craneMat);
        leg.position.set(px + ox + lx, 7.2, lz + (px > 0 ? -8 : -8)); leg.castShadow = true;
        cg.add(leg);
      });
      // Horizontal boom (extends over ship)
      const boom = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 20), craneMat);
      boom.position.set(px + ox, 13.4, -4); boom.castShadow = true;
      cg.add(boom);
      // Trolley
      const trolley = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.55, 0.9), steelMat);
      trolley.position.set(px + ox, 13.1, 0); cg.add(trolley);
      // Cable + spreader
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 5, 6), steelMat);
      cable.position.set(px + ox, 10.4, 0); cg.add(cable);
      const spreader = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 1.5), steelMat);
      spreader.position.set(px + ox, 7.8, 0); cg.add(spreader);
      // Operator cab (white glass)
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 1.4),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 }));
      cab.position.set(px + ox, 12.6, -1.5); cg.add(cab);
      // Red running light
      const light = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0xff0000 }));
      light.position.set(px + ox, 14.1, 0); cg.add(light);
      scene.add(cg);
    });
  }
  buildPort(-28);
  buildPort(28);

  // ---- CONTAINER SHIP ----
  const ship = new THREE.Group();

  // Sculpted hull via lathe/extrude
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-6.8, -1.85); hullShape.lineTo(3.8, -1.85);
  hullShape.quadraticCurveTo(7.0, -1.5, 7.8, 0);
  hullShape.quadraticCurveTo(7.0, 1.5, 3.8, 1.85);
  hullShape.lineTo(-6.8, 1.85); hullShape.closePath();

  const extOpts = { depth: 1.8, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.14, bevelSegments: 3 };
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, extOpts);
  hullGeo.rotateX(Math.PI / 2);
  const hullMesh = new THREE.Mesh(hullGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.22 }));
  hullMesh.position.y = 2.0; hullMesh.castShadow = true; hullMesh.receiveShadow = true;
  ship.add(hullMesh);

  // Red anti-fouling stripe
  const loHull = new THREE.Mesh(
    new THREE.ExtrudeGeometry(hullShape, { depth: 0.7, bevelEnabled: false }),
    new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 })
  );
  loHull.geometry.rotateX(Math.PI / 2);
  loHull.position.y = 0.52;
  ship.add(loHull);

  // Hull "IMPORTNOW" branding
  const bC = document.createElement('canvas');
  bC.width = 512; bC.height = 80;
  const bCtx = bC.getContext('2d');
  bCtx.fillStyle = '#0f172a';
  bCtx.fillRect(0, 0, 512, 80);
  bCtx.fillStyle = '#ffffff';
  bCtx.font = 'bold 48px Sora, sans-serif';
  bCtx.textAlign = 'center';
  bCtx.textBaseline = 'middle';
  bCtx.fillText('IMPORTNOW', 256, 40);
  const bPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 0.85),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bC) })
  );
  bPlate.position.set(0.4, 1.3, 1.98);
  ship.add(bPlate);

  // Deck
  ship.add(Object.assign(new THREE.Mesh(
    new THREE.BoxGeometry(10.0, 0.14, 3.2),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 })
  ), { position: { x: -0.6, y: 2.08, z: 0 } }));

  // ── 3-tier colorful container stacks ──
  const cColors = [0xe3241b, 0x1d4ed8, 0x0f766e, 0xd97706, 0x334155, 0x0369a1, 0x7c3aed];
  for (let bx = -2.6; bx <= 3.6; bx += 1.46) {
    for (let by = 0; by < 3; by++) {
      for (let bz = -0.98; bz <= 0.98; bz += 0.98) {
        if (by === 2 && Math.abs(bx) > 2.5) continue;
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(1.38, 0.73, 0.9),
          new THREE.MeshStandardMaterial({
            color: cColors[Math.abs(Math.round(bx * 7 + by * 3 + bz * 11)) % cColors.length],
            roughness: 0.52, metalness: 0.08
          })
        );
        box.position.set(bx, 2.42 + by * 0.75, bz);
        box.castShadow = true; box.receiveShadow = true;
        ship.add(box);
      }
    }
  }

  // ── Bridge superstructure ──
  const wMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.05 });
  const bridgeBase = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.0, 3.1), wMat);
  bridgeBase.position.set(-4.6, 3.6, 0); bridgeBase.castShadow = true;
  ship.add(bridgeBase);
  const bridgeTop = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.7, 3.5), wMat);
  bridgeTop.position.set(-4.5, 5.0, 0);
  ship.add(bridgeTop);
  const windows = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.32, 3.4),
    new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.05, metalness: 0.9 })
  );
  windows.position.set(-4.5, 5.0, 0);
  ship.add(windows);

  // ── Funnel (red + black cap) ──
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.55, 1.6, 14), craneMat);
  funnel.position.set(-5.4, 5.3, 0); funnel.castShadow = true;
  ship.add(funnel);
  const funnelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.38, 14), steelMat);
  funnelCap.position.set(-5.4, 6.2, 0);
  ship.add(funnelCap);

  // ── Radar mast ──
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.2, 8), steelMat);
  mast.position.set(-4.3, 6.4, 0);
  ship.add(mast);
  const radarArm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.08), steelMat);
  radarArm.position.set(-4.3, 7.5, 0);
  ship.add(radarArm);

  // ── Funnel smoke particles ──
  const smokeGeo = new THREE.BufferGeometry();
  const SMOKE_COUNT = 180;
  const smokePos = new Float32Array(SMOKE_COUNT * 3);
  const smokeLife = new Float32Array(SMOKE_COUNT).map(() => Math.random());
  for (let i = 0; i < SMOKE_COUNT * 3; i += 3) {
    smokePos[i] = -5.4 + (Math.random() - 0.5) * 0.4;
    smokePos[i + 1] = 6.3 + Math.random() * 3;
    smokePos[i + 2] = (Math.random() - 0.5) * 0.4;
  }
  smokeGeo.setAttribute('position', new THREE.Float32BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({
    color: 0x94a3b8, size: 0.38, transparent: true, opacity: 0.28,
    sizeAttenuation: true, depthWrite: false
  });
  const smoke = new THREE.Points(smokeGeo, smokeMat);
  ship.add(smoke);

  // ── Bow spray particles ──
  const sprayGeo = new THREE.BufferGeometry();
  const SPRAY_COUNT = 120;
  const sprayPos = new Float32Array(SPRAY_COUNT * 3);
  const sprayLife = new Float32Array(SPRAY_COUNT).map(() => Math.random());
  sprayGeo.setAttribute('position', new THREE.Float32BufferAttribute(sprayPos, 3));
  const sprayMat = new THREE.PointsMaterial({
    color: 0xd0e8f8, size: 0.14, transparent: true, opacity: 0.5,
    sizeAttenuation: true, depthWrite: false
  });
  const spray = new THREE.Points(sprayGeo, sprayMat);
  ship.add(spray);

  // ── Foam wake ──
  const wakeGeo = new THREE.PlaneGeometry(14, 3.4);
  const wakeMat = new THREE.MeshBasicMaterial({ color: 0xe0f0fb, transparent: true, opacity: 0.42 });
  const wake = new THREE.Mesh(wakeGeo, wakeMat);
  wake.rotation.x = -Math.PI / 2;
  wake.position.set(-11, 0.2, 0);
  ship.add(wake);

  // Navigation lights
  const portLight = new THREE.PointLight(0x00ff00, 0.4, 3.5);
  portLight.position.set(7.6, 1.6, 1.4);
  ship.add(portLight);
  const starboardLight = new THREE.PointLight(0xff0000, 0.4, 3.5);
  starboardLight.position.set(7.6, 1.6, -1.4);
  ship.add(starboardLight);

  ship.position.set(-24, 0, 3.5);
  scene.add(ship);

  // ── Resize ──
  function resizeSea() {
    const box = canvas.parentElement;
    renderer.setSize(box.clientWidth, box.clientHeight, false);
    camera.aspect = box.clientWidth / box.clientHeight;
    camera.updateProjectionMatrix();
  }
  resizeSea();
  window.addEventListener('resize', resizeSea);

  // ── Render loop ──
  let time = 0;
  const posAttr = seaGeo.attributes.position;
  const sprayPosAttr = sprayGeo.attributes.position;
  const smokePosAttr = smokeGeo.attributes.position;

  function animate() {
    time += 0.022;

    // Multi-layer realistic ocean
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i), vz = posAttr.getZ(i);
      posAttr.setY(i,
        Math.sin(vx * 0.18 + time) * 0.26 +
        Math.cos(vz * 0.26 + time * 0.78) * 0.2 +
        Math.sin((vx + vz) * 0.14 - time * 1.1) * 0.12 +
        Math.sin(vx * 0.42 - time * 1.5) * 0.06
      );
    }
    posAttr.needsUpdate = true;
    seaGeo.computeVertexNormals();

    // Ship sailing
    const targetX = -23 + progress * 46;
    const speed = Math.abs(targetX - ship.position.x);
    ship.position.x += (targetX - ship.position.x) * 0.07;
    ship.position.y = Math.sin(time * 1.2) * 0.17;
    ship.rotation.z = Math.sin(time * 0.9) * 0.022;
    ship.rotation.x = Math.cos(time * 0.72) * 0.013;

    // Wake intensity
    wakeMat.opacity = Math.min(0.65, 0.12 + speed * 0.18);

    // Smoke particles
    for (let i = 0; i < SMOKE_COUNT; i++) {
      smokeLife[i] += 0.012;
      if (smokeLife[i] > 1) smokeLife[i] = 0;
      const idx = i * 3;
      smokePosAttr.setXYZ(
        i,
        -5.4 + ship.position.x + (Math.random() - 0.5) * 0.6 * smokeLife[i],
        6.3 + smokeLife[i] * 5.5,
        (Math.random() - 0.5) * 0.6 * smokeLife[i]
      );
    }
    smokePosAttr.needsUpdate = true;
    smokeMat.opacity = 0.18 + speed * 0.06;

    // Bow spray
    const bowX = ship.position.x + 7.4;
    for (let i = 0; i < SPRAY_COUNT; i++) {
      sprayLife[i] += 0.03;
      if (sprayLife[i] > 1) sprayLife[i] = 0;
      const a = (sprayLife[i]) * Math.PI * 0.6;
      sprayPosAttr.setXYZ(
        i,
        bowX + Math.cos(a) * sprayLife[i] * 1.8,
        Math.max(0, 0.4 - sprayLife[i] * 1.4) + ship.position.y,
        (Math.random() - 0.5) * 2.8 * sprayLife[i]
      );
    }
    sprayPosAttr.needsUpdate = true;
    sprayMat.opacity = Math.min(0.6, speed * 0.12 + 0.1);

    // Cinematic camera arc
    const camAngle = progress * Math.PI * 0.5;
    camera.position.x = ship.position.x + 6 - Math.sin(camAngle) * 2;
    camera.position.y = 7.5 + Math.sin(progress * Math.PI) * 5.5;
    camera.position.z = 18 + Math.sin(camAngle * 0.6) * 5;
    camera.lookAt(ship.position.x - 1, 2.2, 0);

    // Nav lights pulse
    portLight.intensity = 0.3 + Math.sin(time * 2.0) * 0.15;
    starboardLight.intensity = 0.3 + Math.cos(time * 2.0) * 0.15;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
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
    const landed = Math.round(base * (isAir ? 1.55 : 1.38));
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
    const name = document.getElementById('fname')?.value || '';
    const city = document.getElementById('fcity')?.value || '';
    const product = document.getElementById('fproduct')?.value || '';
    const qty = document.getElementById('fqty')?.value || '';
    const budget = document.getElementById('fbudget')?.value || '';
    const details = document.getElementById('fdetails')?.value || '';
    const msg = `Hi ImportNow! I'd like a free sourcing quote.\n\nName: ${name}\nCity: ${city}\nProduct: ${product}\nQuantity: ${qty}\nBudget: ${budget}\nDetails: ${details}`;
    window.open(`https://wa.me/919989724320?text=${encodeURIComponent(msg)}`, '_blank');
  });
}
