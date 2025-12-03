/**
 * Creates a properly scaled mask for device frames using canvas
 * This ensures the image is clipped to the exact screen bounds
 */

export const applyFrameMaskToImage = (imageElement, screenBounds, outputWidth, outputHeight) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = outputWidth;
    canvas.height = outputHeight;
    const ctx = canvas.getContext('2d');

    // Fill with transparent background
    ctx.clearRect(0, 0, outputWidth, outputHeight);

    // Calculate screen dimensions in pixels
    const screenX = parseValue(screenBounds.left, outputWidth);
    const screenY = parseValue(screenBounds.top, outputHeight);
    const screenWidth = parseValue(screenBounds.width, outputWidth);
    const screenHeight = parseValue(screenBounds.height, outputHeight);
    const screenRadius = parseValue(screenBounds.radius, Math.min(screenWidth, screenHeight));

    // Save context state
    ctx.save();

    // Create clipping path for the screen area
    ctx.beginPath();
    drawRoundedRect(ctx, screenX, screenY, screenWidth, screenHeight, screenRadius);
    ctx.closePath();
    ctx.clip();

    // Calculate how to fit the image into the screen area (cover mode)
    const imageAspect = imageElement.width / imageElement.height;
    const screenAspect = screenWidth / screenHeight;

    let drawWidth, drawHeight, drawX, drawY;

    if (imageAspect > screenAspect) {
      // Image is wider - fit to height
      drawHeight = screenHeight;
      drawWidth = drawHeight * imageAspect;
      drawX = screenX - (drawWidth - screenWidth) / 2;
      drawY = screenY;
    } else {
      // Image is taller - fit to width
      drawWidth = screenWidth;
      drawHeight = drawWidth / imageAspect;
      drawX = screenX;
      drawY = screenY - (drawHeight - screenHeight) / 2;
    }

    // Draw the image
    ctx.drawImage(imageElement, drawX, drawY, drawWidth, drawHeight);

    // Restore context
    ctx.restore();

    resolve(canvas.toDataURL());
  });
};

/**
 * Draw a rounded rectangle path
 */
const drawRoundedRect = (ctx, x, y, width, height, radius) => {
  const r = Math.min(radius, width / 2, height / 2);

  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
};

/**
 * Parse a value that could be a percentage string or number
 */
const parseValue = (value, base) => {
  if (typeof value === 'string' && value.trim().endsWith('%')) {
    const pct = parseFloat(value);
    return (isFinite(pct) ? pct : 0) * base / 100;
  }
  if (typeof value === 'string' && value.trim().endsWith('px')) {
    return parseFloat(value) || 0;
  }
  return Number(value) || 0;
};
