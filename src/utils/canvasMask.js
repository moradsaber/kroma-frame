import { useEffect, useState } from 'react';

const clampRadius = (value, w, h) => Math.min(value, w / 2, h / 2);

const asPixels = (value, size) => {
  if (typeof value === 'string' && value.trim().endsWith('%')) {
    const pct = Number.parseFloat(value);
    return (Number.isFinite(pct) ? pct : 0) * size / 100;
  }
  return Number(value) || 0;
};

const drawRoundedRect = (ctx, x, y, w, h, r) => {
  const radius = clampRadius(r, w, h);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fill();
};

const applyCutouts = (ctx, width, height, cutouts = []) => {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  cutouts.forEach((cutout) => {
    const {
      x = 0,
      y = 0,
      width: w = 0,
      height: h = 0,
      radius = 0,
      bleed = 0,
    } = cutout;
    const px = asPixels(x, width);
    const py = asPixels(y, height);
    const pw = asPixels(w, width);
    const ph = asPixels(h, height);
    const pr = asPixels(radius, Math.min(pw, ph));
    const pb = Number(bleed) || 0;
    drawRoundedRect(ctx, px - pb, py - pb, pw + pb * 2, ph + pb * 2, pr + pb);
  });
  ctx.restore();
};

const buildMask = (rect, options) => {
  const { width, height } = rect;
  const dpr = window.devicePixelRatio || 1;
  const canvas = document.createElement('canvas');
  const w = Math.max(1, Math.round(width * dpr));
  const h = Math.max(1, Math.round(height * dpr));
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const {
    radius = 0,
    bleed = 1.5,
    inset = 0,
    cutouts = [],
  } = options || {};

  const insetPx = asPixels(inset, Math.min(width, height));
  const scaledRadius = asPixels(radius, Math.min(width, height));
  const bleedPx = Number(bleed) || 0;

  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.fillStyle = '#fff';

  const x = -bleedPx + insetPx;
  const y = -bleedPx + insetPx;
  const wNorm = width + bleedPx * 2 - insetPx * 2;
  const hNorm = height + bleedPx * 2 - insetPx * 2;

  drawRoundedRect(ctx, x, y, wNorm, hNorm, scaledRadius + bleedPx);
  applyCutouts(ctx, width, height, cutouts);
  ctx.restore();

  return canvas.toDataURL('image/png');
};

export const useCanvasMask = (elementRef, options, deps = []) => {
  const [maskUrl, setMaskUrl] = useState('');

  useEffect(() => {
    if (!options) {
      setMaskUrl('');
      return undefined;
    }

    const element = elementRef.current;
    if (!element) return undefined;

    let frameId;
    const render = () => {
      const rect = element.getBoundingClientRect();
      const url = buildMask(rect, options);
      setMaskUrl(url);
    };

    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(render);
    });

    resizeObserver.observe(element);
    render();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
    };
  }, [elementRef, ...deps, options]);

  return maskUrl;
};
