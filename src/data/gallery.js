const base = import.meta.env.BASE_URL || '/'

const brandItems = [
  { id: 1, file: 'Brand Guidelines 1.jpg', alt_fr: 'Brand Guidelines 1', alt_en: 'Brand Guidelines 1', width: 'normal' },
  { id: 2, file: 'Brand Guidelines 2.jpg', alt_fr: 'Brand Guidelines 2', alt_en: 'Brand Guidelines 2', width: 'normal' },
  { id: 3, file: 'Brand Guidelines 3.jpg', alt_fr: 'Brand Guidelines 3', alt_en: 'Brand Guidelines 3', width: 'normal' },
  { id: 4, file: 'branding 1.jpg', alt_fr: 'Branding 1', alt_en: 'Branding 1', width: 'normal' },
  { id: 5, file: 'branding 2.jpg', alt_fr: 'Branding 2', alt_en: 'Branding 2', width: 'normal' },
  { id: 6, file: 'branding 3.jpg', alt_fr: 'Branding 3', alt_en: 'Branding 3', width: 'wide' },
  { id: 7, file: 'logo 1.jpg', alt_fr: 'Logo 1', alt_en: 'Logo 1', width: 'normal' },
  { id: 8, file: 'Logo 2.jpg', alt_fr: 'Logo 2', alt_en: 'Logo 2', width: 'normal' },
  { id: 9, file: 'logo 3.jpg', alt_fr: 'Logo 3', alt_en: 'Logo 3', width: 'normal' },
  { id: 10, file: 'logo 4.jpg', alt_fr: 'Logo 4', alt_en: 'Logo 4', width: 'normal' },
].map(i => ({ ...i, src: `${base}assets/gallery/${encodeURIComponent(i.file)}`, category: 'brand' }));

const uiItems = [
  { id: 11, file: 'site 1.jpg', alt_fr: 'Site 1', alt_en: 'Site 1', width: 'wide' },
  { id: 12, file: 'site 2.jpg', alt_fr: 'Site 2', alt_en: 'Site 2', width: 'wide' },
  { id: 13, file: 'site 3.jpg', alt_fr: 'Site 3', alt_en: 'Site 3', width: 'wide' },
].map(i => ({ ...i, src: `${base}assets/gallery/${encodeURIComponent(i.file)}`, category: 'ui' }));

