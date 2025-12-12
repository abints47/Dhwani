import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';
import logo from '../assets/logo.png';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <motion.footer
            className="footer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
        >
            <div className="container footer-container">
                <div className="footer-col">
                    <Link to="/" className="footer-logo-link">
                        <img src={logo} alt="DHWANI" className="footer-logo-image" />
                    </Link>
                    <p className="footer-desc">
                        Redefining modern fashion with elegance and style.
                        Quality fabrics for the contemporary soul.
                    </p>
                    <div className="social-links">
                        <motion.a whileHover={{ y: -5, color: "#eebb4d" }} href="#" aria-label="Facebook"><FiFacebook /></motion.a>
                        <motion.a whileHover={{ y: -5, color: "#eebb4d" }} href="#" aria-label="Instagram"><FiInstagram /></motion.a>
                        <motion.a whileHover={{ y: -5, color: "#eebb4d" }} href="#" aria-label="Twitter"><FiTwitter /></motion.a>
                        <motion.a whileHover={{ y: -5, color: "#eebb4d" }} href="https://www.youtube.com/@dhwanithecreativespace6020" target="_blank" rel="noopener noreferrer" aria-label="Youtube"><FiYoutube /></motion.a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4>Shop</h4>
                    <ul>
                        <li><Link to="/shop">New Arrivals</Link></li>
                        <li><Link to="/shop?cat=men">Men</Link></li>
                        <li><Link to="/shop?cat=women">Women</Link></li>
                        <li><Link to="/shop?cat=accessories">Accessories</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Support</h4>
                    <ul>
                        <li><Link to="/contact">Contact Us</Link></li>
                        <li><Link to="/faq">FAQs</Link></li>
                        <li><Link to="/shipping">Shipping & Returns</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Newsletter</h4>
                    <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
                    <form className="newsletter-form">
                        <input type="email" placeholder="Enter your email" />
                        <motion.button
                            type="submit"
                            className="btn btn-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Subscribe
                        </motion.button>
                    </form>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Dhwani. All rights reserved.</p>
                <p className="footer-credit">
                    Promoted by <a href="https://www.youtube.com/@dhwanithecreativespace6020" target="_blank" rel="noopener noreferrer" className="credit-link">Dhwani The Creative Space</a>
                </p>
            </div>
        </motion.footer>
    );
};

export default Footer;
