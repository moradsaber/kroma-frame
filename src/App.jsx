import React, { useRef, useState } from 'react';
import { Download, Laptop, Monitor, Smartphone, Upload, Box, Palette, Layers } from 'lucide-react';
import { toPng } from 'html-to-image';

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
  { id: 'laptop', label: 'Laptop', icon: Laptop },
  { id: 'clay', label: 'Clay', icon: Layers },
  { id: 'none', label: 'None', icon: Monitor },
];

const frameVariants = {
  phone: [
    { id: 'iphone-15-pro', label: 'iPhone 15 Pro' },
    { id: 'iphone-15-blue', label: 'iPhone 15 Blue' },
    { id: 'iphone-15-pink', label: 'iPhone 15 Pink' },
  ],
  laptop: [
    { id: 'macbook-pro', label: 'MacBook Pro' },
    { id: 'macbook-air', label: 'MacBook Air' },
  ],
  clay: [{ id: 'clay-phone', label: 'Clay Phone' }],
  none: [],
};

function App() {
  const [image, setImage] = useState(null);
  const [frameType, setFrameType] = useState('phone');
  const [variant, setVariant] = useState('iphone-15-pro');
  const [background, setBackground] = useState(backgroundOptions[0].value);
  const [padding, setPadding] = useState(40);
  const [radius, setRadius] = useState(20);
  const [frameRadius, setFrameRadius] = useState(54);
  const [scale, setScale] = useState(100);
  const stageRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result);
    reader.readAsDataURL(file);
  };

  const handleDownload = async () => {
    if (!stageRef.current) return;
    const dataUrl = await toPng(stageRef.current, { cacheBust: true, pixelRatio: 2 });
    const link = document.createElement('a');
    link.download = 'kroma-export.png';
    link.href = dataUrl;
    link.click();
  };

  const renderFrame = () => {
    const content = image ? (
      <img src={image} alt="Preview" className="screen-content" />
    ) : (
      <div className="placeholder-screen">
        <span>DROP IMAGE</span>
      </div>
    );

    if (frameType === 'phone') {
      if (variant === 'iphone-15-blue') {
        return (
          <div className="iphone-15" style={{ borderRadius: `${frameRadius}px` }}>
            <div className="dynamic-island" />
            <div className="screen">{content}</div>
          </div>
        );
      }
      if (variant === 'iphone-15-pink') {
        return (
          <div className="iphone-15 pink" style={{ borderRadius: `${frameRadius}px` }}>
            <div className="dynamic-island" />
            <div className="screen">{content}</div>
          </div>
        );
      }
      // Default to Pro
      return (
        <div className="iphone-15-pro" style={{ borderRadius: `${frameRadius}px` }}>
          <div className="dynamic-island" />
          <div className="screen">{content}</div>
        </div>
      );
    }

    if (frameType === 'laptop') {
      if (variant === 'macbook-air') {
        return (
          <div className="macbook-air">
            <div className="macbook-lid">
              <div className="macbook-screen-container">
                <div className="macbook-notch" />
                {content}
              </div>
            </div>
            <div className="macbook-base" />
          </div>
        );
      }
      // Default to Pro
      return (
        <div className="macbook-pro">
          <div className="macbook-lid">
            <div className="macbook-screen-container">
              <div className="macbook-notch" />
              {content}
            </div>
          </div>
          <div className="macbook-base" />
        </div>
      );
    }

    if (frameType === 'clay') {
      return (
        <div className="clay-phone" style={{ borderRadius: `${frameRadius}px` }}>
          <div className="screen">{content}</div>
        </div>
      );
    }

    return (
      <div
        className="no-frame"
        style={{
          borderRadius: radius,
          width: 'min(800px, 100%)',
          aspectRatio: '16/10',
        }}
      >
        {content}
      </div>
    );
  };

  return (
    <div className="page">
      {/* Sidebar */}
      <aside className="sidebar">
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
                    // Set default variant for the type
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

          {(frameType === 'phone' || frameType === 'clay') && (
            <div className="control-group">
              <div className="slider-row">
                <span className="label">Frame Radius</span>
                <span>{frameRadius}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={frameRadius}
                onChange={(e) => setFrameRadius(Number(e.target.value))}
              />
            </div>
          )}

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
        </div>

        <footer className="sidebar-footer">
          <button className="btn-primary" onClick={handleDownload}>
            <Download size={18} />
            Export PNG
          </button>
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
    </div>
  );
}

export default App;
