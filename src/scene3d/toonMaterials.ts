import * as THREE from 'three';

let cachedGradientMap: THREE.DataTexture | null = null;

/**
 * 5-step studio warm cel-shading gradient map (NearestFilter) untuk MeshToonMaterial V6.
 * Memberikan gradasi pipi, dada, dan properti lebih halus & kaya dimensi tanpa banding kasar.
 */
export const getToonGradientMap = (): THREE.DataTexture => {
  if (cachedGradientMap) return cachedGradientMap;
  const data = new Uint8Array([114, 154, 194, 232, 255]);
  const tex = new THREE.DataTexture(data, 5, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedGradientMap = tex;
  return tex;
};

let cachedSoftBlush: THREE.CanvasTexture | null = null;
/**
 * Tekstur rona pipi radial lembut (alpha falloff 100% mulus, bebas potongan lingkaran keras).
 */
export const getSoftBlushTexture = (): THREE.CanvasTexture => {
  if (cachedSoftBlush) return cachedSoftBlush;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
  grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.34)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  cachedSoftBlush = tex;
  return tex;
};

let cachedHairSheen: THREE.CanvasTexture | null = null;
/**
 * Tekstur kilau lembut puncak rambut bergaya anime/Pixar cel-shaded.
 */
export const getHairSheenTexture = (): THREE.CanvasTexture => {
  if (cachedHairSheen) return cachedHairSheen;
  const w = 256;
  const h = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w * 0.46);
  grad.addColorStop(0, 'rgba(255, 250, 240, 0.42)');
  grad.addColorStop(0.55, 'rgba(255, 248, 235, 0.16)');
  grad.addColorStop(1, 'rgba(255, 248, 235, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  cachedHairSheen = tex;
  return tex;
};

let cachedGingham: THREE.CanvasTexture | null = null;
export const getGinghamTexture = (): THREE.CanvasTexture => {
  if (cachedGingham) return cachedGingham;
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cell = size / 8;

  ctx.fillStyle = '#C8BCA8';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const rx = x * cell;
      const ry = y * cell;
      if ((x + y) % 2 === 0) {
        ctx.fillStyle = '#9D4F44';
        ctx.fillRect(rx, ry, cell, cell);
      } else if (x % 2 === 0 || y % 2 === 0) {
        ctx.fillStyle = '#B87A6D';
        ctx.fillRect(rx, ry, cell, cell);
      }
    }
  }

  // Subtle fabric weave lines
  ctx.strokeStyle = 'rgba(20, 0, 23, 0.06)';
  ctx.lineWidth = 2;
  for (let i = 0; i < size; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1.0);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedGingham = tex;
  return tex;
};

let cachedWood: THREE.CanvasTexture | null = null;
export const getWoodTexture = (): THREE.CanvasTexture => {
  if (cachedWood) return cachedWood;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#6E4F38';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 64; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(42, 24, 14, 0.18)' : 'rgba(145, 108, 76, 0.12)';
    ctx.fillRect(0, i * 8, 512, 4 + (i % 3));
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedWood = tex;
  return tex;
};

/**
 * Kalender dinding Indonesia (MARET 2023 / MARET 2026) dengan animasi lingkaran spidol merah.
 */
