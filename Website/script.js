/* A lightweight orthographic Earth preview. Imagery: NASA Earth Observatory. */
(() => {
  const canvas = document.getElementById('earth');
  const context = canvas.getContext('2d', { alpha: true });
  const toggle = document.getElementById('toggle-motion');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!context) { showFallback(); return; }
  const size = window.innerWidth < 700 ? 420 : 540;
  canvas.width = canvas.height = size;
  const frame = context.createImageData(size, size);
  const samples = [];
  const radius = size * .465;
  // Precompute the projection and lighting. Each frame only changes texture longitude.
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - size / 2) / radius;
      const ny = (size / 2 - y) / radius;
      const r2 = nx * nx + ny * ny;
      if (r2 >= 1) continue;
      const z = Math.sqrt(1 - r2);
      const latitude = Math.asin(ny);
      const longitude = Math.atan2(nx, z);
      const lighting = .36 + .64 * Math.max(0, -nx * .4 + ny * .22 + z * .88);
      samples.push({ index: (y * size + x) * 4, u: longitude / (2 * Math.PI), v: .5 - latitude / Math.PI, light: lighting, alpha: Math.min(1, (1 - Math.sqrt(r2)) * radius) });
    }
  }
  const image = new Image();
  let texture, width, height, rotation = .61, paused = reducedMotion.matches;
  let dragging = false, lastPointerX = 0, visible = true, lastTime = 0, frameId = null;
  function syncButton() {
    toggle.setAttribute('aria-label', paused ? 'Resume Earth rotation' : 'Pause Earth rotation');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
  }
  function render() {
    if (!texture) return;
    const output = frame.data;
    for (const sample of samples) {
      const u = ((sample.u + rotation) % 1 + 1) % 1;
      const tx = Math.floor(u * width), ty = Math.min(height - 1, Math.floor(sample.v * height));
      const source = (ty * width + tx) * 4, index = sample.index;
      output[index] = texture[source] * sample.light;
      output[index + 1] = texture[source + 1] * sample.light;
      output[index + 2] = texture[source + 2] * sample.light;
      output[index + 3] = 255 * sample.alpha;
    }
    context.putImageData(frame, 0, 0);
  }
  function animate(time) {
    frameId = null;
    if (paused || dragging || !visible || document.hidden) { lastTime = 0; return; }
    if (time - lastTime >= 55) {
      if (lastTime) rotation += Math.min(time - lastTime, 100) * .000007;
      lastTime = time;
      render();
    }
    frameId = requestAnimationFrame(animate);
  }
  function start() { if (frameId === null && texture && !paused && visible && !document.hidden && !dragging) frameId = requestAnimationFrame(animate); }
  image.onload = () => {
    const source = document.createElement('canvas');
    width = source.width = image.naturalWidth; height = source.height = image.naturalHeight;
    const sourceContext = source.getContext('2d', { willReadFrequently: true });
    if (!sourceContext) { showFallback(); return; }
    sourceContext.drawImage(image, 0, 0);
    texture = sourceContext.getImageData(0, 0, width, height).data;
    source.width = source.height = 0;
    render(); syncButton(); start();
  };
  image.onerror = showFallback;
  image.src = 'assets/earth.jpg';
  function showFallback() {
    canvas.hidden = true;
    document.getElementById('planet-fallback').hidden = false;
    document.querySelector('.preview-controls').hidden = true;
    document.querySelector('.preview-caption').hidden = true;
  }
  document.getElementById('rotate-left').addEventListener('click', () => { rotation -= .04; render(); });
  document.getElementById('rotate-right').addEventListener('click', () => { rotation += .04; render(); });
  toggle.addEventListener('click', () => { paused = !paused; lastTime = 0; syncButton(); start(); });
  canvas.addEventListener('pointerdown', event => { dragging = true; lastPointerX = event.clientX; canvas.setPointerCapture(event.pointerId); });
  canvas.addEventListener('pointermove', event => { if (!dragging) return; rotation -= (event.clientX - lastPointerX) / (size * 1.5); lastPointerX = event.clientX; render(); });
  function endDrag() { dragging = false; lastTime = 0; start(); }
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  document.addEventListener('visibilitychange', () => { lastTime = 0; start(); });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; lastTime = 0; start(); }).observe(canvas);
  reducedMotion.addEventListener('change', event => { paused = event.matches; lastTime = 0; syncButton(); start(); });
  syncButton();
})();
