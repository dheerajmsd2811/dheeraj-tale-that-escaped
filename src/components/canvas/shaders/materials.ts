import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

/** Deep burgundy embossed leather cover with ornate gold celestial sigil */
export function createBookCoverTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 680);

  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, '#62192f');
  grad.addColorStop(0.5, '#4b1123');
  grad.addColorStop(1, '#310a17');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  // Subtle leather pebble grain
  for (let i = 0; i < 3600; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 680;
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(255,210,165,0.025)' : 'rgba(10,2,8,0.06)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Ornate gold double borders
  ctx.strokeStyle = '#e8b95c';
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, 456, 624);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(244,195,104,0.75)';
  ctx.strokeRect(44, 44, 424, 592);

  // Corner botanical stars
  const corners = [
    [60, 60],
    [452, 60],
    [60, 620],
    [452, 620],
  ];
  ctx.strokeStyle = '#f4c368';
  ctx.lineWidth = 2;
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy);
    ctx.lineTo(cx + 24, cy);
    ctx.moveTo(cx, cy - 24);
    ctx.lineTo(cx, cy + 24);
    ctx.stroke();
  });

  // Central celestial astrolabe & nib emblem
  const cx = 256;
  const cy = 340;
  ctx.strokeStyle = '#f4c368';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 128, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, 98, 0, Math.PI * 2);
  ctx.stroke();

  // Rays
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44);
    ctx.lineTo(cx + Math.cos(a) * (i % 3 === 0 ? 156 : 122), cy + Math.sin(a) * (i % 3 === 0 ? 156 : 122));
    ctx.stroke();
  }

  // Outer rotated square
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.lineWidth = 2;
  ctx.strokeRect(-72, -72, 144, 144);
  ctx.restore();

  // Center luminous fountain-pen nib mark
  ctx.fillStyle = '#f7cf78';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 42);
  ctx.lineTo(cx + 24, cy + 6);
  ctx.lineTo(cx, cy + 44);
  ctx.lineTo(cx - 24, cy + 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3b0c1b';
  ctx.beginPath();
  ctx.arc(cx, cy + 4, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - 1.5, cy - 40, 3, 40);

  return finalizeTexture(c);
}