export const createCalendarTexture = (
  monthLabel: string,
  circledDays: number[],
  activeCircleProgress: number,
  activeDay?: number,
): THREE.CanvasTexture => {
  const w = 512;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Aged cream paper
  ctx.fillStyle = '#D4C2A6';
  ctx.fillRect(0, 0, w, h);

  // Dark forest green header banner (desain.md #1D2F00)
  ctx.fillStyle = '#1D2F00';
  ctx.fillRect(0, 0, w, 130);

  // Minimalist geometric dome/mountain accent inside header
  ctx.fillStyle = '#334D14';
  ctx.beginPath();
  ctx.moveTo(0, 130);
  ctx.lineTo(135, 55);
  ctx.lineTo(270, 130);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(335, 130, 52, Math.PI, 0);
  ctx.fill();

  // Month title
  ctx.fillStyle = '#1D140E';
  ctx.font = '900 44px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(monthLabel, w / 2, 198);

  // Day headers
  const days = ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB', 'MIN'];
  ctx.font = '800 22px Montserrat, Arial, sans-serif';
  days.forEach((d, idx) => {
    ctx.fillStyle = idx === 6 ? '#8F241A' : '#291C0F';
    ctx.fillText(d, 56 + idx * 66, 248);
  });

  // Dates grid (1..31)
  ctx.font = '800 32px Montserrat, Arial, sans-serif';
  const startOffset = monthLabel.includes('2026') ? 6 : 2;
  for (let day = 1; day <= 31; day++) {
    const slot = startOffset + day - 1;
    const col = slot % 7;
    const row = Math.floor(slot / 7);
    const cx = 56 + col * 66;
    const cy = 310 + row * 72;

    ctx.fillStyle = col === 6 ? '#8F241A' : '#24180E';
    ctx.fillText(String(day), cx, cy);

    const isCompleted = circledDays.includes(day);
    const isDrawing = activeDay === day && activeCircleProgress > 0;

    if (isCompleted || isDrawing) {
      const progress = isCompleted ? 1 : Math.min(1, Math.max(0, activeCircleProgress));
      ctx.save();
      ctx.strokeStyle = '#C30819';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy - 11,
        28,
        24,
        -0.12,
        -Math.PI * 0.5,
        -Math.PI * 0.5 + Math.PI * 2.08 * progress,
      );
      ctx.stroke();
      ctx.restore();
    }
  }

  // Subtle paper vignette
  const grad = ctx.createRadialGradient(w / 2, h / 2, 120, w / 2, h / 2, 420);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(30,18,10,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Catatan hasil lab / resep dokter pada kertas krem dengan cap merah "DIABETES — TANPA GULA".
 */
export const createDoctorNoteTexture = (highlightProgress: number): THREE.CanvasTexture => {
  const w = 512;
  const h = 660;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm cream clinic paper
  ctx.fillStyle = '#EFE6D5';
  ctx.fillRect(0, 0, w, h);

  // Subtle top clinic stripe
  ctx.fillStyle = '#146562';
  ctx.fillRect(0, 0, w, 84);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 28px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('CATATAN MEDIS', 38, 52);

  // Date
  ctx.fillStyle = '#53473C';
  ctx.font = '700 22px Montserrat, Arial, sans-serif';
  ctx.fillText('TANGGAL : 14 MARET 2023', 38, 138);

  // Horizontal divider
  ctx.strokeStyle = '#B8AA95';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(38, 162);
  ctx.lineTo(w - 38, 162);
  ctx.stroke();

  // Body labels
  ctx.fillStyle = '#2B2118';
  ctx.font = '700 24px Montserrat, Arial, sans-serif';
  ctx.fillText('HASIL PEMERIKSAAN:', 38, 214);

  // Diagnosis highlight box
  ctx.fillStyle = '#2B2118';
  ctx.font = '900 38px Montserrat, Arial, sans-serif';
  ctx.fillText('DIABETES TIPE 2', 38, 278);

  // Animated red underline / stamp emphasis
  const uProg = Math.min(1, Math.max(0, highlightProgress));
  if (uProg > 0) {
    ctx.strokeStyle = '#C30819';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(38, 296);
    ctx.lineTo(38 + 375 * uProg, 296);
    ctx.stroke();
  }

  // Prescription details
  ctx.fillStyle = '#4A3E34';
  ctx.font = '700 23px Montserrat, Arial, sans-serif';
  ctx.fillText('ANJURAN DOKTER:', 38, 368);
  ctx.fillText('- Kurangi asupan gula harian', 38, 412);
  ctx.fillText('- Kontrol rutin tiap bulan', 38, 452);

  // Red boxed warning: TANPA GULA
  ctx.save();
  ctx.translate(256, 545);
  ctx.rotate(-0.04);
  ctx.strokeStyle = '#C30819';
  ctx.lineWidth = 6;
  ctx.strokeRect(-185, -42, 370, 84);
  ctx.fillStyle = '#C30819';
  ctx.font = '900 36px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WAJIB TANPA GULA', 0, 12);
  ctx.restore();

  // Fold crease shadow across center
  const crease = ctx.createLinearGradient(0, 315, 0, 345);
  crease.addColorStop(0, 'rgba(30,20,10,0)');
  crease.addColorStop(0.5, 'rgba(30,20,10,0.14)');
  crease.addColorStop(1, 'rgba(30,20,10,0)');
  ctx.fillStyle = crease;
  ctx.fillRect(0, 315, w, 30);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

let cachedContactShadow: THREE.CanvasTexture | null = null;
/**
 * Soft radial ground contact shadow texture (zero rectangular edges).
 */
export const getSoftContactShadowTexture = (): THREE.CanvasTexture => {
  if (cachedContactShadow) return cachedContactShadow;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
  grad.addColorStop(0, 'rgba(22, 16, 12, 0.44)');
  grad.addColorStop(0.55, 'rgba(22, 16, 12, 0.18)');
  grad.addColorStop(1, 'rgba(22, 16, 12, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  cachedContactShadow = tex;
  return tex;
};

export type FabricVariant = 'cotton' | 'lurik' | 'batik' | 'knit';
const fabricTextureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Lightweight procedural fabric texture keyed by base color and weave style.
 */
export const getFabricTexture = (
  baseColor: string,
  variant: FabricVariant,
): THREE.CanvasTexture => {
  const key = `${baseColor}:${variant}`;
  const existing = fabricTextureCache.get(key);
  if (existing) return existing;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  if (variant === 'cotton') {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
    ctx.lineWidth = 1;
    for (let i = 0; i < size; i += 6) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(18, 14, 10, 0.055)';
    for (let i = 3; i < size; i += 6) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
  } else if (variant === 'lurik') {
    for (let x = 0; x < size; x += 16) {
      ctx.fillStyle = 'rgba(20, 12, 6, 0.22)';
      ctx.fillRect(x, 0, 5, size);
      ctx.fillStyle = 'rgba(235, 205, 150, 0.14)';
      ctx.fillRect(x + 7, 0, 2, size);
      ctx.fillStyle = 'rgba(20, 12, 6, 0.11)';
      ctx.fillRect(x + 11, 0, 2, size);
    }
    ctx.fillStyle = 'rgba(255, 245, 230, 0.03)';
    for (let y = 0; y < size; y += 6) {
      ctx.fillRect(0, y, size, 1);
    }
  } else if (variant === 'batik') {
    const step = 32;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const cx = x + step / 2;
        const cy = y + step / 2;
        ctx.strokeStyle = 'rgba(235, 215, 175, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, y + 4);
        ctx.lineTo(x + step - 4, cy);
        ctx.lineTo(cx, y + step - 4);
        ctx.lineTo(x + 4, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(25, 15, 10, 0.14)';
        ctx.beginPath();
        ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (variant === 'knit') {
    for (let y = 0; y < size; y += 8) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(0, y, size, 2);
      ctx.fillStyle = 'rgba(15, 12, 10, 0.06)';
      ctx.fillRect(0, y + 4, size, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  fabricTextureCache.set(key, tex);
  return tex;
};
