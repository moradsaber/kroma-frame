export const detectScreenBounds = (imageSrc) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "Anonymous";

        img.onload = () => {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);

                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;
                const width = canvas.width;
                const height = canvas.height;

                // Helper to check transparency (alpha < 20)
                const isTransparent = (index) => data[index + 3] < 20;

                // Start from center
                const centerX = Math.floor(width / 2);
                const centerY = Math.floor(height / 2);
                const centerIdx = centerY * width + centerX;

                if (!isTransparent(centerIdx * 4)) {
                    // If center is not transparent, try to find a transparent pixel nearby
                    // This handles cases where the exact center might be covered by a logo or reflection (unlikely for screen holes)
                    console.warn("Center is not transparent, auto-detection might fail");
                    // Fallback: Scan a vertical line for transparency
                    // For now, let's assume center is safe or return null
                }

                // Flood fill to find all connected transparent pixels
                const visited = new Uint8Array(width * height);
                const queue = [centerIdx];
                visited[centerIdx] = 1;

                let minX = width, minY = height, maxX = 0, maxY = 0;
                let count = 0;

                while (queue.length > 0) {
                    const idx = queue.pop(); // Stack (DFS) is fine and memory efficient enough here
                    const x = idx % width;
                    const y = Math.floor(idx / width);

                    // Update bounds
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                    count++;

                    // Check neighbors
                    const neighbors = [
                        { x: x + 1, y: y },
                        { x: x - 1, y: y },
                        { x: x, y: y + 1 },
                        { x: x, y: y - 1 }
                    ];

                    for (const n of neighbors) {
                        if (n.x >= 0 && n.x < width && n.y >= 0 && n.y < height) {
                            const nIdx = n.y * width + n.x;
                            if (visited[nIdx] === 0) {
                                // If transparent, add to queue
                                if (isTransparent(nIdx * 4)) {
                                    visited[nIdx] = 1;
                                    queue.push(nIdx);
                                }
                            }
                        }
                    }
                }

                if (count === 0) {
                    resolve(null);
                    return;
                }

                // Calculate dimensions
                const screenWidth = maxX - minX + 1;
                const screenHeight = maxY - minY + 1;

                // Calculate percentages
                const result = {
                    width: (screenWidth / width) * 100,
                    height: (screenHeight / height) * 100,
                    left: (minX / width) * 100, // Left offset
                    top: (minY / height) * 100, // Top offset
                    // Estimate radius? 
                    // We can check the difference between the bounding box corner (minX, minY) 
                    // and the first transparent pixel in a diagonal scan.
                    // For now, let's stick to bounds.
                    radius: 20 // Default safe radius, or keep existing
                };

                // Adjust for center-based positioning if needed
                // The current App uses top/left/transform translate(-50%, -50%)?
                // No, the current App uses:
                // width: screen.width, height: screen.height
                // And the screen container is centered: top: 50%, left: 50%, translate(-50%, -50%)
                // This assumes the screen is perfectly centered in the image.

                // If the detected screen is NOT centered, we need to apply an offset.
                // Center of detected screen:
                const detectedCenterX = minX + screenWidth / 2;
                const detectedCenterY = minY + screenHeight / 2;

                // Deviation from image center (in pixels)
                const offsetX = detectedCenterX - (width / 2);
                const offsetY = detectedCenterY - (height / 2);

                // Convert offset to percentage
                result.offsetX = (offsetX / width) * 100;
                result.offsetY = (offsetY / height) * 100;

                resolve(result);

            } catch (e) {
                console.error("Auto-detection failed", e);
                resolve(null);
            }
        };

        img.onerror = (e) => {
            console.error("Image load failed", e);
            reject(e);
        };

        img.src = imageSrc;
    });
};
