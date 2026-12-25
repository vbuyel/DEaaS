/* DataLex Consulting — Interactive Blue Wireframe World Network Map
   Renders simplified continent meshes, curved global data arcs with light pulses,
   and smooth cursor-reactive node illumination + parallax. */
(() => {
  const canvas = document.querySelector('[data-world-canvas]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopMq = window.matchMedia && window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
  const shouldAnimate = () => !(reducedMq && reducedMq.matches);
  const isCursorInteractive = () => shouldAnimate() && (!desktopMq || desktopMq.matches);

  // Normalized [x, y] continent outlines (0..1 equirectangular-like projection tuned for hero)
  const CONTINENTS = [
    // North America
    [[0.06,0.22],[0.12,0.18],[0.18,0.18],[0.24,0.21],[0.29,0.27],[0.27,0.34],[0.24,0.38],[0.21,0.44],[0.19,0.48],[0.17,0.46],[0.14,0.40],[0.10,0.34],[0.07,0.28]],
    // Greenland
    [[0.30,0.13],[0.36,0.12],[0.39,0.16],[0.36,0.23],[0.32,0.22]],
    // South America
    [[0.22,0.52],[0.27,0.53],[0.32,0.58],[0.33,0.65],[0.30,0.74],[0.26,0.84],[0.24,0.88],[0.22,0.81],[0.21,0.70],[0.20,0.58]],
    // Europe
    [[0.45,0.28],[0.48,0.22],[0.53,0.19],[0.58,0.21],[0.60,0.27],[0.57,0.34],[0.52,0.36],[0.47,0.35],[0.45,0.32]],
    // Africa
    [[0.44,0.41],[0.50,0.39],[0.56,0.41],[0.61,0.48],[0.60,0.57],[0.57,0.67],[0.54,0.77],[0.50,0.77],[0.48,0.66],[0.45,0.56],[0.42,0.48]],
    // Asia
    [[0.58,0.21],[0.67,0.18],[0.77,0.20],[0.87,0.23],[0.92,0.29],[0.88,0.38],[0.83,0.45],[0.79,0.52],[0.74,0.52],[0.70,0.46],[0.65,0.45],[0.60,0.39],[0.58,0.31]],
    // Australia
    [[0.79,0.65],[0.86,0.64],[0.91,0.69],[0.90,0.78],[0.84,0.81],[0.78,0.76],[0.77,0.70]]
  ];

  // Global consulting/data hub coordinates [x, y]
  const HUBS = [
    [0.14, 0.32], [0.22, 0.34], [0.26, 0.30], // North America
    [0.28, 0.62], [0.26, 0.74],               // South America
    [0.48, 0.28], [0.52, 0.27], [0.55, 0.29], [0.53, 0.33], // Europe
    [0.50, 0.48], [0.56, 0.56], [0.53, 0.71], // Africa
    [0.64, 0.38], [0.71, 0.42], [0.78, 0.36], [0.85, 0.34], [0.80, 0.47], // Asia
    [0.86, 0.73]                              // Australia
  ];

  // Build triangulated-feel interior mesh nodes for each continent
  const nodes = [];
  const edges = [];

  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const intersect = ((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  // Deterministic pseudo-random for consistent crisp mesh
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  CONTINENTS.forEach((poly, ci) => {
    const startIdx = nodes.length;
    poly.forEach(([x, y]) => nodes.push({ x, y, bx: x, by: y, ci, hub: false, phase: rand() * Math.PI * 2 }));
    // Interior grid points inside each continent
    for (let gx = 0.04; gx <= 0.96; gx += 0.026) {
      for (let gy = 0.12; gy <= 0.88; gy += 0.032) {
        const jx = gx + (rand() - 0.5) * 0.014;
        const jy = gy + (rand() - 0.5) * 0.016;
        if (pointInPoly(jx, jy, poly)) {
          nodes.push({ x: jx, y: jy, bx: jx, by: jy, ci, hub: false, phase: rand() * Math.PI * 2 });
        }
      }
    }
    // Connect nearby nodes within the same continent
    for (let i = startIdx; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].bx - nodes[j].bx;
        const dy = nodes[i].by - nodes[j].by;
        const d = Math.hypot(dx, dy);
        if (d < 0.056) {
          edges.push([i, j, d]);
        }
      }
    }
  });

  // Add major hub nodes
  const hubIndices = HUBS.map(([x, y]) => {
    const idx = nodes.length;
    nodes.push({ x, y, bx: x, by: y, ci: -1, hub: true, phase: rand() * Math.PI * 2 });
    return idx;
  });

  // Curved international data arcs between hubs
  const ARC_PAIRS = [
    [1, 5], [2, 6], [2, 7], [0, 5],
    [5, 12], [6, 13], [7, 14], [7, 15],
    [5, 9], [6, 10], [8, 11],
    [2, 3], [3, 9], [4, 11],
    [12, 16], [13, 17], [14, 17], [15, 16]
  ];
  const arcs = ARC_PAIRS.map(([a, b], idx) => ({
    a: hubIndices[a],
    b: hubIndices[b],
    speed: 0.12 + (idx % 5) * 0.035,
    offset: (idx * 0.19) % 1,
    lift: 0.06 + (idx % 4) * 0.025
  }));

  // Background subtle global wireframe rays
  const bgRays = [];
  for (let i = 0; i < 16; i++) {
    bgRays.push([rand(), rand() < 0.5 ? 0 : 1, rand(), rand() < 0.5 ? 0 : 1]);
  }

  let width = 1440;
  let height = 900;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const pointer = { x: -9999, y: -9999, active: false };

  let rafId = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(320, rect.width);
    height = Math.max(400, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!isCursorInteractive()) {
      pointer.active = false;
    }
    if (!shouldAnimate()) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      render(0);
    } else if (!rafId) {
      rafId = requestAnimationFrame(render);
    }
  }

  const heroSection = canvas.closest('section') || canvas.parentElement;
  heroSection.addEventListener('pointermove', (e) => {
    if (!isCursorInteractive() || e.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  });

  heroSection.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  window.addEventListener('resize', resize);

  // Static aspect-preserving cover projection (16:9 world map, never squished or shifted)
  function toScreen(nx, ny) {
    const mapAspect = 16 / 9;
    let mapW = width;
    let mapH = width / mapAspect;
    if (mapH < height) {
      mapH = height;
      mapW = height * mapAspect;
    }
    const offX = (width - mapW) * 0.5;
    const offY = (height - mapH) * 0.5;
    return [offX + nx * mapW, offY + ny * mapH];
  }

  function render(now) {
    const animate = shouldAnimate();
    const cursorActive = pointer.active && isCursorInteractive();
    const t = now * 0.001;

    // Deep midnight navy ocean gradient
    const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.45, width * 0.05, width * 0.5, height * 0.5, width * 0.78);
    bgGrad.addColorStop(0, '#0b2a5b');
    bgGrad.addColorStop(0.55, '#071b3d');
    bgGrad.addColorStop(1, '#040e24');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle global geometric background lines
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = 'rgba(56, 139, 253, 0.09)';
    bgRays.forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1 * width, y1 * height);
      ctx.lineTo(x2 * width, y2 * height);
      ctx.stroke();
    });

    // Draw soft filled continent silhouettes
    CONTINENTS.forEach((poly) => {
      ctx.beginPath();
      poly.forEach(([nx, ny], idx) => {
        const [sx, sy] = toScreen(nx, ny);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(26, 95, 198, 0.24)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(84, 165, 255, 0.34)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Compute static screen positions + cursor illumination (map stays completely still)
    const coords = new Array(nodes.length);
    const radius = Math.min(width, height) * 0.22;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const [sx, sy] = toScreen(n.bx, n.by);
      let glow = 0;
      if (cursorActive) {
        const dist = Math.hypot(sx - pointer.x, sy - pointer.y);
        if (dist < radius) {
          glow = 1 - dist / radius;
        }
      }
      coords[i] = [sx, sy, glow];
    }

    // Draw continent wireframe mesh edges
    ctx.lineWidth = 0.75;
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i];
      const [x1, y1, g1] = coords[a];
      const [x2, y2, g2] = coords[b];
      const boost = Math.max(g1, g2);
      ctx.strokeStyle = boost > 0.05
        ? `rgba(115, 192, 255, ${0.22 + boost * 0.55})`
        : 'rgba(64, 148, 255, 0.20)';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Draw cursor-to-node dynamic filaments (desktop only)
    if (cursorActive) {
      const linkDist = 150;
      for (let i = 0; i < coords.length; i++) {
        const [sx, sy] = coords[i];
        const dist = Math.hypot(sx - pointer.x, sy - pointer.y);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.55;
          ctx.strokeStyle = `rgba(147, 213, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }
      }
      // Subtle cursor aura
      const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 110);
      aura.addColorStop(0, 'rgba(96, 180, 255, 0.22)');
      aura.addColorStop(1, 'rgba(96, 180, 255, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 110, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw curved international data arcs & traveling light pulses
    arcs.forEach((arc) => {
      const [x1, y1] = coords[arc.a];
      const [x2, y2] = coords[arc.b];
      const mx = (x1 + x2) * 0.5;
      const my = (y1 + y2) * 0.5 - Math.hypot(x2 - x1, y2 - y1) * 0.22 - arc.lift * height * 0.2;

      ctx.strokeStyle = 'rgba(130, 202, 255, 0.34)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.stroke();

      if (animate) {
        const p = (t * arc.speed + arc.offset) % 1;
        const inv = 1 - p;
        const px = inv * inv * x1 + 2 * inv * p * mx + p * p * x2;
        const py = inv * inv * y1 + 2 * inv * p * my + p * p * y2;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Draw vertices & glowing hub nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const [sx, sy, glow] = coords[i];
      if (n.hub) {
        const pulse = !animate ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.2 + n.phase);
        ctx.fillStyle = `rgba(130, 206, 255, ${(0.18 + pulse * 0.22 + glow * 0.3).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 6 + pulse * 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e8f4ff';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (glow > 0.05) {
        ctx.fillStyle = `rgba(180, 228, 255, ${(0.35 + glow * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + glow * 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(110, 185, 255, 0.42)';
        ctx.beginPath();
        ctx.arc(sx, sy, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (animate) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  }

  resize();
  window.addEventListener('pagehide', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
})();
