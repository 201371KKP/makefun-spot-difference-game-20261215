// The three hand-painted pictures. Each painter takes the twin flag:
// twin=false paints the original, twin=true paints the same scene with
// exactly seven details changed (see config.js for their positions).

import { rr, circle, ellipse, poly, line, grad, crystal, plant, books, sparkle, seeded } from './draw.js';

/* ---------------- Level 1: The Crystal Atelier ---------------- */

function atelier(ctx, twin) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 500, [[0, '#4a2c50'], [0.72, '#5d3550'], [1, '#3c2340']]);
  ctx.fillRect(0, 0, 560, 500);
  // wallpaper diamonds
  ctx.fillStyle = 'rgba(255,220,170,.07)';
  for (let y = 24; y < 380; y += 44) {
    for (let x = 22 + ((y / 44) % 2) * 22; x < 560; x += 44) {
      poly(ctx, [[x, y - 7], [x + 7, y], [x, y + 7], [x - 7, y]], 'rgba(255,220,170,.07)');
    }
  }
  // floor
  ctx.fillStyle = grad(ctx, 0, 384, 0, 500, [[0, '#7a4a2c'], [1, '#54301c']]);
  ctx.fillRect(0, 384, 560, 116);
  for (let x = 0; x <= 560; x += 70) line(ctx, x, 384, x - 26, 500, 'rgba(0,0,0,.25)', 2);
  line(ctx, 0, 384, 560, 384, '#2c1830', 5);

  // arched window with night sky
  rr(ctx, 34, 30, 128, 196, 58); ctx.fillStyle = '#2c1a33'; ctx.fill();
  rr(ctx, 42, 38, 112, 180, 50);
  ctx.fillStyle = grad(ctx, 0, 38, 0, 218, [[0, '#101c3f'], [1, '#2c4470']]); ctx.fill();
  ctx.save();
  rr(ctx, 42, 38, 112, 180, 50); ctx.clip();
  const rnd = seeded(41);
  for (let i = 0; i < 34; i++) {
    circle(ctx, 48 + rnd() * 100, 44 + rnd() * 160, 1 + rnd() * 1.6, 'rgba(255,246,210,.9)');
  }
  // DIFFERENCE 1: crescent moon vs full moon
  if (twin) {
    circle(ctx, 96, 92, 25, '#ffeeb8');
    circle(ctx, 88, 84, 5, '#e8d194'); circle(ctx, 104, 100, 4, '#e8d194');
  } else {
    circle(ctx, 96, 92, 25, '#ffeeb8');
    circle(ctx, 110, 84, 21, '#16264c');
  }
  poly(ctx, [[42, 218], [86, 168], [122, 198], [154, 172], [154, 218]], '#1a2c4e');
  ctx.restore();
  line(ctx, 98, 40, 98, 216, '#2c1a33', 5);
  line(ctx, 44, 140, 152, 140, '#2c1a33', 5);
  // curtains
  poly(ctx, [[34, 30], [62, 30], [54, 226], [34, 226]], '#93365a');
  poly(ctx, [[162, 30], [134, 30], [142, 226], [162, 226]], '#93365a');
  circle(ctx, 52, 150, 7, '#ffd98a'); circle(ctx, 144, 150, 7, '#ffd98a');

  // DIFFERENCE 2: wall clock tells another hour
  circle(ctx, 430, 84, 40, '#2c1a33');
  circle(ctx, 430, 84, 34, '#fff3d6');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 430 + Math.cos(a) * 27, 84 + Math.sin(a) * 27,
      430 + Math.cos(a) * 31, 84 + Math.sin(a) * 31, '#7a4a2c', 2.4);
  }
  const hourA = twin ? -Math.PI / 2 + (9.2 / 12) * Math.PI * 2 : -Math.PI / 2 + (4.2 / 12) * Math.PI * 2;
  const minA = -Math.PI / 2 + (12 / 60) * Math.PI * 2;
  line(ctx, 430, 84, 430 + Math.cos(hourA) * 18, 84 + Math.sin(hourA) * 18, '#3a2110', 4.5);
  line(ctx, 430, 84, 430 + Math.cos(minA) * 26, 84 + Math.sin(minA) * 26, '#3a2110', 3);
  circle(ctx, 430, 84, 4, '#b5542d');

  // crystal shelf
  ctx.fillStyle = '#6b3d22'; ctx.fillRect(186, 206, 176, 10);
  ctx.fillStyle = '#54301c'; ctx.fillRect(186, 216, 176, 5);
  poly(ctx, [[200, 221], [216, 221], [200, 240]], '#54301c');
  poly(ctx, [[348, 221], [332, 221], [348, 240]], '#54301c');
  crystal(ctx, 214, 206, 30, 58, '#d9f6ff', '#7dd7f2', '#3d8fb5');
  // DIFFERENCE 3: the tall crystal changes colour
  if (twin) crystal(ctx, 262, 206, 44, 104, '#ffe3f2', '#ff9ecb', '#c95d96');
  else crystal(ctx, 262, 206, 44, 104, '#e6dcff', '#b388ff', '#7a55c9');
  crystal(ctx, 306, 206, 30, 66, '#e2ffe9', '#7ee2a8', '#3d9e68');
  crystal(ctx, 338, 206, 22, 44, '#fff3d6', '#ffd98a', '#d99a3d');
  sparkle(ctx, 238, 118, 9, 'rgba(255,255,255,.85)');
  sparkle(ctx, 322, 140, 7, 'rgba(255,255,255,.7)');

  // book shelf (right)
  ctx.fillStyle = '#6b3d22'; ctx.fillRect(382, 176, 150, 9);
  books(ctx, 390, 176, ['#2e6f7e', '#93365a', '#d99a3d', '#3d9e68', '#7a55c9', '#b5542d', '#2c4470'],
    [46, 54, 42, 52, 46, 56, 44]);

  // framed picture
  rr(ctx, 196, 44, 92, 66, 6); ctx.fillStyle = '#d99a3d'; ctx.fill();
  rr(ctx, 203, 51, 78, 52, 4);
  ctx.fillStyle = grad(ctx, 0, 51, 0, 103, [[0, '#bfe9ff'], [1, '#eafff2']]); ctx.fill();
  poly(ctx, [[203, 103], [238, 66], [262, 88], [281, 72], [281, 103]], '#3d9e68');
  circle(ctx, 222, 64, 8, '#ffd98a');

  // work table with jars and tools
  ctx.fillStyle = '#6b3d22'; ctx.fillRect(168, 312, 190, 12);
  ctx.fillRect(180, 324, 12, 62); ctx.fillRect(334, 324, 12, 62);
  for (const [jx, jc] of [[196, '#7dd7f2'], [226, '#ff9ecb'], [256, '#7ee2a8']]) {
    rr(ctx, jx, 278, 24, 34, 6); ctx.fillStyle = 'rgba(220,240,255,.35)'; ctx.fill();
    poly(ctx, [[jx + 12, 284], [jx + 19, 298], [jx + 12, 308], [jx + 5, 298]], jc);
    ctx.fillStyle = '#8a5a33'; ctx.fillRect(jx + 2, 272, 20, 7);
  }
  ellipse(ctx, 316, 306, 26, 8, '#93365a');
  crystal(ctx, 316, 306, 20, 34, '#e6dcff', '#b388ff', '#7a55c9');
  // teapot and cup
  ellipse(ctx, 150, 300, 24, 17, '#2e6f7e');
  poly(ctx, [[128, 296], [112, 286], [126, 306]], '#2e6f7e');
  ctx.beginPath(); ctx.arc(172, 298, 10, -1.1, 1.1); ctx.strokeStyle = '#2e6f7e'; ctx.lineWidth = 5; ctx.stroke();
  circle(ctx, 150, 282, 5, '#ffd98a');

  // DIFFERENCE 5: a flower opens on the plant (twin only)
  plant(ctx, 84, 362, 1, twin ? '#ff9ecb' : null);

  // DIFFERENCE 4: lamp shade changes colour
  const shade = twin ? '#2e9e8f' : '#e08a1e';
  const glow = ctx.createRadialGradient(472, 244, 8, 472, 244, 120);
  glow.addColorStop(0, 'rgba(255,214,140,.5)');
  glow.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = glow; ctx.fillRect(350, 120, 210, 250);
  line(ctx, 472, 262, 472, 392, '#2c1a33', 7);
  ellipse(ctx, 472, 396, 30, 8, '#2c1a33');
  poly(ctx, [[444, 262], [500, 262], [488, 214], [456, 214]], shade);
  poly(ctx, [[444, 262], [472, 262], [472, 214], [456, 214]], 'rgba(0,0,0,.18)');
  ellipse(ctx, 472, 262, 28, 6, '#ffe9bb');
  circle(ctx, 472, 206, 6, '#ffd98a');

  // DIFFERENCE 6: the cat gains a patch (twin only)
  ellipse(ctx, 356, 368, 62, 20, '#93365a');
  ellipse(ctx, 356, 362, 56, 17, '#b04a72');
  ellipse(ctx, 356, 336, 44, 27, '#e8e2d4');            // body
  if (twin) ellipse(ctx, 338, 328, 17, 13, '#4a3a52', -0.4); // patch
  circle(ctx, 398, 322, 21, '#e8e2d4');                  // head
  poly(ctx, [[384, 306], [388, 290], [398, 302]], '#e8e2d4');
  poly(ctx, [[402, 302], [414, 290], [416, 308]], '#e8e2d4');
  poly(ctx, [[387, 302], [389, 294], [395, 300]], '#ff9ecb');
  poly(ctx, [[406, 300], [412, 294], [413, 303]], '#ff9ecb');
  ctx.beginPath(); ctx.arc(392, 322, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.strokeStyle = '#4a3a52'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath(); ctx.arc(408, 322, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  circle(ctx, 400, 330, 3, '#e08aa0');
  ctx.beginPath(); ctx.moveTo(316, 348);
  ctx.quadraticCurveTo(282, 340, 288, 308);
  ctx.strokeStyle = '#e8e2d4'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.stroke();
  line(ctx, 290, 318, 298, 322, '#b9ac96', 5);

  // rug with two medallions
  poly(ctx, [[96, 404], [464, 404], [512, 486], [48, 486]], '#7a2e4d');
  poly(ctx, [[116, 414], [444, 414], [484, 478], [76, 478]], '#93365a');
  // DIFFERENCE 7: left medallion changes colour
  const medallion = (cx, colour) => {
    poly(ctx, [[cx, 416], [cx + 30, 438], [cx, 460], [cx - 30, 438]], colour);
    poly(ctx, [[cx, 426], [cx + 17, 438], [cx, 450], [cx - 17, 438]], '#ffe9bb');
    circle(ctx, cx, 438, 6, colour);
  };
  medallion(196, twin ? '#2e9e8f' : '#d99a3d');
  medallion(364, '#d99a3d');
  sparkle(ctx, 280, 438, 12, '#ffd98a');
}

/* ---------------- Level 2: Harbor at Dawn ---------------- */

function gull(ctx, x, y, s) {
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = '#33506b'; ctx.lineWidth = 3 * s; ctx.lineCap = 'round'; ctx.stroke();
}

function harbor(ctx, twin) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 330, [[0, '#7ec8e8'], [0.55, '#cdeef5'], [1, '#ffe3ba']]);
  ctx.fillRect(0, 0, 560, 330);
  circle(ctx, 92, 76, 34, '#ffd98a');
  circle(ctx, 92, 76, 44, 'rgba(255,217,138,.35)');
  // clouds
  for (const [cx, cy, s] of [[210, 66, 1], [368, 48, 0.8], [96, 168, 0.7]]) {
    ellipse(ctx, cx, cy, 44 * s, 17 * s, 'rgba(255,255,255,.92)');
    ellipse(ctx, cx - 26 * s, cy + 5 * s, 30 * s, 13 * s, 'rgba(255,255,255,.92)');
    ellipse(ctx, cx + 28 * s, cy + 5 * s, 32 * s, 14 * s, 'rgba(255,255,255,.92)');
  }
  // distant headland
  poly(ctx, [[0, 330], [0, 268], [90, 238], [190, 282], [250, 330]], '#5d8a72');
  poly(ctx, [[560, 330], [560, 252], [486, 226], [420, 286], [392, 330]], '#4a7a62');

  // lighthouse on its rock
  poly(ctx, [[428, 330], [452, 282], [512, 282], [536, 330]], '#6b6f7a');
  // DIFFERENCE 1: the beam switches on (twin only)
  if (twin) {
    poly(ctx, [[470, 96], [300, 52], [300, 128]], 'rgba(255,238,170,.55)');
    poly(ctx, [[470, 96], [330, 70], [330, 116]], 'rgba(255,246,200,.6)');
  }
  for (let i = 0; i < 4; i++) {
    const y = 282 - i * 40;
    const wTop = 21 - i * 2.2, wBot = 23.2 - i * 2.2;
    poly(ctx, [[482 - wBot, y], [482 + wBot, y], [482 + wTop, y - 40], [482 - wTop, y - 40]],
      i % 2 ? '#f4ead8' : '#d94f4f');
  }
  rr(ctx, 456, 108, 52, 16, 4); ctx.fillStyle = '#33506b'; ctx.fill();
  rr(ctx, 462, 80, 40, 30, 5); ctx.fillStyle = '#ffeeb8'; ctx.fill();
  ctx.strokeStyle = '#33506b'; ctx.lineWidth = 4; ctx.stroke();
  circle(ctx, 482, 95, 9, twin ? '#fff6c8' : '#e8d194');
  poly(ctx, [[458, 80], [482, 58], [506, 80]], '#33506b');
  rr(ctx, 474, 238, 16, 26, 7); ctx.fillStyle = '#33506b'; ctx.fill();

  // DIFFERENCE 2: an extra seagull (twin only)
  gull(ctx, 238, 108, 1);
  gull(ctx, 316, 84, 0.8);
  gull(ctx, 196, 160, 0.7);
  if (twin) gull(ctx, 150, 120, 1.05);

  // sea
  ctx.fillStyle = grad(ctx, 0, 330, 0, 500, [[0, '#3d9ec9'], [1, '#1d5f86']]);
  ctx.fillRect(0, 330, 560, 170);
  const rnd = seeded(7);
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = 12 + rnd() * 530, y = 342 + rnd() * 146, w = 14 + rnd() * 26;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 4, x + w, y); ctx.stroke();
  }
  // sun glitter path
  for (let i = 0; i < 16; i++) {
    const y = 340 + i * 10;
    line(ctx, 92 - 26 + rnd() * 20, y, 92 + 10 + rnd() * 26, y, 'rgba(255,217,138,.65)', 3);
  }

  // big fishing boat
  line(ctx, 262, 150, 262, 322, '#6b3d22', 6);
  // DIFFERENCE 3: the big sail gains a stripe (twin only)
  poly(ctx, [[268, 158], [268, 300], [348, 300]], '#fff6e0');
  if (twin) poly(ctx, [[268, 226], [306, 226], [326, 262], [268, 262]], '#d94f4f');
  poly(ctx, [[256, 176], [256, 300], [196, 300]], '#ffe9bb');
  poly(ctx, [[262, 150], [292, 160], [262, 172]], '#2e9e8f');
  poly(ctx, [[176, 322], [356, 322], [330, 362], [202, 362]], '#8a4b2d');
  poly(ctx, [[176, 322], [356, 322], [348, 338], [186, 338]], '#b5542d');
  for (let i = 0; i < 4; i++) circle(ctx, 226 + i * 30, 350, 7, '#ffe9bb');
  ellipse(ctx, 266, 368, 96, 9, 'rgba(255,255,255,.35)');

  // small boat with flag
  line(ctx, 96, 292, 96, 372, '#6b3d22', 5);
  poly(ctx, [[101, 300], [101, 360], [140, 360]], '#dff3ff');
  // DIFFERENCE 4: the little flag changes colour
  poly(ctx, [[96, 292], [96, 314], [66, 303]], twin ? '#2e9e8f' : '#d94f4f');
  poly(ctx, [[52, 372], [148, 372], [132, 398], [68, 398]], '#2e6f7e');
  ellipse(ctx, 100, 404, 54, 7, 'rgba(255,255,255,.35)');

  // DIFFERENCE 5: the buoy changes colour
  ellipse(ctx, 420, 386, 30, 7, 'rgba(255,255,255,.4)');
  poly(ctx, [[402, 384], [438, 384], [428, 338], [412, 338]], twin ? '#ffd23d' : '#e05a3a');
  poly(ctx, [[407, 362], [433, 362], [430, 348], [410, 348]], '#fff6e0');
  circle(ctx, 420, 330, 7, '#33506b');

  // DIFFERENCE 6: a fish leaps (twin only)
  if (twin) {
    ctx.save();
    ctx.translate(330, 420); ctx.rotate(-0.5);
    ellipse(ctx, 0, 0, 30, 13, '#f2a65a');
    poly(ctx, [[26, 0], [46, -14], [46, 14]], '#d97e36');
    circle(ctx, -16, -3, 3.6, '#26343f');
    ctx.beginPath(); ctx.arc(2, 0, 12, -1.1, 1.1);
    ctx.strokeStyle = '#d97e36'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    for (const [dx, dy] of [[-26, 16], [0, 22], [26, 16], [-12, 28], [14, 28]]) {
      circle(ctx, 330 + dx, 420 + dy, 3, 'rgba(255,255,255,.9)');
    }
  }

  // dock and crate
  ctx.fillStyle = '#7a4a2c'; ctx.fillRect(0, 452, 212, 14);
  for (let x = 8; x < 212; x += 34) ctx.fillRect(x, 466, 10, 34);
  for (let x = 0; x < 212; x += 42) line(ctx, x, 452, x, 466, 'rgba(0,0,0,.3)', 2);
  rr(ctx, 84, 406, 72, 48, 4); ctx.fillStyle = '#a06a38'; ctx.fill();
  ctx.strokeStyle = '#6b3d22'; ctx.lineWidth = 4; ctx.stroke();
  line(ctx, 84, 430, 156, 430, '#6b3d22', 4);
  // DIFFERENCE 7: the crate gains a star (twin only)
  if (twin) sparkle(ctx, 120, 430, 17, '#ffeeb8');
  else { circle(ctx, 104, 418, 4, '#6b3d22'); circle(ctx, 136, 418, 4, '#6b3d22'); }
  // barrels
  for (const bx of [186, 226]) {
    rr(ctx, bx, 414, 34, 40, 8); ctx.fillStyle = '#8a5a33'; ctx.fill();
    line(ctx, bx, 426, bx + 34, 426, '#5d3a1e', 4);
    line(ctx, bx, 442, bx + 34, 442, '#5d3a1e', 4);
  }
}

