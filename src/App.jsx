import React, { useCallback, useMemo, useRef, useState, useEffect } from 'react';
import { Download, Laptop, Monitor, Smartphone, Upload, Box, Layers, Tablet, Menu, X } from 'lucide-react';
import { toPng } from 'html-to-image';
import { detectScreenBounds } from './utils/detectScreen';
import { frameVariants } from './constants';
import MaskEditorModal from './components/MaskEditorModal';
import { createFrameMask } from './utils/createFrameMask';
import FabricCanvas from './components/FabricCanvas';

const backgroundOptions = [
  {
    id: 'chroma-purple',
    label: 'Chroma Purple',
    swatch: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    value:
      'radial-gradient(at 0% 0%, rgba(102, 126, 234, 0.4) 0%, transparent 50%), radial-gradient(at 100% 100%, rgba(118, 75, 162, 0.4) 0%, transparent 50%), radial-gradient(at 50% 50%, rgba(138, 93, 170, 0.2) 0%, transparent 70%), #0a0515',
  },
  {
    id: 'cyber-blue',
    label: 'Cyber Blue',
    swatch: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    value:
      'radial-gradient(at 20% 30%, rgba(79, 172, 254, 0.35) 0%, transparent 50%), radial-gradient(at 80% 70%, rgba(0, 242, 254, 0.35) 0%, transparent 50%), #051923',
  },
  {
    id: 'sunset-glow',
    label: 'Sunset Glow',
    swatch: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    value:
      'radial-gradient(at 30% 20%, rgba(250, 112, 154, 0.3) 0%, transparent 50%), radial-gradient(at 70% 80%, rgba(254, 225, 64, 0.25) 0%, transparent 50%), #1a0a0f',
  },
  {
    id: 'cotton-candy',
    label: 'Cotton Candy',
    swatch: 'linear-gradient(135deg, #fbcfe8 0%, #c4b5fd 100%)',
    value: 'linear-gradient(to bottom right, #fbcfe8, #c4b5fd, #a5f3fc)',
  },
  {
    id: 'ocean-waves',
    label: 'Ocean Waves',
    swatch: 'linear-gradient(135deg, #2af598 0%, #009efd 100%)',
    value:
      'radial-gradient(at 40% 20%, rgba(42, 245, 152, 0.3) 0%, transparent 50%), radial-gradient(at 80% 80%, rgba(0, 158, 253, 0.3) 0%, transparent 50%), #0a1929',
  },
  {
    id: 'midnight',
    label: 'Midnight',
    swatch: 'linear-gradient(135deg, #000 0%, #1a0b2e 100%)',
    value: 'radial-gradient(ellipse at top, #1a0b2e 0%, #0a0515 50%, #000 100%)',
  },
  {
    id: 'transparent',
    label: 'Transparent',
    swatch:
      'linear-gradient(45deg, #272a38 25%, transparent 25%), linear-gradient(-45deg, #272a38 25%, transparent 25%)',
    value: 'transparent',
  },
];

const frameTypes = [
  { id: 'phone', label: 'Phone', icon: Smartphone },
  { id: 'android', label: 'Android', icon: Smartphone },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
];