/** Parchment page texture: sepia text lines, broken-bridge sketch, or painted kingdom portal art */
export function createPageTexture(
  variant: 'script' | 'bridge-sketch' | 'portal-art'
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 640);

  // Warm handmade cream parchment base
  const bg = ctx.createRadialGradient(256, 320, 40, 256, 320, 420);
  bg.addColorStop(0, '#fcf4e4');
  bg.addColorStop(0.75, '#efe0c2');
  bg.addColorStop(1, '#d7be93');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 640);

  // Paper fibers
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(130,96,58,0.05)' : 'rgba(255,255,255,0.08)';
    ctx.fillRect(Math.random() * 512, Math.random() * 640, 6, 1);
  }

  if (variant === 'script') {
    ctx.strokeStyle = 'rgba(110,76,48,0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 440, 568);

    // Decorative drop cap block
    ctx.fillStyle = 'rgba(86,20,40,0.68)';
    ctx.fillRect(58, 66, 68, 68);
    ctx.strokeStyle = '#f4c368';
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 72, 56, 56);

    // Graceful sepia script lines
    ctx.fillStyle = 'rgba(65,42,32,0.45)';
    for (let y = 78; y < 560; y += 22) {
      const startX = y < 145 ? 142 : 58;
      const maxW = 450 - startX;
      const segments = 3 + Math.floor(Math.random() * 3);
      let cursor = startX;
      for (let s = 0; s < segments; s++) {
        const w = 36 + Math.random() * 90;
        if (cursor + w > startX + maxW) break;
        ctx.fillRect(cursor, y, w, 4);
        cursor += w + 10 + Math.random() * 8;
      }
    }
    // Delicate compass doodle in bottom margin
    ctx.strokeStyle = 'rgba(46,196,182,0.45)';
    ctx.beginPath();
    ctx.arc(256, 515, 26, 0, Math.PI * 2);
    ctx.stroke();
  // Bold architectural hand-inked drawing of the broken bridge (Ch 02 lead-in!)
  } else if (variant === 'bridge-sketch') {
    ctx.strokeStyle = '#3a2216';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, 456, 584);

    // Soft pastel sky wash
    ctx.fillStyle = 'rgba(181,160,232,0.34)';
    ctx.beginPath();
    ctx.arc(256, 195, 165, 0, Math.PI * 2);
    ctx.fill();

    // Strong cliff blocks
    ctx.fillStyle = '#e89578';
    ctx.fillRect(42, 396, 148, 178);
    ctx.fillStyle = '#9b83cc';
    ctx.fillRect(322, 360, 148, 214);

    // Left cliff & broken bridge stub
    ctx.strokeStyle = '#2d1911';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(42, 396);
    ctx.lineTo(192, 396);
    ctx.lineTo(185, 428);
    ctx.lineTo(42, 428);
    ctx.stroke();

    // Missing floating planks dashed outline
    ctx.setLineDash([12, 10]);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#b93f2d';
    ctx.strokeRect(204, 386, 48, 28);
    ctx.strokeRect(264, 376, 48, 28);
    ctx.setLineDash([]);

    // Half-built castle outline
    ctx.strokeStyle = '#2d1911';
    ctx.lineWidth = 6;
    ctx.fillStyle = '#ffd27a';
    ctx.fillRect(340, 232, 92, 128);
    ctx.strokeRect(340, 232, 92, 128);
    ctx.fillStyle = '#6f4ea3';
    ctx.beginPath();
    ctx.moveTo(328, 232);
    ctx.lineTo(386, 162);
    ctx.lineTo(444, 232);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Upward wavy river
    ctx.strokeStyle = '#3f68b8';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(256, 560);
    ctx.bezierCurveTo(212, 410, 304, 260, 238, 88);
    ctx.stroke();
  } else {
    // Lush painted Unfinished Kingdom portal illustration bursting inside the book
    const sky = ctx.createLinearGradient(0, 0, 0, 640);
    sky.addColorStop(0, '#a389e0');
    sky.addColorStop(0.45, '#ffab88');
    sky.addColorStop(0.75, '#ffe38c');
    sky.addColorStop(1, '#ff7b6b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 512, 640);

    // Sun disc
    ctx.fillStyle = '#fff5cf';
    ctx.beginPath();
    ctx.arc(256, 225, 78, 0, Math.PI * 2);
    ctx.fill();

    // Rolling coral & lavender hills
    ctx.fillStyle = '#c79cf0';
    ctx.beginPath();
    ctx.moveTo(0, 430);
    ctx.quadraticCurveTo(140, 310, 290, 400);
    ctx.quadraticCurveTo(420, 320, 512, 390);
    ctx.lineTo(512, 640);
    ctx.lineTo(0, 640);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ff856d';
    ctx.beginPath();
    ctx.moveTo(0, 480);
    ctx.quadraticCurveTo(120, 415, 256, 480);
    ctx.quadraticCurveTo(380, 405, 512, 470);
    ctx.lineTo(512, 640);
    ctx.lineTo(0, 640);
    ctx.closePath();
    ctx.fill();

    // Distant silhouette castle
    ctx.fillStyle = '#5f3c87';
    ctx.fillRect(204, 248, 38, 130);
    ctx.fillRect(242, 275, 48, 103);
    ctx.beginPath();
    ctx.moveTo(196, 248);
    ctx.lineTo(223, 198);
    ctx.lineTo(250, 248);
    ctx.closePath();
    ctx.fill();

    // Gilded archway frame inside the page
    ctx.strokeStyle = '#ffe59c';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 476, 604);
  }

  return finalizeTexture(c);
}

/** Velvety charcoal-indigo living ink texture with marbled turquoise and coral flecks */
export function createInkBodyTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#1b1829';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle handmade paper grain
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(255,245,230,0.025)' : 'rgba(6,4,14,0.07)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  // Delicate marbled turquoise & coral swirls restricted to lower body UVs so INK's head/face stays clean velvet
  const drawSwirl = (color: string, count: number) => {
    for (let i = 0; i < count; i++) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2 + Math.random() * 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const x = Math.random() * 512;
      const y = 340 + Math.random() * 145;
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        x + 22,
        y - 18,
        x - 18,
        y + 24,
        x + (Math.random() - 0.5) * 65,
        y + 30
      );
      ctx.stroke();
    }
  };
  drawSwirl('rgba(46,196,182,0.34)', 10);
  drawSwirl('rgba(255,123,107,0.28)', 8);

  return finalizeTexture(c);
}

