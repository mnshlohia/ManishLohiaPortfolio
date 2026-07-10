/* =========================================================
   Reactive background canvas
   - Easing radial cursor trail (lerp lag ~0.06)
   - Ambient circles that repel from the cursor and restore
   ========================================================= */
(function () {
  var canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0;

  // Pointer + eased trail
  var mouse = { x: -9999, y: -9999, active: false };
  var trail = { x: -9999, y: -9999 };
  var LAG = 0.06;
  var REPEL_RADIUS = 150;
  var REPEL_FORCE = 0.9;

  var circles = [];

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function initCircles() {
    circles = [];
    var count = 13; // 10–15 floating circles
    for (var i = 0; i < count; i++) {
      var vx = rand(-0.25, 0.25);
      var vy = rand(-0.25, 0.25);
      circles.push({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(24, 90),
        // base drift velocity we ease back toward after repel
        baseVx: vx,
        baseVy: vy,
        vx: vx,
        vy: vy,
        alpha: rand(0.02, 0.07)
      });
    }
  }

  function drawTrail() {
    if (!mouse.active) return;
    // ease the trail toward the pointer for a fluid lag
    trail.x += (mouse.x - trail.x) * LAG;
    trail.y += (mouse.y - trail.y) * LAG;

    var radius = 220;
    var grad = ctx.createRadialGradient(trail.x, trail.y, 0, trail.x, trail.y, radius);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.16)');
    grad.addColorStop(0.4, 'rgba(16, 185, 129, 0.07)');
    grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(trail.x - radius, trail.y - radius, radius * 2, radius * 2);
  }

  function updateCircle(c) {
    // Repel from cursor
    if (mouse.active) {
      var dx = c.x - mouse.x;
      var dy = c.y - mouse.y;
      var dist = Math.hypot(dx, dy) || 0.0001;
      if (dist < REPEL_RADIUS) {
        var strength = (1 - dist / REPEL_RADIUS) * REPEL_FORCE;
        c.vx += (dx / dist) * strength;
        c.vy += (dy / dist) * strength;
      }
    }

    // Ease velocity back toward the base drift (restores original path)
    c.vx += (c.baseVx - c.vx) * 0.04;
    c.vy += (c.baseVy - c.vy) * 0.04;

    c.x += c.vx;
    c.y += c.vy;

    // Wrap around edges
    if (c.x < -c.r) c.x = W + c.r;
    if (c.x > W + c.r) c.x = -c.r;
    if (c.y < -c.r) c.y = H + c.r;
    if (c.y > H + c.r) c.y = -c.r;

    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(16, 185, 129, ' + c.alpha + ')';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = document.documentElement.dataset.theme === 'dark'
      ? 'rgba(255, 255, 255, 0.035)'
      : 'rgba(16, 185, 129, 0.12)';
    ctx.stroke();
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < circles.length; i++) updateCircle(circles[i]);
    drawTrail();
    requestAnimationFrame(frame);
  }

  // Static (reduced-motion) render: just the ambient circles, no animation
  function renderStatic() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < circles.length; i++) {
      var c = circles[i];
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 185, 129, ' + c.alpha + ')';
      ctx.fill();
    }
  }

  window.addEventListener('mousemove', function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!mouse.active) { trail.x = e.clientX; trail.y = e.clientY; }
    mouse.active = true;
  });
  window.addEventListener('mouseout', function () { mouse.active = false; });
  window.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches[0]) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
      mouse.active = true;
    }
  }, { passive: true });
  window.addEventListener('touchend', function () { mouse.active = false; });

  window.addEventListener('resize', function () {
    resize();
    initCircles();
    if (reduceMotion) renderStatic();
  });

  resize();
  initCircles();
  if (reduceMotion) {
    renderStatic();
  } else {
    requestAnimationFrame(frame);
  }
})();
