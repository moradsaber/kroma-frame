
// Wait, the original file had:
// import iphone14pro from './assets/iphone-14-pro.png';
// But the diff showed:
// image: '/frames/iphone/iphone-14-pro-deep-purple.png',
// Ah, the diff showed string paths!
// Let's check the original file content from Step 53 diff.
// It had:
// image: '/frames/iphone/iphone-14-pro-deep-purple.png',
// So they are using public folder paths, not imports?
// Let's check the imports in the original file (Step 57 view).
// Lines 1-7 don't show image imports.
// So they are using string paths. Good.

export const frameVariants = {
    phone: [
        {
            id: 'iphone-14-pro-deep-purple',
            label: '14 Pro Deep Purple',
            image: '/frames/iphone/iphone-14-pro-deep-purple.png',
            screen: { top: '2.5%', left: '3.3%', width: '93.5%', height: '95%', radius: '38px' },
            mask: {
                radius: '38px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.4%', width: '33%', height: '8%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-14-pro-space-black',
            label: '14 Pro Space Black',
            image: '/frames/iphone/iphone-14-pro-space-black.png',
            screen: { top: '2.5%', left: '3.3%', width: '93.5%', height: '95%', radius: '38px' },
            mask: {
                radius: '38px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.4%', width: '33%', height: '8%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-14-pro-gold',
            label: '14 Pro Gold',
            image: '/frames/iphone/iphone-14-pro-gold.png',
            screen: { top: '2.5%', left: '3.3%', width: '93.5%', height: '95%', radius: '38px' },
            mask: {
                radius: '38px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.4%', width: '33%', height: '8%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-15-pro-black',
            label: '15 Pro Black',
            image: '/frames/iphone/iphone-15-pro-black.png',
            screen: { top: '2.8%', left: '3.5%', width: '93%', height: '94.5%', radius: '38px' },
            mask: {
                radius: '38px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.4%', width: '33%', height: '8%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-15-pro-blue',
            label: '15 Pro Blue',
            image: '/frames/iphone/iphone-15-pro-blue.png',
            screen: { top: '2.8%', left: '3.5%', width: '93%', height: '94.5%', radius: '38px' },
            mask: {
                radius: '38px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.4%', width: '33%', height: '8%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-15-pro-natural',
            label: '15 Pro Natural',
            image: '/frames/iphone/iphone-15-pro-natural.png',
            screen: { top: '2.8%', left: '3.5%', width: '93%', height: '94.5%', radius: '38px' },
            mask: {
                radius: '38px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.4%', width: '33%', height: '8%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-black',
            label: '16 Black',
            image: '/frames/iphone/iphone-16-black.png',
            screen: { top: '2.5%', left: '3.2%', width: '93.5%', height: '95%', radius: '42px' },
            mask: {
                radius: '42px',
                bleed: 2,
                inset: '0.1%',
                cutouts: [
                    { x: '33.5%', y: '2.3%', width: '33%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-pink',
            label: '16 Pink',
            image: '/frames/iphone/iphone-16-pink.png',
            screen: { top: '2.5%', left: '3.2%', width: '93.5%', height: '95%', radius: '42px' },
            mask: {
                radius: '42px',
                bleed: 2,
                inset: '0.1%',
                cutouts: [
                    { x: '33.5%', y: '2.3%', width: '33%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-plus-teal',
            label: '16+ Teal',
            image: '/frames/iphone/iphone-16-plus-teal.png',
            screen: { top: '2.3%', left: '3%', width: '94%', height: '95.5%', radius: '44px' },
            mask: {
                radius: '44px',
                bleed: 2,
                inset: '0.05%',
                cutouts: [
                    { x: '32.5%', y: '2.1%', width: '35%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-plus-ultramarine',
            label: '16+ Ultramarine',
            image: '/frames/iphone/iphone-16-plus-ultramarine.png',
            screen: { top: '2.3%', left: '3%', width: '94%', height: '95.5%', radius: '44px' },
            mask: {
                radius: '44px',
                bleed: 2,
                inset: '0.05%',
                cutouts: [
                    { x: '32.5%', y: '2.1%', width: '35%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-plus-white',
            label: '16+ White',
            image: '/frames/iphone/iphone-16-plus-white.png',
            screen: { top: '2.3%', left: '3%', width: '94%', height: '95.5%', radius: '44px' },
            mask: {
                radius: '44px',
                bleed: 2,
                inset: '0.05%',
                cutouts: [
                    { x: '32.5%', y: '2.1%', width: '35%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-pro-desert',
            label: '16 Pro Desert',
            image: '/frames/iphone/iphone-16-pro-desert.png',
            screen: { top: '2.6%', left: '3.3%', width: '93.5%', height: '95%', radius: '40px' },
            mask: {
                radius: '40px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.6%', width: '33%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-pro-white',
            label: '16 Pro White',
            image: '/frames/iphone/iphone-16-pro-white.png',
            screen: { top: '2.6%', left: '3.3%', width: '93.5%', height: '95%', radius: '40px' },
            mask: {
                radius: '40px',
                bleed: 2,
                inset: '0.15%',
                cutouts: [
                    { x: '33.5%', y: '2.6%', width: '33%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-pro-max-black',
            label: '16 Pro Max Black',
            image: '/frames/iphone/iphone-16-pro-max-black.png',
            screen: { top: '2.4%', left: '3.1%', width: '93.8%', height: '95.3%', radius: '42px' },
            mask: {
                radius: '42px',
                bleed: 2,
                inset: '0.1%',
                cutouts: [
                    { x: '32.8%', y: '2.4%', width: '34.4%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-pro-max-desert',
            label: '16 Pro Max Desert',
            image: '/frames/iphone/iphone-16-pro-max-desert.png',
            screen: { top: '2.4%', left: '3.1%', width: '93.8%', height: '95.3%', radius: '42px' },
            mask: {
                radius: '42px',
                bleed: 2,
                inset: '0.1%',
                cutouts: [
                    { x: '32.8%', y: '2.4%', width: '34.4%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
        {
            id: 'iphone-16-pro-max-white',
            label: '16 Pro Max White',
            image: '/frames/iphone/iphone-16-pro-max-white.png',
            screen: { top: '2.4%', left: '3.1%', width: '93.8%', height: '95.3%', radius: '42px' },
            mask: {
                radius: '42px',
                bleed: 2,
                inset: '0.1%',
                cutouts: [
                    { x: '32.8%', y: '2.4%', width: '34.4%', height: '7.2%', radius: '20px', bleed: 1 },
                ],
            },
        },
    ],
    android: [
        {
            id: 'pixel-8-pro-black',
            label: 'Pixel 8 Pro Black',
            image: '/frames/android/pixel-8-pro-black.png',
            screen: { top: '3%', left: '3.8%', width: '92.5%', height: '94%', radius: '36px' },
            mask: {
                radius: '36px',
                bleed: 2,
                cutouts: [{ x: '48%', y: '2.6%', width: '6%', height: '6%', radius: '12px', bleed: 0.8 }],
            },
        },
        {
            id: 'pixel-8-pro-blue',
            label: 'Pixel 8 Pro Blue',
            image: '/frames/android/pixel-8-pro-blue.png',
            screen: { top: '3%', left: '3.8%', width: '92.5%', height: '94%', radius: '36px' },
            mask: {
                radius: '36px',
                bleed: 2,
                cutouts: [{ x: '48%', y: '2.6%', width: '6%', height: '6%', radius: '12px', bleed: 0.8 }],
            },
        },
        {
            id: 'pixel-9-pro-hazel',
            label: 'Pixel 9 Pro Hazel',
            image: '/frames/android/pixel-9-pro-hazel.png',
            screen: { top: '2.5%', left: '3.5%', width: '93%', height: '95%', radius: '40px' },
            mask: {
                radius: '40px',
                bleed: 2,
                cutouts: [{ x: '47.5%', y: '2.3%', width: '5.5%', height: '5.5%', radius: '12px', bleed: 0.8 }],
            },
        },
        {
            id: 'pixel-9-pro-obsidian',
            label: 'Pixel 9 Pro Obsidian',
            image: '/frames/android/pixel-9-pro-obsidian.png',
            screen: { top: '2.5%', left: '3.5%', width: '93%', height: '95%', radius: '40px' },
            mask: {
                radius: '40px',
                bleed: 2,
                cutouts: [{ x: '47.5%', y: '2.3%', width: '5.5%', height: '5.5%', radius: '12px', bleed: 0.8 }],
            },
        },
        {
            id: 'pixel-9-pro-rose',
            label: 'Pixel 9 Pro Rose',
            image: '/frames/android/pixel-9-pro-rose.png',
            screen: { top: '2.5%', left: '3.5%', width: '93%', height: '95%', radius: '40px' },
            mask: {
                radius: '40px',
                bleed: 2,
                cutouts: [{ x: '47.5%', y: '2.3%', width: '5.5%', height: '5.5%', radius: '12px', bleed: 0.8 }],
            },
        },
        {
            id: 'pixel-9-pro-xl-hazel',
            label: 'Pixel 9 Pro XL Hazel',
            image: '/frames/android/pixel-9-pro-xl-hazel.png',
            screen: { top: '2.3%', left: '3.2%', width: '93.5%', height: '95.5%', radius: '42px' },
            mask: {
                radius: '42px',
                bleed: 2,
                cutouts: [{ x: '47.5%', y: '2.1%', width: '5.5%', height: '5.5%', radius: '12px', bleed: 0.8 }],
            },
        },
        {
            id: 'pixel-9-pro-xl-obsidian',
            label: 'Pixel 9 Pro XL Obsidian',
            image: '/frames/android/pixel-9-pro-xl-obsidian.png',
            screen: { top: '2.3%', left: '3.2%', width: '93.5%', height: '95.5%', radius: '42px' },
            mask: {
                radius: '42px',
                bleed: 2,
                cutouts: [{ x: '47.5%', y: '2.1%', width: '5.5%', height: '5.5%', radius: '12px', bleed: 0.8 }],
            },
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