const printItems = [
  { id: 14, file: 'background.jpg', alt_fr: 'Background', alt_en: 'Background', width: 'wide' },
  { id: 15, file: 'banniere 1.jpg', alt_fr: 'Bannière 1', alt_en: 'Banner 1', width: 'wide' },
  { id: 16, file: 'banniere 2.jpg', alt_fr: 'Bannière 2', alt_en: 'Banner 2', width: 'normal' },
  { id: 17, file: 'banniere 3.jpg', alt_fr: 'Bannière 3', alt_en: 'Banner 3', width: 'normal' },
  { id: 18, file: 'depliant 1.jpg', alt_fr: 'Dépliant 1', alt_en: 'Brochure 1', width: 'normal' },
  { id: 19, file: 'depliant 2.jpg', alt_fr: 'Dépliant 2', alt_en: 'Brochure 2', width: 'normal' },
  { id: 20, file: 'depliant 3.jpg', alt_fr: 'Dépliant 3', alt_en: 'Brochure 3', width: 'normal' },
  { id: 21, file: 'depliant 4.jpg', alt_fr: 'Dépliant 4', alt_en: 'Brochure 4', width: 'wide' },
  { id: 22, file: 'flyers.jpg', alt_fr: 'Flyer', alt_en: 'Flyer', width: 'normal' },
  { id: 23, file: 'flyers 1.jpg', alt_fr: 'Flyer 1', alt_en: 'Flyer 1', width: 'normal' },
  { id: 24, file: 'flyers 2.jpg', alt_fr: 'Flyer 2', alt_en: 'Flyer 2', width: 'wide' },
  { id: 25, file: 'flyers 3.jpg', alt_fr: 'Flyer 3', alt_en: 'Flyer 3', width: 'normal' },
  { id: 26, file: 'flyers 4.jpg', alt_fr: 'Flyer 4', alt_en: 'Flyer 4', width: 'normal' },
  { id: 27, file: 'flyers 5.jpg', alt_fr: 'Flyer 5', alt_en: 'Flyer 5', width: 'normal' },
  { id: 28, file: 'flyers 6.jpg', alt_fr: 'Flyer 6', alt_en: 'Flyer 6', width: 'normal' },
  { id: 29, file: 'flyers 7.jpg', alt_fr: 'Flyer 7', alt_en: 'Flyer 7', width: 'normal' },
  { id: 30, file: 'flyers 8.jpg', alt_fr: 'Flyer 8', alt_en: 'Flyer 8', width: 'wide' },
  { id: 31, file: 'flyers 9.jpg', alt_fr: 'Flyer 9', alt_en: 'Flyer 9', width: 'normal' },
  { id: 32, file: 'flyers 10.jpg', alt_fr: 'Flyer 10', alt_en: 'Flyer 10', width: 'normal' },
  { id: 33, file: 'flyers 11.jpg', alt_fr: 'Flyer 11', alt_en: 'Flyer 11', width: 'normal' },
  { id: 34, file: 'flyers 12.jpg', alt_fr: 'Flyer 12', alt_en: 'Flyer 12', width: 'wide' },
  { id: 35, file: 'flyers 13.jpg', alt_fr: 'Flyer 13', alt_en: 'Flyer 13', width: 'normal' },
  { id: 36, file: 'Packaging 1.jpg', alt_fr: 'Packaging 1', alt_en: 'Packaging 1', width: 'normal' },
  { id: 37, file: 'Packaging 2.jpg', alt_fr: 'Packaging 2', alt_en: 'Packaging 2', width: 'normal' },
  { id: 38, file: 'Packaging 3.jpg', alt_fr: 'Packaging 3', alt_en: 'Packaging 3', width: 'normal' },
  { id: 39, file: 'Packaging 4.jpg', alt_fr: 'Packaging 4', alt_en: 'Packaging 4', width: 'normal' },
  { id: 40, file: 'Social media post 1.jpg', alt_fr: 'Social Media Post 1', alt_en: 'Social Media Post 1', width: 'normal' },
  { id: 41, file: 'Social media post 2.jpg', alt_fr: 'Social Media Post 2', alt_en: 'Social Media Post 2', width: 'normal' },
  { id: 42, file: 'Social media post 3.jpg', alt_fr: 'Social Media Post 3', alt_en: 'Social Media Post 3', width: 'wide' },
  { id: 43, file: 'Social media post 4.jpg', alt_fr: 'Social Media Post 4', alt_en: 'Social Media Post 4', width: 'wide' },
  { id: 44, file: 'Social media post 5.jpg', alt_fr: 'Social Media Post 5', alt_en: 'Social Media Post 5', width: 'wide' },
  { id: 45, file: 'Social media post 6.jpg', alt_fr: 'Social Media Post 6', alt_en: 'Social Media Post 6', width: 'wide' },
  { id: 46, file: 'Social media post 7.jpg', alt_fr: 'Social Media Post 7', alt_en: 'Social Media Post 7', width: 'wide' },
  { id: 47, file: 'Social media post 8.jpg', alt_fr: 'Social Media Post 8', alt_en: 'Social Media Post 8', width: 'wide' },
  { id: 48, file: 'Social media post 9.jpg', alt_fr: 'Social Media Post 9', alt_en: 'Social Media Post 9', width: 'wide' },
  { id: 49, file: 'flyers 14.jpg', alt_fr: 'Flyers 14', alt_en: 'Flyers 14', width: 'normal' },
].map(i => ({ ...i, src: `${base}assets/gallery/${encodeURIComponent(i.file)}`, category: 'print' }));

export const galleryItems = [...brandItems, ...uiItems, ...printItems];
