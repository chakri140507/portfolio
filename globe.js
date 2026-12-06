(() => {
  const canvas = document.getElementById('contact-globe');
  if (!canvas || typeof globeLand === 'undefined') return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const lite = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx || lite) return;

  const fallback = canvas.previousElementSibling;
  const instruction = document.getElementById('globe-instruction');
  const rad = Math.PI / 180;
  const tau = Math.PI * 2;
  const vector = (latitude, longitude) => {
    const lat = latitude * rad;
    const lon = longitude * rad;
    return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
  };

  const encoded = atob(globeLand);
  const land = new Float32Array(encoded.length * 1.5);
  for (let i = 0; i < encoded.length; i += 2) {
    land.set(vector(encoded.charCodeAt(i) - 90, encoded.charCodeAt(i + 1) * 2 - 179), i * 1.5);
  }

  const grid = [];
  const increments = Array.from({ length: 73 }, (_, i) => i * 5);
  for (let lat = -60; lat <= 60; lat += 30) grid.push(increments.map(lon => vector(lat, lon)));
  for (let lon = 0; lon < 360; lon += 30) grid.push(increments.slice(0, 37).map(lat => vector(lat - 90, lon)));
  const nodes = [[16.5, 80.6], [51.5, -.13], [25.2, 55.3], [1.35, 103.8],
    [35.7, 139.7], [40.7, -74], [-33.9, 151.2], [-1.3, 36.8], [-23.6, -46.6]].map(pair => vector(...pair));

  const routes = [[0, 1], [0, 3], [2, 7], [3, 4], [4, 6], [1, 5], [5, 8]].map(([a, b]) => {
    const start = nodes[a], end = nodes[b];
    const theta = Math.acos(start.reduce((dot, part, i) => dot + part * end[i], 0));
    const divisor = Math.sin(theta);
    return Array.from({ length: 39 }, (_, i) => {
      const t = i / 38;
      const from = Math.sin((1 - t) * theta) / divisor;
      const to = Math.sin(t * theta) / divisor;
      const rise = 1 + Math.sin(Math.PI * t) * .16;
      return start.map((part, j) => (part * from + end[j] * to) * rise);
    });
  });

  let yaw = -59 * rad;
  let tilt = 16 * rad;
  let visible = false;
  let frame = 0;
  let previous = 0;
  let easedTime = 0;
  let resumeAt = 0;
  let drag = null;
  let width = 0;
  let ocean;
  let atmosphere;

  function draw() {
    if (!width) return;
    const center = width / 2;
    const radius = width * .378;
    const a = Math.sin(yaw), b = Math.cos(yaw), c = Math.sin(tilt), d = Math.cos(tilt);
    const project = ([x, y, z]) => {
      const forward = z * b - x * a;
      return [center + (x * b + z * a) * radius, center - (y * d - forward * c) * radius,
        y * c + forward * d];
    };
    const circle = (x, y, r) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, tau);
    };

    ctx.clearRect(0, 0, width, width);
    ctx.fillStyle = atmosphere;
    ctx.fillRect(0, 0, width, width);
    circle(center, center, radius);
    ctx.fillStyle = ocean;
    ctx.fill();
    ctx.strokeStyle = '#70c6f29c';
    ctx.lineWidth = .85;
    ctx.stroke();

    function visibleLine(points, lifted = false) {
      ctx.beginPath();
      let drawing = false;
      for (const point of points) {
        const [x, y, z] = project(point);
        const onScreen = z >= 0 || (lifted && Math.hypot(x - center, y - center) > radius);
        if (onScreen) {
          if (drawing) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        drawing = onScreen;
      }
      ctx.stroke();
    }

    ctx.strokeStyle = '#6bb7e333';
    ctx.lineWidth = .65;
    grid.forEach(line => visibleLine(line));

    ctx.beginPath();
    for (let i = 0; i < land.length; i += 3) {
      const x = land[i], y = land[i + 1], z = land[i + 2];
      const front = z * b - x * a;
      const depth = y * c + front * d;
      if (depth <= 0) continue;
      const px = center + (x * b + z * a) * radius;
      const py = center - (y * d - front * c) * radius;
      const size = (.55 + depth * 1.05) * width / 440;
      ctx.rect(px - size / 2, py - size / 2, size, size);
    }
    ctx.fillStyle = '#72d8ffcc';
    ctx.fill();

    ctx.strokeStyle = '#61c9ffc2';
    ctx.lineWidth = .95;
    routes.forEach((route, index) => {
      visibleLine(route, true);
      const point = route[Math.floor((easedTime * .00054 + index * .19) % 1 * route.length)];
      const [x, y, z] = project(point);
      if (z < 0 && Math.hypot(x - center, y - center) <= radius) return;
      circle(x, y, 2);
      ctx.fillStyle = '#d6faff';
      ctx.fill();
    });

    for (const point of nodes) {
      const [x, y, z] = project(point);
      if (z <= 0) continue;
      circle(x, y, 5);
      ctx.fillStyle = '#5edcff42';
      ctx.fill();
      circle(x, y, 2);
      ctx.fillStyle = '#d2faff';
      ctx.fill();
    }
  }

  function resize() {
    if (canvas.hidden) return;
    width = canvas.clientWidth;
    if (!width) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.65);
    canvas.width = canvas.height = Math.round(width * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const center = width / 2;
    const radius = width * .378;
    ocean = ctx.createRadialGradient(width * .35, width * .29, radius * .09, center, center, radius);
    ocean.addColorStop(0, '#184b73');
    ocean.addColorStop(.72, '#092543');
    ocean.addColorStop(1, '#081729');
    atmosphere = ctx.createRadialGradient(center, center, radius * .75, center, center, radius * 1.24);
    atmosphere.addColorStop(0, 'transparent');
    atmosphere.addColorStop(.54, '#29a2ed62');
    atmosphere.addColorStop(1, 'transparent');
    if (visible) draw();
  }

  function tick(now) {
    frame = 0;
    if (document.hidden || !visible || motion.matches) return;
    const elapsed = previous ? Math.min(50, now - previous) : 16;
    if (elapsed >= 25 || !previous) {
      previous = now;
      easedTime += elapsed;
      if (!drag && now >= resumeAt) yaw = (yaw - elapsed * .000095) % tau;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    canvas.hidden = instruction.hidden = motion.matches;
    fallback.hidden = !motion.matches;
    canvas.tabIndex = motion.matches ? -1 : 0;
    if (visible && !document.hidden && !motion.matches) {
      if (!width) resize();
      if (!frame) { previous = 0; frame = requestAnimationFrame(tick); }
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    yaw = (yaw + (event.clientX - drag.x) * .008) % tau;
    tilt = Math.max(-1.15, Math.min(1.15, tilt + (event.clientY - drag.y) * .006));
    drag = { id: drag.id, x: event.clientX, y: event.clientY };
    if (visible) draw();
  });
  canvas.addEventListener('lostpointercapture', () => {
    drag = null;
    canvas.classList.remove('is-dragging');
    resumeAt = performance.now() + 1200;
  });
  canvas.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') yaw += (event.key === 'ArrowLeft' ? -.15 : .15);
    else tilt = Math.max(-1.15, Math.min(1.15, tilt + (event.key === 'ArrowUp' ? -.13 : .13)));
    resumeAt = performance.now() + 1200;
    if (visible) draw();
  });

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas.parentElement);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  sync();
})();
