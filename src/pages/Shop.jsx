import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import '../styles/Shop.css';

const Shop = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    // Import local images
    const productImages = import.meta.glob('../assets/products/*.jpg', { eager: true, import: 'default' });

    const getProductImage = (id) => {
        return productImages[`../assets/products/${id}.jpg`];
    };

    // Extended mock data
    const products = [
        // Men's Collection
        { id: 1, name: 'Midnight Velvet Blazer', price: 129.99, category: 'men', image: getProductImage(1) },
        { id: 2, name: 'Urban Street Jacket', price: 89.99, category: 'men', image: getProductImage(2) },
        { id: 4, name: 'Essential Noir Tee', price: 39.99, category: 'men', image: getProductImage(4) },
        { id: 8, name: 'Slim Fit Chinos', price: 79.99, category: 'men', image: getProductImage(8) },

        // Accessories
        { id: 5, name: 'Classic Silk Scarf', price: 49.99, category: 'accessories', image: getProductImage(5) },
        { id: 6, name: 'Leather Crossbody', price: 199.99, category: 'accessories', image: getProductImage(6) },

        // Women's Collection (Expanded)
        { id: 3, name: 'Golden Hour Dress', price: 149.99, category: 'women', image: getProductImage(3) },
        { id: 7, name: 'Summer Breeze Top', price: 59.99, category: 'women', image: getProductImage(7) },
        { id: 9, name: 'Boho Chic Maxi', price: 119.99, category: 'women', image: getProductImage(9) },
        { id: 10, name: 'Everyday Denim Jacket', price: 79.99, category: 'women', image: getProductImage(10) },
        { id: 11, name: 'Soft Knit Sweater', price: 65.00, category: 'women', image: getProductImage(11) },
        { id: 12, name: 'Flowy Floral Skirt', price: 54.99, category: 'women', image: getProductImage(12) },
        { id: 13, name: 'Casual White Tee', price: 34.99, category: 'women', image: getProductImage(13) },
        { id: 14, name: 'Elegant Evening Gown', price: 299.99, category: 'women', image: getProductImage(14) },
        { id: 15, name: 'Urban Cargo Pants', price: 85.00, category: 'women', image: getProductImage(15) },
        { id: 16, name: 'Cozy Oversized Hoodie', price: 69.99, category: 'women', image: getProductImage(16) },
        { id: 17, name: 'Satin Slip Dress', price: 95.00, category: 'women', image: getProductImage(17) },
        { id: 18, name: 'Minimalist Linen Shirt', price: 55.00, category: 'women', image: getProductImage(18) },
        { id: 19, name: 'Vintage High-Waist Jeans', price: 78.00, category: 'women', image: getProductImage(19) },
        { id: 20, name: 'Modern Trench Coat', price: 210.00, category: 'women', image: getProductImage(20) },

        // More Women's Styles
        { id: 21, name: 'Pleated Midi Skirt', price: 65.00, category: 'women', image: getProductImage(21) },
        { id: 22, name: 'Oversized Denim Shirt', price: 55.00, category: 'women', image: getProductImage(22) },
        { id: 23, name: 'Ribbed Tank Top', price: 25.00, category: 'women', image: getProductImage(23) },
        { id: 24, name: 'High-Neck Bodysuit', price: 35.00, category: 'women', image: getProductImage(24) },
        { id: 25, name: 'Wide-Leg Trousers', price: 75.00, category: 'women', image: getProductImage(25) },
        { id: 26, name: 'Chunky Knit Cardigan', price: 85.00, category: 'women', image: getProductImage(26) },
        { id: 27, name: 'Floral Wrap Dress', price: 95.00, category: 'women', image: getProductImage(27) },
        { id: 28, name: 'Faux Leather Leggings', price: 45.00, category: 'women', image: getProductImage(28) },
        { id: 29, name: 'Cropped Puffer Jacket', price: 110.00, category: 'women', image: getProductImage(29) },
        { id: 30, name: 'Silk Blouse', price: 88.00, category: 'women', image: getProductImage(30) },
        { id: 31, name: 'Athleisure Leggings', price: 42.00, category: 'women', image: getProductImage(31) },
        { id: 32, name: 'Boyfriend Blazer', price: 98.00, category: 'women', image: getProductImage(32) },
        { id: 33, name: 'Printed Jumpsuit', price: 105.00, category: 'women', image: getProductImage(33) },
        { id: 34, name: 'Off-Shoulder Top', price: 48.00, category: 'women', image: getProductImage(34) },
    ];

    const filteredProducts = activeCategory === 'all'
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="shop-page container section-padding">
            <div className="shop-header">
                <h1>Shop Collection</h1>
                <div className="category-filters">
                    {['all', 'men', 'women', 'accessories'].map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <motion.div
                className="products-grid"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.1
                        }
                    }
                }}
            >
                {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </motion.div>
        </div>
    );
};

export default Shop;
