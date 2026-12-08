// lib/artworks.ts
export interface Artwork {
  id: string;
  title: string;
  src: string;
  category?: string;
  year?: string;
  featured?: boolean; // Đặt true nếu muốn tranh hiển thị khổ lớn tràn 2 cột (như bức thứ 3 trong mẫu)
}

export const bannerSlides: Artwork[] = [
  {
    id: 'banner-1',
    title: 'Featured Illustration — BG',
    src: '/BG.jpg',
    category: 'Illustration',
    year: '2026',
  },
  {
    id: 'banner-2',
    title: 'Character Concept — Thien Lam',
    src: '/thienlam.png',
    category: 'Character Design',
    year: '2026',
  },
];

export const artworks: Artwork[] = [
  {
    id: 'art-1',
    title: 'Original Illustration: Light Persona',
    src: '/avatablue.jpg',
    category: 'Character Art',
    year: '2026',
  },
  {
    id: 'art-2',
    title: 'Original Illustration: Dark Persona',
    src: '/avatabluedark.png',
    category: 'Character Art',
    year: '2026',
  },
  {
    id: 'art-3',
    title: 'Key Visual: Landscape & Atmosphere',
    src: '/BG.jpg',
    category: 'Key Visual',
    year: '2026',
    featured: true, // Hiển thị khổ rộng nổi bật giống bức dưới cùng trong ảnh mẫu
  },
  {
    id: 'art-4',
    title: 'Character Sheet & Portrait',
    src: '/thienlam.png',
    category: 'Portrait',
    year: '2026',
  },
];