/** The Keeper's layered illustrated paper coat with botanical & architectural inkwork */
export function createKeeperCoatTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#eee2c9');
  grad.addColorStop(0.62, '#dfd0b4');
  grad.addColorStop(0.63, '#4c2648');
  grad.addColorStop(1, '#2b394e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Botanical gold/sepia arch motifs repeating around skirt
  ctx.strokeStyle = 'rgba(218,176,94,0.68)';
  ctx.lineWidth = 2.5;
  for (let x = 32; x < 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.lineTo(x, 360);
    ctx.arc(x + 32, 360, 32, Math.PI, 0, false);
    ctx.lineTo(x + 64, 512);
    ctx.stroke();

    // Botanical leaves on cream upper panel
    ctx.strokeStyle = 'rgba(130,96,52,0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 32, 310);
    ctx.quadraticCurveTo(x + 12, 220, x + 32, 120);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(218,176,94,0.68)';
    ctx.lineWidth = 2.5;
  }

  // Gold horizontal deckled trim band
  ctx.fillStyle = '#e5b858';
  ctx.fillRect(0, 318, 512, 6);
  ctx.fillRect(0, 496, 512, 8);

  return finalizeTexture(c, 2, 1);
}

/** Rich carved walnut reading table surface */
export function createWoodTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#4a291d';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 3) {
    const shade = Math.sin(y * 0.09) * 14 + (Math.random() - 0.5) * 10;
    const r = Math.min(255, Math.max(0, 74 + shade));
    const g = Math.min(255, Math.max(0, 41 + shade * 0.55));
    const b = Math.min(255, Math.max(0, 29 + shade * 0.4));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y, 512, 3);
  }
  return finalizeTexture(c, 2, 1);
}

/** Mismatched luminous sky textures for impossible library windows */
export function createSkyWindowTexture(
  variant: 'turquoise' | 'violet'
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  if (variant === 'turquoise') {
    g.addColorStop(0, '#103b59');
    g.addColorStop(0.5, '#2ec4b6');
    g.addColorStop(1, '#fbe7b5');
  } else {
    g.addColorStop(0, '#2a1247');
    g.addColorStop(0.55, '#7e4ea8');
    g.addColorStop(1, '#ff9f7c');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);

  // Distant stars/clouds
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(255,248,225,${0.25 + Math.random() * 0.6})`;
    const r = 1 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 300, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gothic mullion tracery bars
  ctx.strokeStyle = 'rgba(26,12,34,0.85)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(256, 256);
  ctx.moveTo(0, 384);
  ctx.lineTo(256, 384);
  ctx.stroke();

  return finalizeTexture(c);
}

/** Giant floating clock missing numerals (Unfinished Kingdom landmark!) */
export function createUnfinishedClockTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);

  ctx.fillStyle = '#fdf1da';
  ctx.beginPath();
  ctx.arc(256, 256, 232, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ff9f4a';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(256, 256, 224, 0, Math.PI * 2);
  ctx.stroke();

  // Only some numerals present — unfinished feel!
  const numerals: [number, string][] = [
    [0, 'XII'],
    [1, 'I'],
    [3, 'III'],
    [5, 'V'],
    [6, 'VI'],
    [9, 'IX'],
    [10, 'X'],
  ];
  ctx.fillStyle = '#3f224d';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  numerals.forEach(([idx, label]) => {
    const angle = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(label, 256 + Math.cos(angle) * 168, 256 + Math.sin(angle) * 168);
  });

  // Dashed empty spots for missing numbers
  ctx.strokeStyle = 'rgba(255,123,107,0.55)';
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 6]);
  [2, 4, 7, 8, 11].forEach((idx) => {
    const angle = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(256 + Math.cos(angle) * 168, 256 + Math.sin(angle) * 168, 20, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  return finalizeTexture(c);
}
