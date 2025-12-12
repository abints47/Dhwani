import React from 'react';
import { FiShoppingBag, FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    // Animation variants
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            className="product-card"
            variants={cardVariants}
            whileHover={{ y: -10, boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <div className="product-image-wrapper">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                />
                <div className="product-actions">
                    <motion.button
                        className="card-action-btn"
                        aria-label="Add to cart"
                        onClick={() => addToCart(product)}
                        whileHover={{ scale: 1.1, backgroundColor: "#333", color: "#fff" }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <FiShoppingBag />
                    </motion.button>
                    <motion.button
                        className="card-action-btn"
                        aria-label="Add to wishlist"
                        whileHover={{ scale: 1.1, backgroundColor: "#333", color: "#fff" }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <FiHeart />
                    </motion.button>
                </div>
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price}</p>
            </div>
        </motion.div>
    );
};

export default ProductCard;