function App() {
  const [image, setImage] = useState(null);
  const [frameType, setFrameType] = useState('phone');
  const [variant, setVariant] = useState('iphone-14-pro-deep-purple');
  const [background, setBackground] = useState(backgroundOptions[0].value);
  const [padding, setPadding] = useState(40);
  const [radius, setRadius] = useState(20);
  const [scale, setScale] = useState(100);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [debug, setDebug] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isMaskEditorOpen, setIsMaskEditorOpen] = useState(false);
  const [customMask, setCustomMask] = useState(null);
  const [frameMask, setFrameMask] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const stageRef = useRef(null);
  const screenRef = useRef(null);
  const currentVariant = frameVariants[frameType]?.find((v) => v.id === variant);
  const maskOptions = useMemo(() => {
    if (frameType === 'none' || !currentVariant) return null;
    const fallbackRadius = currentVariant?.screen.radius || '0px';
    return currentVariant.mask || { radius: fallbackRadius, bleed: 1.5 };
  }, [frameType, currentVariant]);

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result);
    reader.readAsDataURL(file);
  };

  const handleAutoDetect = async () => {
    if (!currentVariant || !currentVariant.image) return;

    setIsDetecting(true);
    try {
      const bounds = await detectScreenBounds(currentVariant.image);
      if (bounds) {
        setOffsetX(bounds.offsetX || 0);
        setOffsetY(bounds.offsetY || 0);
        setScale(100);
      }
    } catch (error) {
      console.error("Detection failed", error);
    } finally {
      setIsDetecting(false);
    }
  };

  const handleSaveMask = (maskDataUrl) => {
    setCustomMask(maskDataUrl);
    setIsMaskEditorOpen(false);
  };

  const handleOpenMaskEditor = () => {
    if (!image) {
      alert('Please upload an image first');
      return;
    }
    setIsMaskEditorOpen(true);
  };

  useEffect(() => {
    setCustomMask(null);
    setFrameMask(null);

    // Generate frame mask automatically when variant changes
    if (currentVariant && currentVariant.screen) {
      createFrameMask(currentVariant.image, currentVariant.screen)
        .then(maskDataUrl => {
          setFrameMask(maskDataUrl);
        })
        .catch(err => {
          console.error('Failed to create frame mask:', err);
        });
    }
  }, [frameType, variant, currentVariant]);

  // Force resize event on mount to ensure proper sizing
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const handleExport = async () => {
    if (!stageRef.current) return;

    // Create watermark element
    const watermark = document.createElement('div');
    watermark.style.cssText = `
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 14px;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.8);
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
      font-family: 'Inter', sans-serif;
      z-index: 9999;
      pointer-events: none;
      white-space: nowrap;
    `;
    watermark.textContent = 'Made with ❤️ by Kroma Labs ⚡️';

    // Append temporarily
    stageRef.current.appendChild(watermark);

    // Export with watermark
    const dataUrl = await toPng(stageRef.current, { cacheBust: true, pixelRatio: 2 });

    // Remove watermark
    stageRef.current.removeChild(watermark);

    const link = document.createElement('a');
    link.download = 'kroma-export.png';
    link.href = dataUrl;
    link.click();
  };

  const MaskedScreen = ({ containerRef, imageSrc, mask, customMask, frameMask, frameImage, screenBounds }) => {
    const [size, setSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
      const el = containerRef?.current;
      if (!el) return undefined;

      const update = () => {
        const rect = el.getBoundingClientRect();
        setSize({ width: rect.width, height: rect.height });
      };

      // Force initial update after a small delay to ensure DOM is ready
      const timeoutId = setTimeout(update, 100);
      update();

      const ro = new ResizeObserver(update);
      ro.observe(el);

      return () => {
        clearTimeout(timeoutId);
        ro.disconnect();
      };
    }, [containerRef]);

    if (!size.width || !size.height) {
      return (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>Loading...</span>
        </div>
      );
    }

    return (
      <FabricCanvas
        imageSrc={imageSrc}
        frameImage={frameImage}
        mask={mask}
        customMask={customMask}
        frameMask={frameMask}
        width={size.width}
        height={size.height}
        screenBounds={screenBounds}
      />
    );
  };

  const renderFrame = () => {
    if (frameType === 'none') {
      return (
        <div
          className="no-frame"
          style={{
            borderRadius: radius,
            width: 'min(800px, 100%)',
            aspectRatio: '16/10',
          }}
          ref={screenRef}
        >
          <MaskedScreen
            containerRef={screenRef}
            imageSrc={image}
            mask={maskOptions}
            customMask={customMask}
            frameMask={frameMask}
            frameImage={null}
          />
        </div>
      );
    }

    if (!currentVariant) return null;

    const { image: frameImage, screen } = currentVariant;

    return (
      <div className="frame-container" ref={screenRef}>
        <MaskedScreen
          containerRef={screenRef}
          imageSrc={image}
          mask={maskOptions}
          customMask={customMask}
          frameMask={frameMask}
          frameImage={frameImage}
          screenBounds={screen}
        />
      </div>
    );
  };

  return (
    <div className="page">
      {/* Mobile Menu Toggle */}
      <button
        className="mobile-menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <header className="sidebar-header">
          <div className="logo-icon">
            <Box size={18} />
          </div>
          <div className="app-title">
            <h1>Kroma Frame</h1>
            <p>Device Mockup Generator</p>
          </div>
        </header>

        <div className="sidebar-content">
          {/* Upload */}
          <div className="control-group">
            <span className="label">Image</span>
            <label className="upload-area">
              <Upload size={24} />
              <span>Click or drop image</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
            </label>
          </div>

          {/* Frame Type */}
          <div className="control-group">
            <span className="label">Frame</span>
            <div className="chip-grid">
              {frameTypes.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  className={`chip ${frameType === id ? 'active' : ''}`}
                  onClick={() => {
                    setFrameType(id);
                    if (frameVariants[id]?.length > 0) {
                      setVariant(frameVariants[id][0].id);
                    }
                  }}
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Variant Selector */}
          {frameVariants[frameType]?.length > 1 && (
            <div className="control-group">
              <span className="label">Style</span>
              <div className="chip-grid">
                {frameVariants[frameType].map((v) => (
                  <button
                    key={v.id}
                    className={`chip ${variant === v.id ? 'active' : ''}`}
                    onClick={() => setVariant(v.id)}
                  >
                    <span>{v.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Background */}
          <div className="control-group">
            <span className="label">Background</span>
            <div className="swatch-grid">
              {backgroundOptions.map((bg) => (
                <button
                  key={bg.id}
                  className={`swatch ${background === bg.value ? 'active' : ''}`}
                  style={{ background: bg.swatch }}
                  onClick={() => setBackground(bg.value)}
                  title={bg.label}
                />
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="control-group">
            <div className="slider-row">
              <span className="label">Padding</span>
              <span>{padding}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="120"
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <div className="slider-row">
              <span className="label">Scale</span>
              <span>{scale}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
            />
          </div>

          {frameType === 'none' && (
            <div className="control-group">
              <div className="slider-row">
                <span className="label">Frame Radius</span>
                <span>{radius}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
              />
            </div>
          )}

          <div className="control-group">
            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={debug}
                onChange={(e) => setDebug(e.target.checked)}
              />
              Debug Alignment
            </label>
          </div>

          <button
            className="button"
            onClick={handleAutoDetect}
            disabled={isDetecting}
            style={{ marginTop: '10px' }}
          >
            {isDetecting ? 'Detecting...' : 'Auto-Detect Screen'}
          </button>

          <button
            className="button"
            onClick={handleOpenMaskEditor}
            style={{ marginTop: '10px' }}
            disabled={!image}
          >
            Edit Mask
          </button>
        </div>

        <footer className="sidebar-footer">
          <button className="btn-primary" onClick={handleExport}>
            <Download size={18} />
            Export PNG
          </button>
          <div style={{
            textAlign: 'center',
            marginTop: '16px',
            fontSize: '12px',
            color: 'var(--muted)',
            fontWeight: '500'
          }}>
            Made with ❤️ by Kroma Labs ⚡️
          </div>
        </footer>
      </aside>

      {/* Main Stage */}
      <main
        className="main-stage"
        style={{
          background: background === 'transparent' ? 'var(--checker)' : background,
        }}
      >
        <div
          className="stage-content"
          ref={stageRef}
          style={{
            padding: `${padding}px`,
            transform: `scale(${scale / 100})`,
          }}
        >
          <div className="device-wrapper">{renderFrame()}</div>
        </div>
      </main>

      <MaskEditorModal
        isOpen={isMaskEditorOpen}
        onClose={() => setIsMaskEditorOpen(false)}
        imageSrc={image}
        onSave={handleSaveMask}
      />
    </div>
  );
}

export default App;
