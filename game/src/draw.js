// Small canvas painting helpers shared by every scene.
// All scenes are drawn with code — no image files, no network.

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

// A faceted crystal point standing on (x, baseY), `h` tall, `w` wide.
export function crystal(ctx, x, baseY, w, h, light, mid, dark) {
  const top = baseY - h;
  const shoulder = baseY - h * 0.62;
  poly(ctx, [[x, top], [x + w / 2, shoulder], [x + w / 2, baseY], [x, baseY]], mid);
  poly(ctx, [[x, top], [x - w / 2, shoulder], [x - w / 2, baseY], [x, baseY]], dark);
  poly(ctx, [[x, top], [x + w * 0.18, shoulder], [x + w * 0.18, baseY], [x, baseY]], light);
  line(ctx, x, top, x, baseY, 'rgba(255,255,255,.55)', 1.6);
  circle(ctx, x - w * 0.14, top + h * 0.3, 2.4, 'rgba(255,255,255,.9)');
}

// A potted plant with arching leaves; `flower` adds one open bloom.
export function plant(ctx, x, baseY, scale, flowerColour) {
  poly(ctx, [[x - 24 * scale, baseY], [x + 24 * scale, baseY],
    [x + 17 * scale, baseY + 34 * scale], [x - 17 * scale, baseY + 34 * scale]], '#b5542d');
  rr(ctx, x - 27 * scale, baseY - 8 * scale, 54 * scale, 12 * scale, 4);
  ctx.fillStyle = '#cf6a3a'; ctx.fill();
  const leaves = [[-34, -52], [-16, -74], [2, -84], [20, -70], [36, -46], [-44, -26], [46, -22]];
  for (const [dx, dy] of leaves) {
    ctx.beginPath();
    ctx.moveTo(x, baseY - 6 * scale);
    ctx.quadraticCurveTo(
      x + dx * 0.5 * scale, baseY + dy * 0.8 * scale,
      x + dx * scale, baseY + dy * scale);
    ctx.quadraticCurveTo(
      x + dx * 0.35 * scale, baseY + dy * 0.45 * scale,
      x, baseY - 6 * scale);
    ctx.fillStyle = '#2e7d4f';
    ctx.fill();
  }
  if (flowerColour) {
    const fx = x + 30 * scale, fy = baseY - 62 * scale;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ellipse(ctx, fx + Math.cos(a) * 9 * scale, fy + Math.sin(a) * 9 * scale,
        8 * scale, 5.5 * scale, flowerColour, a);
    }
    circle(ctx, fx, fy, 5.5 * scale, '#ffd98a');
  }
}

// A row of book spines on a shelf line.
export function books(ctx, x, shelfY, colours, heights) {
  let cx = x;
  colours.forEach((colour, i) => {
    const h = heights[i % heights.length];
    const w = 15 + (i % 3) * 3;
    rr(ctx, cx, shelfY - h, w, h, 2);
    ctx.fillStyle = colour; ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,.75)';
    ctx.fillRect(cx + 3, shelfY - h + 7, w - 6, 3);
    cx += w + 3;
  });
  return cx;
}

// Four-point sparkle star.
export function sparkle(ctx, x, y, r, colour) {
  poly(ctx, [[x, y - r], [x + r * 0.24, y - r * 0.24], [x + r, y],
    [x + r * 0.24, y + r * 0.24], [x, y + r], [x - r * 0.24, y + r * 0.24],
    [x - r, y], [x - r * 0.24, y - r * 0.24]], colour);
}

// Deterministic pseudo-random from a seed, for stars and texture dots.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