/* ---------------- Level 3: Alpine Tea Garden ---------------- */

function pine(ctx, x, baseY, s) {
  ctx.fillStyle = '#6b3d22'; ctx.fillRect(x - 4 * s, baseY - 22 * s, 8 * s, 22 * s);
  for (let i = 0; i < 3; i++) {
    const w = (52 - i * 12) * s, y = baseY - 18 * s - i * 30 * s;
    poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x, y - 42 * s]], i % 2 ? '#2e7d4f' : '#256b43');
  }
}

function garden(ctx, twin) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 300, [[0, '#a8dcf2'], [1, '#eaf7e8']]);
  ctx.fillRect(0, 0, 560, 300);
  circle(ctx, 496, 62, 28, '#ffd98a');
  ellipse(ctx, 330, 58, 52, 16, 'rgba(255,255,255,.9)');
  ellipse(ctx, 366, 48, 36, 14, 'rgba(255,255,255,.9)');

  // mountains
  poly(ctx, [[-20, 300], [140, 60], [300, 300]], '#7a93b5');
  poly(ctx, [[180, 300], [360, 96], [540, 300]], '#6884a8');
  poly(ctx, [[360, 300], [500, 140], [580, 300]], '#7a93b5');
  // DIFFERENCE 1: the snow cap grows (twin)
  if (twin) {
    poly(ctx, [[140, 60], [104, 116], [126, 104], [142, 124], [158, 102], [178, 118]], '#ffffff');
  } else {
    poly(ctx, [[140, 60], [120, 92], [134, 84], [144, 98], [156, 84], [164, 94]], '#ffffff');
  }
  poly(ctx, [[360, 96], [336, 130], [352, 120], [364, 136], [378, 120], [388, 132]], '#ffffff');

  // meadow
  ctx.fillStyle = grad(ctx, 0, 286, 0, 500, [[0, '#8fd07a'], [1, '#4e9e57']]);
  ctx.fillRect(0, 286, 560, 214);
  ellipse(ctx, 120, 300, 190, 34, '#a5dd8e');
  ellipse(ctx, 470, 306, 170, 30, '#a5dd8e');

  // pines; DIFFERENCE 2: an extra pine appears (twin only)
  pine(ctx, 52, 330, 1.15);
  pine(ctx, 512, 338, 1.25);
  pine(ctx, 96, 312, 0.8);
  if (twin) pine(ctx, 452, 300, 0.95);

  // stream and bridge
  ctx.beginPath();
  ctx.moveTo(0, 404);
  ctx.bezierCurveTo(150, 380, 300, 428, 560, 398);
  ctx.lineTo(560, 438);
  ctx.bezierCurveTo(300, 466, 150, 420, 0, 444);
  ctx.closePath();
  ctx.fillStyle = '#5db8d9'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (const [x, y, w] of [[60, 416, 40], [330, 424, 52], [452, 414, 44], [220, 438, 36]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y); ctx.stroke();
  }
  // bridge planks; DIFFERENCE 6: one plank changes colour
  for (let i = 0; i < 7; i++) {
    const x = 118 + i * 21;
    const y = 386 - Math.sin((i / 6) * Math.PI) * 16;
    const colour = twin && i === 3 ? '#d94f4f' : '#a06a38';
    rr(ctx, x, y, 19, 12, 3); ctx.fillStyle = colour; ctx.fill();
  }
  ctx.beginPath(); ctx.moveTo(112, 372);
  ctx.quadraticCurveTo(180, 340, 252, 372);
  ctx.strokeStyle = '#6b3d22'; ctx.lineWidth = 5; ctx.stroke();
  for (const px of [124, 180, 236]) line(ctx, px, 360 - (px === 180 ? 12 : 0), px, 386, '#6b3d22', 4);

  // tea table with parasol
  line(ctx, 292, 250, 292, 392, '#6b3d22', 6);
  // DIFFERENCE 4: the parasol gains a stripe (twin only)
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI;
    const a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(292, 252);
    ctx.lineTo(292 + Math.cos(a0) * 104, 252 + Math.sin(a0) * 58);
    ctx.lineTo(292 + Math.cos(a1) * 104, 252 + Math.sin(a1) * 58);
    ctx.closePath();
    ctx.fillStyle = twin && i === 2 ? '#d94f4f' : (i % 2 ? '#fff3d6' : '#f2a65a');
    ctx.fill();
  }
  circle(ctx, 292, 192, 6, '#d94f4f');
  ellipse(ctx, 292, 366, 66, 14, '#fff6e0');
  ctx.fillStyle = '#e8dcc2'; ctx.fillRect(284, 366, 16, 34);
  ellipse(ctx, 292, 402, 30, 7, '#c9b896');
  // teapot, cups, cake stand
  ellipse(ctx, 268, 350, 20, 14, '#2e6f7e');
  poly(ctx, [[250, 346], [236, 338], [248, 356]], '#2e6f7e');
  circle(ctx, 268, 335, 4.5, '#ffd98a');
  for (const cx of [306, 330]) {
    poly(ctx, [[cx - 10, 350], [cx + 10, 350], [cx + 7, 362], [cx - 7, 362]], '#ffffff');
    ellipse(ctx, cx, 350, 10, 3.4, '#c97e4a');
  }
  line(ctx, 222, 362, 222, 340, '#8a8f9a', 4);
  ellipse(ctx, 222, 340, 24, 6, '#e8ecf2');
  poly(ctx, [[206, 338], [238, 338], [232, 322], [212, 322]], '#ff9ecb');
  circle(ctx, 222, 318, 6, '#d94f4f');
  // chairs
  for (const cx of [196, 388]) {
    rr(ctx, cx - 22, 352, 44, 10, 4); ctx.fillStyle = '#8a5a33'; ctx.fill();
    ctx.fillRect(cx - 18, 362, 7, 34); ctx.fillRect(cx + 11, 362, 7, 34);
    rr(ctx, cx - 22, 312, 9, 44, 4); ctx.fillStyle = '#8a5a33'; ctx.fill();
  }

  // lantern pole; DIFFERENCE 3: lantern colour changes
  line(ctx, 84, 196, 84, 356, '#4a3a52', 6);
  circle(ctx, 84, 192, 7, '#d99a3d');
  ellipse(ctx, 84, 226, 20, 24, twin ? '#2e9e8f' : '#e05a3a');
  ctx.beginPath(); ctx.ellipse(84, 226, 11, 24, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 2.4; ctx.stroke();
  line(ctx, 64, 226, 104, 226, 'rgba(0,0,0,.22)', 2.4);
  ctx.fillStyle = '#4a3a52'; ctx.fillRect(74, 198, 20, 7); ctx.fillRect(74, 247, 20, 7);
  line(ctx, 84, 254, 84, 272, '#d99a3d', 3);
  circle(ctx, 84, 276, 4, '#d99a3d');

  // DIFFERENCE 5: a butterfly arrives (twin only)
  if (twin) {
    ellipse(ctx, 406, 320, 17, 11, '#b388ff', -0.6);
    ellipse(ctx, 434, 320, 17, 11, '#b388ff', 0.6);
    ellipse(ctx, 408, 340, 13, 9, '#ff9ecb', 0.5);
    ellipse(ctx, 432, 340, 13, 9, '#ff9ecb', -0.5);
    ellipse(ctx, 420, 330, 5, 16, '#4a3a52');
    line(ctx, 420, 316, 408, 302, '#4a3a52', 2.4);
    line(ctx, 420, 316, 432, 302, '#4a3a52', 2.4);
    circle(ctx, 407, 301, 3.4, '#4a3a52'); circle(ctx, 433, 301, 3.4, '#4a3a52');
  }

  // flower beds; DIFFERENCE 7: right bed changes colour
  const bed = (cx, cy, colour, seed) => {
    ellipse(ctx, cx, cy, 84, 26, '#3d8a4a');
    const r = seeded(seed);
    for (let i = 0; i < 26; i++) {
      const x = cx - 72 + r() * 144, y = cy - 16 + r() * 30;
      circle(ctx, x, y, 5.5, colour);
      circle(ctx, x, y, 2.2, '#fff3d6');
    }
  };
  bed(120, 464, '#ff9ecb', 19);
  bed(360, 448, twin ? '#b388ff' : '#ffd23d', 23);
  bed(500, 470, '#ffffff', 29);
  // stepping stones
  for (const [x, y] of [[268, 452], [300, 468], [336, 480]]) {
    ellipse(ctx, x, y, 22, 9, '#c9cfd8');
    ellipse(ctx, x - 4, y - 2, 14, 5, '#e2e7ee');
  }
}

export const PAINTERS = { atelier, harbor, garden };
