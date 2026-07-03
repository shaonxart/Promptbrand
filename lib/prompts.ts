import {
  Award,
  Badge,
  Box,
  Coffee,
  CreditCard,
  Gem,
  Layers,
  Megaphone,
  Palette,
  Share2,
  Sparkles,
  Store,
  type LucideIcon,
} from 'lucide-react'

export type Category = {
  name: string
  count: number
  icon: LucideIcon
}

export const categories: Category[] = [
  { name: 'Logo Presentation', count: 458, icon: Palette },
  { name: 'Brand Identity', count: 312, icon: Sparkles },
  { name: 'Business Card', count: 128, icon: CreditCard },
  { name: 'Packaging', count: 176, icon: Box },
  { name: 'Coffee Cup', count: 94, icon: Coffee },
  { name: 'Billboard', count: 87, icon: Megaphone },
  { name: 'Storefront', count: 63, icon: Store },
  { name: 'Luxury Branding', count: 214, icon: Gem },
  { name: 'Glass Logo', count: 76, icon: Layers },
  { name: 'Gold Logo', count: 118, icon: Award },
  { name: 'Embossed Logo', count: 92, icon: Badge },
  { name: 'Social Media', count: 341, icon: Share2 },
]

export type Prompt = {
  id: string
  title: string
  description: string
  category: string
  model: string
  image?: string
}

export const featuredPrompts: Prompt[] = [
  {
    id: 'logo-presentation-card',
    title: 'Minimal Logo Presentation',
    description: 'Clean embossed monogram on a matte studio card.',
    category: 'Logo Presentation',
    model: 'Midjourney',
    image: '/prompts/logo-presentation.png',
  },
  {
    id: 'kraft-coffee-cup',
    title: 'Kraft Coffee Cup Branding',
    description: 'Modern logo mockup on a recyclable paper cup.',
    category: 'Coffee Cup',
    model: 'Flux',
    image: '/prompts/coffee-cup.png',
  },
  {
    id: 'stacked-business-card',
    title: 'Stacked Business Cards',
    description: 'Premium white cards with soft studio shadows.',
    category: 'Business Card',
    model: 'GPT Image',
    image: '/prompts/business-card.png',
  },
  {
    id: 'matte-packaging-box',
    title: 'Matte Packaging Box',
    description: 'Sustainable cardboard box with clean branding.',
    category: 'Packaging',
    model: 'Nano Banana',
    image: '/prompts/packaging.png',
  },
  {
    id: 'urban-billboard',
    title: 'Urban Billboard Ad',
    description: 'Bold brand logo on a modern city building.',
    category: 'Billboard',
    model: 'Midjourney',
    image: '/prompts/billboard.png',
  },
  {
    id: 'gold-foil-emblem',
    title: 'Gold Foil Luxury Emblem',
    description: 'Elegant gold logo embossed on dark paper.',
    category: 'Luxury Branding',
    model: 'Flux',
    image: '/prompts/luxury-gold.png',
  },
]

