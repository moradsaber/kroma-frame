# Kroma Frame

<div align="center">

  **A beautiful, interactive device mockup generator**

  Create stunning device mockups with an intuitive drag-and-drop interface. Perfect for showcasing your apps, websites, and designs.

  [Live Demo](https://kroma-frame.vercel.app) • [Report Bug](https://github.com/kromalabs/kroma-frame/issues) • [Request Feature](https://github.com/kromalabs/kroma-frame/issues)
</div>

---

## Features

- **Interactive Canvas**: Drag, resize, and rotate your images directly on the canvas using Fabric.js
- **40+ Device Frames**: Choose from a massive collection of iPhone, Android, and tablet frames
- **Ghost Frame Technology**: Unique overlay technique allowing seamless interaction with images beneath device frames
- **Beautiful Gradients**: Chroma-style gradient backgrounds with modern UI/UX
- **Custom Masking**: Advanced masking tools to perfectly fit images within device screens
- **Auto-Detection**: Automatically detect screen boundaries for precise alignment
- **Mobile Responsive**: Fully optimized for mobile devices with touch support
- **Export Ready**: Download high-quality PNG mockups with custom watermark
- **Zero Dependencies**: Fabric.js loaded via CDN for minimal bundle size

## Tech Stack

- **React 19** - Latest React with modern hooks
- **Fabric.js v5** - Powerful canvas manipulation
- **Vite** - Lightning-fast build tool
- **Lucide Icons** - Beautiful, consistent icons
- **html-to-image** - High-quality image export

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/kromalabs/kroma-frame.git
cd kroma-frame
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Upload Your Image**: Click or drag and drop your screenshot/image
2. **Select Frame Type**: Choose between Phone, Android, or Tablet
3. **Pick a Style**: Select from 40+ device variants
4. **Customize**: Adjust padding, scale, and background
5. **Position**: Use the canvas to drag and resize your image
6. **Auto-Detect** (Optional): Let the app automatically detect screen bounds
7. **Edit Mask** (Optional): Fine-tune the masking for perfect fit
8. **Export**: Download your beautiful mockup as PNG

## Project Structure

```
kroma-frame/
├── public/
│   └── frames/          # Device frame images
├── src/
│   ├── components/
│   │   ├── FabricCanvas.jsx      # Main canvas component
│   │   └── MaskEditorModal.jsx   # Mask editing modal
│   ├── utils/
│   │   ├── createFrameMask.js    # Frame mask generator
│   │   └── detectScreen.js       # Screen detection utility
│   ├── constants.js     # Frame variants configuration
│   ├── App.jsx         # Main app component
│   ├── index.css       # Global styles
│   └── main.jsx        # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Key Technologies

### Fabric.js Integration

Kroma Frame uses Fabric.js v5 loaded via CDN for powerful canvas manipulation:

```javascript
const canvas = new window.fabric.Canvas(canvasEl, {
  preserveObjectStacking: true,
  selection: false,
  backgroundColor: 'transparent',
  enableRetinaScaling: true,
});
```

### Ghost Frame Pattern

The unique "Ghost Frame" technique allows users to interact with images beneath the device frame overlay:

```javascript
img.set({
  id: 'frame',
  selectable: false,
  evented: false, // Ghost frame - clicks pass through
});
```

### Responsive Design

Three breakpoints ensure optimal experience across all devices:
- **900px**: Collapsible sidebar
- **640px**: Optimized touch targets
- **480px**: Compact layout

## Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## Performance Optimizations

- Fabric.js loaded via CDN (no bundle bloat)
- Lazy loading for frame images
- Disabled animations on mobile
- ResizeObserver for efficient dimension tracking
- React 19 optimizations

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Roadmap

- [ ] Video mockup support
- [ ] Multiple device compositions
- [ ] Custom background upload
- [ ] Batch export
- [ ] Templates library
- [ ] Animation presets
- [ ] Shadow customization
- [ ] Reflection effects

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Device frame images from [mockup-device-frames](https://github.com/mockup-device-frames/mockup-device-frames)
- Gradient inspiration from [Chroma](https://chroma.io)
- Icons by [Lucide](https://lucide.dev)

## Support

If you find this project useful, please consider giving it a star on GitHub!

---

<div align="center">
  Made with ❤️ by <a href="https://kromalabs.com">Kroma Labs</a>
</div>
