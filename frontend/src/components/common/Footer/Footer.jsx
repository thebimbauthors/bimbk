import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Footer.css';

function Footer() {
    const [categories, setCategories] = useState([]);
    const [popularPosts, setPopularPosts] = useState([]);

    useEffect(() => {
        const fetchFooterData = async () => {
            try {
                const catRes = await axios.get('http://127.0.0.1:8000/api/categories/');
                const mockCounts = [369, 325, 174, 103, 73, 32, 24, 6];
                const processedCats = catRes.data.map((cat, index) => ({
                    ...cat, count: mockCounts[index % mockCounts.length]
                }));
                setCategories(processedCats.slice(0, 6));

                const artRes = await axios.get('http://127.0.0.1:8000/api/articles/');
                setPopularPosts(artRes.data.slice(0, 3));
            } catch (err) {
                console.error(err);
            }
        };
        fetchFooterData();
    }, []);

    return (
        <footer className="footer-aseema">
            <div className="footer-top-columns">
                <div className="footer-col brand-col">
                    <div className="footer-logo-container">
                        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', fontWeight: 700, color: 'white', letterSpacing: '3px' }}>बिम्ब</span>
                        <span style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', letterSpacing: '2px', marginTop: '4px', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase' }}>प्रकाशन</span>
                    </div>
                    <div className="footer-socials">
                        <a href="#facebook" className="f-social">f</a>
                        <a href="#instagram" className="f-social">in</a>
                        <a href="#twitter" className="f-social">X</a>
                    </div>
                </div>

                <div className="footer-col posts-col">
                    <h3 className="footer-heading">POPULAR POSTS</h3>
                    <div className="popular-posts-list">
                        {popularPosts.map(post => (
                            <div key={post.id} className="footer-post-item">
                                <div className="post-thumb" style={{ backgroundImage: `url(${post.featured_image || post.image_url})` }}></div>
                                <div className="post-info">
                                    <Link to={`/article/${post.id}`}><h4>{post.title}</h4></Link>
                                    <span className="post-meta">{post.category?.name?.toUpperCase()} {new Date(post.published_date).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="footer-col cats-col">
                    <h3 className="footer-heading">POPULAR CATEGORY</h3>
                    <ul className="footer-cat-list">
                        {categories.map(cat => (
                            <li key={cat.id}>
                                <Link to={`/category/${cat.id}`}>{cat.name}</Link>
                                <span>{cat.count}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="footer-bottom-bar">
                <div className="footer-bottom-content">
                    <p className="copyright-text">© Copyright 2024 - Bimb | RNI No.: 61746/94</p>
                    <div className="footer-bottom-links">
                        <Link to="/contact">Contact</Link>
                        <a href="#return">Return & Refund</a>
                        <a href="#shipping">Shipping & Cancellation</a>
                        <a href="#privacy">Privacy Policy</a>
                        <a href="#terms">Terms & Conditions</a>
                        <Link to="/about">About</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