export const latestPrompts: Prompt[] = [
  {
    id: 'glass-3d-logo',
    title: 'Frosted Glass 3D Logo',
    description: 'Translucent glass logo with subtle refraction.',
    category: 'Glass Logo',
    model: 'GPT Image',
    image: '/prompts/glass-logo.png',
  },
  {
    id: 'embossed-brand-mark',
    title: 'Embossed Brand Mark',
    description: 'Deep-pressed logo on textured premium stock.',
    category: 'Embossed Logo',
    model: 'Midjourney',
    image: '/prompts/embossed-mark.png',
  },
  {
    id: 'social-carousel-kit',
    title: 'Social Media Carousel Kit',
    description: 'Cohesive branded slides for launch posts.',
    category: 'Social Media',
    model: 'Nano Banana',
    image: '/prompts/social-carousel.png',
  },
  {
    id: 'boutique-storefront',
    title: 'Boutique Storefront Sign',
    description: 'Minimal signage on a modern shop facade.',
    category: 'Storefront',
    model: 'Flux',
    image: '/prompts/storefront.png',
  },
  {
    id: 'identity-system',
    title: 'Full Brand Identity System',
    description: 'Logo, palette, and typography in one frame.',
    category: 'Brand Identity',
    model: 'GPT Image',
    image: '/prompts/identity-system.png',
  },
  {
    id: 'gold-monogram',
    title: 'Gold Monogram Stamp',
    description: 'Refined metallic monogram for luxury labels.',
    category: 'Gold Logo',
    model: 'Midjourney',
    image: '/prompts/gold-monogram.png',
  },
  {
    id: 'product-hero-shot',
    title: 'Product Hero Shot',
    description: 'Studio-lit packaging on a seamless backdrop.',
    category: 'Packaging',
    model: 'Flux',
    image: '/prompts/product-hero.png',
  },
  {
    id: 'palette-mood-board',
    title: 'Brand Palette Mood Board',
    description: 'Curated color story for a new brand launch.',
    category: 'Brand Identity',
    model: 'Nano Banana',
    image: '/prompts/mood-board.png',
  },
]

export const promptText: Record<string, string> = {
  'logo-presentation-card':
    'A minimal premium brand logo presentation, a clean abstract monogram embossed on a soft matte card resting on a neutral light gray studio surface, soft natural shadows, professional product photography, lots of negative space, high-end minimalist aesthetic --ar 4:3',
  'kraft-coffee-cup':
    'A minimal branding mockup of a plain kraft paper coffee cup with a simple modern logo, clean neutral background, soft daylight, professional product photography, premium minimalist aesthetic, generous negative space --ar 4:3',
  'stacked-business-card':
    'A minimal premium business card mockup, two clean white cards stacked on a soft neutral gray surface with a subtle shadow, modern typography, professional product photography, high-end minimalist aesthetic --ar 4:3',
  'matte-packaging-box':
    'A minimal product packaging mockup, a clean matte cardboard box with simple modern branding on a light neutral background, soft studio shadows, professional product photography, premium minimalist aesthetic --ar 4:3',
  'urban-billboard':
    'A minimal clean billboard mockup on a modern city building exterior featuring a simple bold brand logo, bright daylight, professional architectural photography, muted neutral tones, generous negative space --ar 4:3',
  'gold-foil-emblem':
    'A minimal luxury gold foil logo emblem embossed on dark matte premium paper, elegant subtle lighting, professional product photography, high-end minimalist aesthetic, lots of negative space --ar 4:3',
  'glass-3d-logo':
    'A frosted translucent 3D glass logo with subtle refraction and soft caustics, floating on a clean neutral background, studio lighting, premium minimalist product render --ar 4:3',
  'embossed-brand-mark':
    'A deep-pressed embossed logo on textured premium paper stock, raking side light to reveal depth, macro product photography, minimalist neutral palette --ar 4:3',
  'social-carousel-kit':
    'A cohesive branded social media carousel set, minimal layouts with consistent typography and a single accent color, clean modern editorial design, flat lay presentation --ar 4:5',
  'boutique-storefront':
    'A minimal boutique storefront sign on a modern shop facade, clean signage with a simple wordmark, soft daylight, architectural photography, muted neutral tones --ar 4:3',
  'identity-system':
    'A full brand identity system laid out in one frame: logo, color palette swatches, and typography specimen, clean editorial grid, minimalist neutral background --ar 4:3',
  'gold-monogram':
    'A refined gold metallic monogram stamp for a luxury label, embossed on cream paper, elegant lighting, macro product photography, minimalist composition --ar 4:3',
  'product-hero-shot':
    'A studio-lit product packaging hero shot on a seamless neutral backdrop, soft gradient lighting, professional commercial photography, minimalist and premium --ar 4:3',
  'palette-mood-board':
    'A curated brand palette mood board with color swatches, texture samples, and typographic accents, clean flat lay, minimalist neutral surface, editorial styling --ar 4:3',
}
