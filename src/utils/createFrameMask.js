/**
 * Creates a mask canvas based on the frame image and screen bounds
 * The mask will be white (visible) in the screen area and transparent elsewhere
 */
export const createFrameMask = async (frameImageSrc, screenBounds) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');

      // Calculate screen position in pixels
      const screenX = parseValue(screenBounds.left, img.width);
      const screenY = parseValue(screenBounds.top, img.height);
      const screenWidth = parseValue(screenBounds.width, img.width);
      const screenHeight = parseValue(screenBounds.height, img.height);
      const screenRadius = parseValue(screenBounds.radius, Math.min(screenWidth, screenHeight));

      // Create a white rectangle with rounded corners in the screen area
      ctx.fillStyle = 'white';
      ctx.beginPath();

      // Draw rounded rectangle
      const x = screenX;
      const y = screenY;
      const w = screenWidth;
      const h = screenHeight;
      const r = Math.min(screenRadius, w / 2, h / 2);

      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();

      // If there are cutouts (like Dynamic Island), draw them
      if (screenBounds.cutouts?.length) {
        ctx.globalCompositeOperation = 'destination-out';
        screenBounds.cutouts.forEach((cutout) => {
          const cx = parseValue(cutout.x, img.width);
          const cy = parseValue(cutout.y, img.height);
          const cw = parseValue(cutout.width, img.width);
          const ch = parseValue(cutout.height, img.height);
          const cr = parseValue(cutout.radius, Math.min(cw, ch));

          ctx.beginPath();
          ctx.moveTo(cx + cr, cy);
          ctx.lineTo(cx + cw - cr, cy);
          ctx.quadraticCurveTo(cx + cw, cy, cx + cw, cy + cr);
          ctx.lineTo(cx + cw, cy + ch - cr);
          ctx.quadraticCurveTo(cx + cw, cy + ch, cx + cw - cr, cy + ch);
          ctx.lineTo(cx + cr, cy + ch);
          ctx.quadraticCurveTo(cx, cy + ch, cx, cy + ch - cr);
          ctx.lineTo(cx, cy + cr);
          ctx.quadraticCurveTo(cx, cy, cx + cr, cy);
          ctx.closePath();
          ctx.fill();
        });
      }

      resolve(canvas.toDataURL());
    };

    img.onerror = () => reject(new Error('Failed to load frame image'));
    img.src = frameImageSrc;
  });
};

/**
 * Parse a value that could be a percentage string or number
 */
const parseValue = (value, base) => {
  if (typeof value === 'string' && value.trim().endsWith('%')) {
    const pct = parseFloat(value);
    return (isFinite(pct) ? pct : 0) * base / 100;
  }
  return Number(value) || 0;
};
