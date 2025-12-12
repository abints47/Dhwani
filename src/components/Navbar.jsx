import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiUser, FiSearch, FiMenu, FiX } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import logo from '../assets/logo.png';
import '../styles/Navbar.css';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { getCartCount } = useCart();

    return (
        <motion.nav
            className="navbar"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container navbar-container">
                <Link to="/" className="logo">
                    <motion.img
                        src={logo}
                        alt="DHWANI"
                        className="navbar-logo-image"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    />
                </Link>

                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    <NavLink to="/" onClick={() => setMenuOpen(false)}>
                        <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>Home</motion.span>
                    </NavLink>
                    <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
                        <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>Shop</motion.span>
                    </NavLink>
                    <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                        <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>About</motion.span>
                    </NavLink>

                    <div className="mobile-actions">
                        <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                    </div>
                </div>

                <div className="nav-actions">
                    <motion.button
                        className="icon-btn"
                        aria-label="Search"
                        whileHover={{ scale: 1.1, rotate: 15 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <FiSearch />
                    </motion.button>
                    <Link to="/cart" aria-label="Cart">
                        <motion.div
                            className="icon-btn"
                            whileHover={{ scale: 1.1, rotate: -15 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <FiShoppingBag />
                            <span className="badge">{getCartCount()}</span>
                        </motion.div>
                    </Link>
                    <Link to="/login" aria-label="Login" className="desktop-only">
                        <motion.div
                            className="icon-btn"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <FiUser />
                        </motion.div>
                    </Link>
                    <button
                        className="icon-btn mobile-menu-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Menu"
                    >
                        {menuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
