import { ProductCategory, IProductSize } from '../models/Product';

export interface SeedProduct {
  legacyId: number;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image: string;
  sizes: IProductSize[];
  featured: boolean;
}

const APPAREL_SIZES: IProductSize[] = [
  { size: 'S', stock: 8 },
  { size: 'M', stock: 12 },
  { size: 'L', stock: 10 },
  { size: 'XL', stock: 6 }
];

const ONE_SIZE: IProductSize[] = [{ size: 'One Size', stock: 15 }];

export const CATALOG_SEED: SeedProduct[] = [
  // Men's Collection
  {
    legacyId: 1,
    name: 'Midnight Velvet Blazer',
    description: 'Tailored evening blazer crafted in plush midnight velvet with satin peak lapels.',
    price: 4999,
    category: 'men',
    image: 'assets/images/products/1.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: true
  },
  {
    legacyId: 2,
    name: 'Urban Street Jacket',
    description: 'Structured cotton-twill utility jacket designed for crisp layering and everyday wear.',
    price: 3499,
    category: 'men',
    image: 'assets/images/products/2.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: true
  },
  {
    legacyId: 4,
    name: 'Essential Noir Tee',
    description: 'Heavyweight 240 GSM combed cotton crew-neck tee with a clean relaxed drape.',
    price: 1299,
    category: 'men',
    image: 'assets/images/products/4.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: true
  },
  {
    legacyId: 8,
    name: 'Slim Fit Chinos',
    description: 'Stretch-cotton tapered chinos offering tailored polish with all-day comfort.',
    price: 2499,
    category: 'men',
    image: 'assets/images/products/8.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },

  // Accessories
  {
    legacyId: 5,
    name: 'Classic Silk Scarf',
    description: 'Lightweight mulberry silk scarf finished with hand-rolled edges.',
    price: 1499,
    category: 'accessories',
    image: 'assets/images/products/5.jpg',
    sizes: ONE_SIZE.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 6,
    name: 'Leather Crossbody',
    description: 'Minimalist pebbled leather crossbody bag with brushed gold hardware and adjustable strap.',
    price: 3999,
    category: 'accessories',
    image: 'assets/images/products/6.jpg',
    sizes: ONE_SIZE.map((s) => ({ ...s })),
    featured: false
  },

  // Women's Collection
  {
    legacyId: 3,
    name: 'Golden Hour Dress',
    description: 'Fluid midi silhouette in warm satin finish designed to move effortlessly from day to dusk.',
    price: 4599,
    category: 'women',
    image: 'assets/images/products/3.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: true
  },
  {
    legacyId: 7,
    name: 'Summer Breeze Top',
    description: 'Breathable cotton-poplin blouse with soft gathers and relaxed sleeves.',
    price: 1799,
    category: 'women',
    image: 'assets/images/products/7.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 9,
    name: 'Boho Chic Maxi',
    description: 'Floor-grazing tiered maxi dress with airy drape and delicate neckline detailing.',
    price: 3899,
    category: 'women',
    image: 'assets/images/products/9.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 10,
    name: 'Everyday Denim Jacket',
    description: 'Classic washed indigo denim jacket with subtle distressed seams and metal shank buttons.',
    price: 3299,
    category: 'women',
    image: 'assets/images/products/10.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 11,
    name: 'Soft Knit Sweater',
    description: 'Cozy fine-gauge rib knit pullover with dropped shoulders.',
    price: 2299,
    category: 'women',
    image: 'assets/images/products/11.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 12,
    name: 'Flowy Floral Skirt',
    description: 'High-waisted A-line skirt in lightweight printed viscose.',
    price: 1999,
    category: 'women',
    image: 'assets/images/products/12.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 13,
    name: 'Casual White Tee',
    description: 'Crisp organic cotton jersey tee tailored for effortless everyday pairing.',
    price: 999,
    category: 'women',
    image: 'assets/images/products/13.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 14,
    name: 'Elegant Evening Gown',
    description: 'Sculpted floor-length evening gown crafted for formal occasions.',
    price: 7999,
    category: 'women',
    image: 'assets/images/products/14.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 15,
    name: 'Urban Cargo Pants',
    description: 'High-rise relaxed cargo trousers with utility pockets and clean ankle cuffs.',
    price: 2799,
    category: 'women',
    image: 'assets/images/products/15.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 16,
    name: 'Cozy Oversized Hoodie',
    description: 'Brushed French terry hoodie with structured hood and kangaroo pocket.',
    price: 2499,
    category: 'women',
    image: 'assets/images/products/16.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 17,
    name: 'Satin Slip Dress',
    description: 'Bias-cut lustrous satin slip dress with delicate adjustable straps.',
    price: 3599,
    category: 'women',
    image: 'assets/images/products/17.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 18,
    name: 'Minimalist Linen Shirt',
    description: 'Airy European-flax linen button-down with a clean tailored collar.',
    price: 1899,
    category: 'women',
    image: 'assets/images/products/18.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 19,
    name: 'Vintage High-Waist Jeans',
    description: 'Rigid-look comfort-stretch straight denim in a timeless vintage wash.',
    price: 2699,
    category: 'women',
    image: 'assets/images/products/19.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 20,
    name: 'Modern Trench Coat',
    description: 'Double-breasted water-resistant gabardine trench with belted waist.',
    price: 6499,
    category: 'women',
    image: 'assets/images/products/20.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 21,
    name: 'Pleated Midi Skirt',
    description: 'Sunburst-pleated crepe midi skirt with concealed elastic waistband.',
    price: 2199,
    category: 'women',
    image: 'assets/images/products/21.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 22,
    name: 'Oversized Denim Shirt',
    description: 'Soft chambray denim shirt styled for layered or tucked-in looks.',
    price: 2099,
    category: 'women',
    image: 'assets/images/products/22.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 23,
    name: 'Ribbed Tank Top',
    description: 'Contoured micro-ribbed cotton tank built for layering or solo wear.',
    price: 899,
    category: 'women',
    image: 'assets/images/products/23.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 24,
    name: 'High-Neck Bodysuit',
    description: 'Smooth stretch-modal mock-neck bodysuit with sleek matte finish.',
    price: 1599,
    category: 'women',
    image: 'assets/images/products/24.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 25,
    name: 'Wide-Leg Trousers',
    description: 'Tailored high-waisted wide-leg trousers with sharp front pleats.',
    price: 2599,
    category: 'women',
    image: 'assets/images/products/25.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 26,
    name: 'Chunky Knit Cardigan',
    description: 'Textured open-front cardigan knitted in soft wool-blend yarn.',
    price: 2899,
    category: 'women',
    image: 'assets/images/products/26.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 27,
    name: 'Floral Wrap Dress',
    description: 'Flattering V-neck wrap dress with tie waist and flutter cuffs.',
    price: 3399,
    category: 'women',
    image: 'assets/images/products/27.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 28,
    name: 'Faux Leather Leggings',
    description: 'Supple matte faux-leather leggings with supportive high waistband.',
    price: 1899,
    category: 'women',
    image: 'assets/images/products/28.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 29,
    name: 'Cropped Puffer Jacket',
    description: 'Lightweight insulated cropped puffer jacket with stand collar.',
    price: 4299,
    category: 'women',
    image: 'assets/images/products/29.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 30,
    name: 'Silk Blouse',
    description: 'Draped silk-crepe blouse with concealed placket and French cuffs.',
    price: 2999,
    category: 'women',
    image: 'assets/images/products/30.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 31,
    name: 'Athleisure Leggings',
    description: 'Four-way stretch sculpted leggings with breathable moisture-wicking finish.',
    price: 1499,
    category: 'women',
    image: 'assets/images/products/31.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 32,
    name: 'Boyfriend Blazer',
    description: 'Relaxed single-breasted blazer with structured shoulders and welt pockets.',
    price: 4499,
    category: 'women',
    image: 'assets/images/products/32.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 33,
    name: 'Printed Jumpsuit',
    description: 'Wide-leg belted jumpsuit in signature modern botanical print.',
    price: 3799,
    category: 'women',
    image: 'assets/images/products/33.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  },
  {
    legacyId: 34,
    name: 'Off-Shoulder Top',
    description: 'Soft jersey off-shoulder top with clean folded neckline.',
    price: 1699,
    category: 'women',
    image: 'assets/images/products/34.jpg',
    sizes: APPAREL_SIZES.map((s) => ({ ...s })),
    featured: false
  }
];
