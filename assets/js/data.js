const ASSET_BASE = window.location.pathname.replace(/\\/g, '/').includes('/pages/') ? '../' : '';

const PRODUCTS = [
  // Men's Collection
  { id: 1, name: 'Midnight Velvet Blazer', price: 129.99, category: 'men', image: ASSET_BASE + 'assets/images/products/1.jpg' },
  { id: 2, name: 'Urban Street Jacket', price: 89.99, category: 'men', image: ASSET_BASE + 'assets/images/products/2.jpg' },
  { id: 4, name: 'Essential Noir Tee', price: 39.99, category: 'men', image: ASSET_BASE + 'assets/images/products/4.jpg' },
  { id: 8, name: 'Slim Fit Chinos', price: 79.99, category: 'men', image: ASSET_BASE + 'assets/images/products/8.jpg' },

  // Accessories
  { id: 5, name: 'Classic Silk Scarf', price: 49.99, category: 'accessories', image: ASSET_BASE + 'assets/images/products/5.jpg' },
  { id: 6, name: 'Leather Crossbody', price: 199.99, category: 'accessories', image: ASSET_BASE + 'assets/images/products/6.jpg' },

  // Women's Collection
  { id: 3, name: 'Golden Hour Dress', price: 149.99, category: 'women', image: ASSET_BASE + 'assets/images/products/3.jpg' },
  { id: 7, name: 'Summer Breeze Top', price: 59.99, category: 'women', image: ASSET_BASE + 'assets/images/products/7.jpg' },
  { id: 9, name: 'Boho Chic Maxi', price: 119.99, category: 'women', image: ASSET_BASE + 'assets/images/products/9.jpg' },
  { id: 10, name: 'Everyday Denim Jacket', price: 79.99, category: 'women', image: ASSET_BASE + 'assets/images/products/10.jpg' },
  { id: 11, name: 'Soft Knit Sweater', price: 65.00, category: 'women', image: ASSET_BASE + 'assets/images/products/11.jpg' },
  { id: 12, name: 'Flowy Floral Skirt', price: 54.99, category: 'women', image: ASSET_BASE + 'assets/images/products/12.jpg' },
  { id: 13, name: 'Casual White Tee', price: 34.99, category: 'women', image: ASSET_BASE + 'assets/images/products/13.jpg' },
  { id: 14, name: 'Elegant Evening Gown', price: 299.99, category: 'women', image: ASSET_BASE + 'assets/images/products/14.jpg' },
  { id: 15, name: 'Urban Cargo Pants', price: 85.00, category: 'women', image: ASSET_BASE + 'assets/images/products/15.jpg' },
  { id: 16, name: 'Cozy Oversized Hoodie', price: 69.99, category: 'women', image: ASSET_BASE + 'assets/images/products/16.jpg' },
  { id: 17, name: 'Satin Slip Dress', price: 95.00, category: 'women', image: ASSET_BASE + 'assets/images/products/17.jpg' },
  { id: 18, name: 'Minimalist Linen Shirt', price: 55.00, category: 'women', image: ASSET_BASE + 'assets/images/products/18.jpg' },
  { id: 19, name: 'Vintage High-Waist Jeans', price: 78.00, category: 'women', image: ASSET_BASE + 'assets/images/products/19.jpg' },
  { id: 20, name: 'Modern Trench Coat', price: 210.00, category: 'women', image: ASSET_BASE + 'assets/images/products/20.jpg' },
  { id: 21, name: 'Pleated Midi Skirt', price: 65.00, category: 'women', image: ASSET_BASE + 'assets/images/products/21.jpg' },
  { id: 22, name: 'Oversized Denim Shirt', price: 55.00, category: 'women', image: ASSET_BASE + 'assets/images/products/22.jpg' },
  { id: 23, name: 'Ribbed Tank Top', price: 25.00, category: 'women', image: ASSET_BASE + 'assets/images/products/23.jpg' },
  { id: 24, name: 'High-Neck Bodysuit', price: 35.00, category: 'women', image: ASSET_BASE + 'assets/images/products/24.jpg' },
  { id: 25, name: 'Wide-Leg Trousers', price: 75.00, category: 'women', image: ASSET_BASE + 'assets/images/products/25.jpg' },
  { id: 26, name: 'Chunky Knit Cardigan', price: 85.00, category: 'women', image: ASSET_BASE + 'assets/images/products/26.jpg' },
  { id: 27, name: 'Floral Wrap Dress', price: 95.00, category: 'women', image: ASSET_BASE + 'assets/images/products/27.jpg' },
  { id: 28, name: 'Faux Leather Leggings', price: 45.00, category: 'women', image: ASSET_BASE + 'assets/images/products/28.jpg' },
  { id: 29, name: 'Cropped Puffer Jacket', price: 110.00, category: 'women', image: ASSET_BASE + 'assets/images/products/29.jpg' },
  { id: 30, name: 'Silk Blouse', price: 88.00, category: 'women', image: ASSET_BASE + 'assets/images/products/30.jpg' },
  { id: 31, name: 'Athleisure Leggings', price: 42.00, category: 'women', image: ASSET_BASE + 'assets/images/products/31.jpg' },
  { id: 32, name: 'Boyfriend Blazer', price: 98.00, category: 'women', image: ASSET_BASE + 'assets/images/products/32.jpg' },
  { id: 33, name: 'Printed Jumpsuit', price: 105.00, category: 'women', image: ASSET_BASE + 'assets/images/products/33.jpg' },
  { id: 34, name: 'Off-Shoulder Top', price: 48.00, category: 'women', image: ASSET_BASE + 'assets/images/products/34.jpg' }
];

const FEATURED_PRODUCTS = [
  { id: 1, name: 'Midnight Velvet Blazer', price: 129.99, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop' },
  { id: 2, name: 'Urban Street Jacket', price: 89.99, image: 'https://images.unsplash.com/photo-1551028919-ac66c5f8b63b?q=80&w=1888&auto=format&fit=crop' },
  { id: 3, name: 'Golden Hour Dress', price: 149.99, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop' },
  { id: 4, name: 'Essential Noir Tee', price: 39.99, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1887&auto=format&fit=crop' }
];


