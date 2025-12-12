import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import '../styles/Home.css';

const Home = () => {
    // Mock data - normally fetched from API
    const featuredProducts = [
        {
            id: 1,
            name: 'Midnight Velvet Blazer',
            price: 129.99,
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop'
        },
        {
            id: 2,
            name: 'Urban Street Jacket',
            price: 89.99,
            image: 'https://images.unsplash.com/photo-1551028919-ac66c5f8b63b?q=80&w=1888&auto=format&fit=crop'
        },
        {
            id: 3,
            name: 'Golden Hour Dress',
            price: 149.99,
            image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1983&auto=format&fit=crop'
        },
        {
            id: 4,
            name: 'Essential Noir Tee',
            price: 39.99,
            image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1887&auto=format&fit=crop'
        }
    ];

    return (
        <div className="home-page">
            <Hero />

            <section className="section-padding container">
                <div className="section-header">
                    <h2 className="section-title">New Arrivals</h2>
                    <p className="section-subtitle">Discover the latest trends from our collection</p>
                </div>

                <div className="products-grid">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            <section className="banner-section">
                <div className="banner-content">
                    <h2>Elevate Your Style</h2>
                    <p>Join the movement of conscious fashion.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
