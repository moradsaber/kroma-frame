import React, { useRef, useState } from 'react';
import { Download, Laptop, Monitor, Smartphone, Upload, Box, Palette, Layers, Tablet } from 'lucide-react';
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
  { id: 'android', label: 'Android', icon: Smartphone },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'laptop', label: 'Laptop', icon: Laptop },
  { id: 'clay', label: 'Clay', icon: Layers },
  { id: 'none', label: 'None', icon: Monitor },
];

const frameVariants = {
  phone: [
    {
      id: 'iphone-14-pro-deep-purple',
      label: '14 Pro Deep Purple',
      image: '/frames/iphone/iphone-14-pro-deep-purple.png',
      screen: { top: '2.5%', left: '3.3%', width: '93.5%', height: '95%', radius: '38px' },
    },
    {
      id: 'iphone-14-pro-space-black',
      label: '14 Pro Space Black',
      image: '/frames/iphone/iphone-14-pro-space-black.png',
      screen: { top: '2.5%', left: '3.3%', width: '93.5%', height: '95%', radius: '38px' },
    },
    {
      id: 'iphone-14-pro-gold',
      label: '14 Pro Gold',
      image: '/frames/iphone/iphone-14-pro-gold.png',
      screen: { top: '2.5%', left: '3.3%', width: '93.5%', height: '95%', radius: '38px' },
    },
    {
      id: 'iphone-15-pro-black',
      label: '15 Pro Black',
      image: '/frames/iphone/iphone-15-pro-black.png',
      screen: { top: '2.8%', left: '3.5%', width: '93%', height: '94.5%', radius: '38px' },
    },
    {
      id: 'iphone-15-pro-blue',
      label: '15 Pro Blue',
      image: '/frames/iphone/iphone-15-pro-blue.png',
      screen: { top: '2.8%', left: '3.5%', width: '93%', height: '94.5%', radius: '38px' },
    },
    {
      id: 'iphone-15-pro-natural',
      label: '15 Pro Natural',
      image: '/frames/iphone/iphone-15-pro-natural.png',
      screen: { top: '2.8%', left: '3.5%', width: '93%', height: '94.5%', radius: '38px' },
    },
    {
      id: 'iphone-16-black',
      label: '16 Black',
      image: '/frames/iphone/iphone-16-black.png',
      screen: { top: '2.5%', left: '3.2%', width: '93.5%', height: '95%', radius: '42px' },
    },
    {
      id: 'iphone-16-pink',
      label: '16 Pink',
      image: '/frames/iphone/iphone-16-pink.png',
      screen: { top: '2.5%', left: '3.2%', width: '93.5%', height: '95%', radius: '42px' },
    },
    {
      id: 'iphone-16-plus-teal',
      label: '16+ Teal',
      image: '/frames/iphone/iphone-16-plus-teal.png',
      screen: { top: '2.3%', left: '3%', width: '94%', height: '95.5%', radius: '44px' },
    },
    {
      id: 'iphone-16-plus-ultramarine',
      label: '16+ Ultramarine',
      image: '/frames/iphone/iphone-16-plus-ultramarine.png',
      screen: { top: '2.3%', left: '3%', width: '94%', height: '95.5%', radius: '44px' },
    },
    {
      id: 'iphone-16-plus-white',
      label: '16+ White',
      image: '/frames/iphone/iphone-16-plus-white.png',
      screen: { top: '2.3%', left: '3%', width: '94%', height: '95.5%', radius: '44px' },
    },
    {
      id: 'iphone-16-pro-desert',
      label: '16 Pro Desert',
      image: '/frames/iphone/iphone-16-pro-desert.png',
      screen: { top: '2.6%', left: '3.3%', width: '93.5%', height: '95%', radius: '40px' },
    },
    {
      id: 'iphone-16-pro-white',
      label: '16 Pro White',
      image: '/frames/iphone/iphone-16-pro-white.png',
      screen: { top: '2.6%', left: '3.3%', width: '93.5%', height: '95%', radius: '40px' },
    },
    {
      id: 'iphone-16-pro-max-black',
      label: '16 Pro Max Black',
      image: '/frames/iphone/iphone-16-pro-max-black.png',
      screen: { top: '2.4%', left: '3.1%', width: '93.8%', height: '95.3%', radius: '42px' },
    },
    {
      id: 'iphone-16-pro-max-desert',
      label: '16 Pro Max Desert',
      image: '/frames/iphone/iphone-16-pro-max-desert.png',
      screen: { top: '2.4%', left: '3.1%', width: '93.8%', height: '95.3%', radius: '42px' },
    },
    {
      id: 'iphone-16-pro-max-white',
      label: '16 Pro Max White',
      image: '/frames/iphone/iphone-16-pro-max-white.png',
      screen: { top: '2.4%', left: '3.1%', width: '93.8%', height: '95.3%', radius: '42px' },
    },
  ],
  android: [
    {
      id: 'pixel-8-pro-black',
      label: 'Pixel 8 Pro Black',
      image: '/frames/android/pixel-8-pro-black.png',
      screen: { top: '3%', left: '3.8%', width: '92.5%', height: '94%', radius: '36px' },
    },
    {
      id: 'pixel-8-pro-blue',
      label: 'Pixel 8 Pro Blue',
      image: '/frames/android/pixel-8-pro-blue.png',
      screen: { top: '3%', left: '3.8%', width: '92.5%', height: '94%', radius: '36px' },
    },
    {
      id: 'pixel-9-pro-hazel',
      label: 'Pixel 9 Pro Hazel',
      image: '/frames/android/pixel-9-pro-hazel.png',
      screen: { top: '2.5%', left: '3.5%', width: '93%', height: '95%', radius: '40px' },
    },
    {
      id: 'pixel-9-pro-obsidian',
      label: 'Pixel 9 Pro Obsidian',
      image: '/frames/android/pixel-9-pro-obsidian.png',
      screen: { top: '2.5%', left: '3.5%', width: '93%', height: '95%', radius: '40px' },
    },
    {
      id: 'pixel-9-pro-rose',
      label: 'Pixel 9 Pro Rose',
      image: '/frames/android/pixel-9-pro-rose.png',
      screen: { top: '2.5%', left: '3.5%', width: '93%', height: '95%', radius: '40px' },
    },
    {
      id: 'pixel-9-pro-xl-hazel',
      label: 'Pixel 9 Pro XL Hazel',
      image: '/frames/android/pixel-9-pro-xl-hazel.png',
      screen: { top: '2.3%', left: '3.2%', width: '93.5%', height: '95.5%', radius: '42px' },
    },
    {
      id: 'pixel-9-pro-xl-obsidian',
      label: 'Pixel 9 Pro XL Obsidian',
      image: '/frames/android/pixel-9-pro-xl-obsidian.png',
      screen: { top: '2.3%', left: '3.2%', width: '93.5%', height: '95.5%', radius: '42px' },
    },
  ],
  tablet: [
    {
      id: 'ipad-pro-11-silver',
      label: 'iPad Pro 11" Silver',
      image: '/frames/ipad/ipad-pro-11-silver.png',
      screen: { top: '4.5%', left: '4%', width: '92%', height: '91%', radius: '18px' },
    },
    {
      id: 'ipad-pro-11-black',
      label: 'iPad Pro 11" Black',
      image: '/frames/ipad/ipad-pro-11-black.png',
      screen: { top: '4.5%', left: '4%', width: '92%', height: '91%', radius: '18px' },
    },
    {
      id: 'ipad-pro-13-silver',
      label: 'iPad Pro 13" Silver',
      image: '/frames/ipad/ipad-pro-13-silver.png',
      screen: { top: '4.2%', left: '3.8%', width: '92.5%', height: '91.5%', radius: '20px' },
    },
    {
      id: 'ipad-pro-13-black',
      label: 'iPad Pro 13" Black',
      image: '/frames/ipad/ipad-pro-13-black.png',
      screen: { top: '4.2%', left: '3.8%', width: '92.5%', height: '91.5%', radius: '20px' },
    },
    {
      id: 'ipad-air-11-blue',
      label: 'iPad Air 11" Blue',
      image: '/frames/ipad/ipad-air-11-blue.png',
      screen: { top: '4.8%', left: '4.2%', width: '91.5%', height: '90.5%', radius: '16px' },
    },
    {
      id: 'ipad-air-11-purple',
      label: 'iPad Air 11" Purple',
      image: '/frames/ipad/ipad-air-11-purple.png',
      screen: { top: '4.8%', left: '4.2%', width: '91.5%', height: '90.5%', radius: '16px' },
    },
  ],
  laptop: [
    {
      id: 'macbook-pro-14',
      label: 'MacBook Pro 14"',
      image: '/frames/macbook/macbook-pro-14.png',
      screen: { top: '4.5%', left: '11.5%', width: '77%', height: '82%', radius: '8px' },
    },
    {
      id: 'macbook-air-13',
      label: 'MacBook Air 13"',
      image: '/frames/macbook/macbook-air-13.png',
      screen: { top: '4.8%', left: '12%', width: '76%', height: '81.5%', radius: '6px' },
    },
  ],
  clay: [
    {
      id: 'clay-phone',
      label: 'Clay Phone',
      image: '/frames/clay-phone.png',
      screen: { top: '5%', left: '5.5%', width: '89%', height: '90%', radius: '32px' },
    },
  ],
  none: [],
};

function App() {
  const [image, setImage] = useState(null);
  const [frameType, setFrameType] = useState('phone');
  const [variant, setVariant] = useState('iphone-14-pro-deep-purple');
  const [background, setBackground] = useState(backgroundOptions[0].value);
  const [padding, setPadding] = useState(40);
  const [radius, setRadius] = useState(20);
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

    if (frameType === 'none') {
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
    }

    const currentVariant = frameVariants[frameType]?.find((v) => v.id === variant);
    if (!currentVariant) return null;

    const { image: frameImage, screen } = currentVariant;

    return (
      <div className="frame-container">
        <div
          className="frame-screen"
          style={{
            top: screen.top,
            left: screen.left,
            width: screen.width,
            height: screen.height,
            borderRadius: screen.radius,
          }}
        >
          {content}
        </div>
        <img
          src={frameImage}
          alt={currentVariant.label}
          className="frame-image frame-overlay"
          style={{ pointerEvents: 'none' }}
        />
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
