import { useEffect, useRef, useState } from 'react';

// Hook pour charger Fabric.js v5 via CDN
const useFabric = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (window.fabric) {
      setLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js';
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);
  }, []);

  return loaded;
};

export default function FabricCanvas({
  imageSrc,
  frameImage,
  mask,
  width,
  height,
  screenBounds
}) {
  const fabricLoaded = useFabric();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const canvasIdRef = useRef(`fabric-canvas-${Math.random().toString(36).substr(2, 9)}`);

  // Initialize Fabric canvas
  useEffect(() => {
    if (!fabricLoaded || !containerRef.current) return;
    if (fabricRef.current) return;

    const canvasEl = document.createElement('canvas');
    canvasEl.id = canvasIdRef.current;
    canvasEl.style.backgroundColor = 'transparent';
    canvasEl.style.touchAction = 'none';
    containerRef.current.appendChild(canvasEl);
    canvasRef.current = canvasEl;

    const canvas = new window.fabric.Canvas(canvasEl, {
      preserveObjectStacking: true,
      selection: false,
      backgroundColor: 'transparent',
      enableRetinaScaling: true,
      allowTouchScrolling: false,
    });

    fabricRef.current = canvas;

    return () => {
      if (fabricRef.current) {
        fabricRef.current.dispose();
        fabricRef.current = null;
      }
      if (canvasRef.current && containerRef.current) {
        try {
          containerRef.current.removeChild(canvasRef.current);
        } catch (e) { }
        canvasRef.current = null;
      }
    };
  }, [fabricLoaded]);

  // Update canvas size
  useEffect(() => {
    if (!fabricRef.current || !fabricLoaded || !width || !height) return;
    fabricRef.current.setDimensions({ width, height });
    fabricRef.current.backgroundColor = 'transparent';
    fabricRef.current.renderAll();
  }, [fabricLoaded, width, height]);

  // Fonction pour mettre à jour le masque (comme dans le code Gemini)
  const updateMask = (frameObj) => {
    const canvas = fabricRef.current;
    const screenObj = canvas.getObjects().find(o => o.id === 'screen');

    if (!frameObj || !screenObj) return;

    let maskRect;

    if (screenBounds) {
      // Helper to parse percentage strings
      const parsePercent = (val, total) => {
        if (typeof val === 'string' && val.endsWith('%')) {
          return (parseFloat(val) / 100) * total;
        }
        return parseFloat(val) || 0;
      };

      // Calculate dimensions relative to the frame object's scaled size
      const frameWidth = frameObj.width * frameObj.scaleX;
      const frameHeight = frameObj.height * frameObj.scaleY;

      const top = parsePercent(screenBounds.top, frameHeight);
      const left = parsePercent(screenBounds.left, frameWidth);
      const width = parsePercent(screenBounds.width, frameWidth);
      const height = parsePercent(screenBounds.height, frameHeight);
      const radius = parseFloat(screenBounds.radius) || 0;

      // Adjust for frame position (centered)
      // Frame top-left corner in canvas coordinates:
      const frameLeft = frameObj.left - (frameWidth / 2);
      const frameTop = frameObj.top - (frameHeight / 2);

      maskRect = new window.fabric.Rect({
        left: frameLeft + left + (width / 2),
        top: frameTop + top + (height / 2),
        width: width,
        height: height,
        rx: radius,
        ry: radius,
        originX: 'center',
        originY: 'center',
        absolutePositioned: true,
      });

    } else {
      // Fallback to previous hardcoded logic
      maskRect = new window.fabric.Rect({
        left: frameObj.left,
        top: frameObj.top,
        width: frameObj.width * frameObj.scaleX * 0.90,
        height: frameObj.height * frameObj.scaleY * 0.95,
        rx: 45,
        ry: 45,
        originX: 'center',
        originY: 'center',
        absolutePositioned: true,
      });
    }

    screenObj.set({ clipPath: maskRect });
    canvas.requestRenderAll();
  };

  // Load screen image
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !fabricLoaded || !imageSrc) return;

    const oldScreen = canvas.getObjects().find(o => o.id === 'screen');
    if (oldScreen) canvas.remove(oldScreen);

    window.fabric.Image.fromURL(imageSrc, (img) => {
      img.set({
        id: 'screen',
        originX: 'center',
        originY: 'center',
        left: canvas.width / 2,
        top: canvas.height / 2,
        scaleX: 0.5,
        scaleY: 0.5,
        hasControls: true,
        hasBorders: true,
        cornerColor: '#6366f1',
        cornerSize: 10,
        transparentCorners: false
      });

      canvas.add(img);
      img.sendToBack();
      canvas.setActiveObject(img);

      const frame = canvas.getObjects().find(o => o.id === 'frame');
      if (frame) updateMask(frame);

      canvas.requestRenderAll();
    }, { crossOrigin: 'anonymous' });
  }, [imageSrc, fabricLoaded]);

  // Load frame
  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !fabricLoaded || !frameImage) return;

    const oldFrame = canvas.getObjects().find(o => o.id === 'frame');
    if (oldFrame) canvas.remove(oldFrame);

    window.fabric.Image.fromURL(frameImage, (img) => {
      const scale = Math.min(
        (canvas.width * 0.85) / img.width,
        (canvas.height * 0.9) / img.height
      );

      img.set({
        id: 'frame',
        scaleX: scale,
        scaleY: scale,
        selectable: false,
        evented: false, // GHOST FRAME
        originX: 'center',
        originY: 'center',
        left: canvas.width / 2,
        top: canvas.height / 2
      });

      canvas.add(img);
      img.bringToFront();

      const screen = canvas.getObjects().find(o => o.id === 'screen');
      if (screen) updateMask(img);

      canvas.requestRenderAll();
    }, { crossOrigin: 'anonymous' });
  }, [frameImage, fabricLoaded, width, height]);

  if (!fabricLoaded) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent' }}>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>Loading canvas...</span>
      </div>
    );
  }

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', background: 'transparent', minHeight: '300px' }} />
  );
}
