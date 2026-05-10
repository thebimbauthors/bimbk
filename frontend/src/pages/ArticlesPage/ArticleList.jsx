/**
 * @fileoverview ArticleList - Main article listing page with categories and editorial section
 * @module pages/ArticlesPage
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../../context/LanguageContext';
import './ArticleList.css';


function ArticleList() {
    const [categories, setCategories] = useState([]);
    const [categoryArticles, setCategoryArticles] = useState({});
    const [editorialArticles, setEditorialArticles] = useState([]);
    const [recentArticles, setRecentArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const { t } = useLanguage();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const catRes = await axios.get('http://127.0.0.1:8000/api/categories/');
                const cats = catRes.data;

                const editorial = cats.find(cat => cat.name === 'Editorial');
                const otherCats = cats.filter(cat => cat.name !== 'Editorial');
                setCategories(otherCats);

                if (editorial) {
                    const editorialRes = await axios.get(`http://127.0.0.1:8000/api/articles/?category=${editorial.id}`);
                    setEditorialArticles(editorialRes.data.slice(0, 1));
                }

                const allRes = await axios.get('http://127.0.0.1:8000/api/articles/');
                setRecentArticles(allRes.data.slice(0, 5));

                const articlesMap = {};
                for (const cat of otherCats) {
                    const artRes = await axios.get(`http://127.0.0.1:8000/api/articles/?category=${cat.id}`);
                    articlesMap[cat.id] = artRes.data.slice(0, 3);
                }
                setCategoryArticles(articlesMap);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const getCategoryName = (name) => {
        const key = name.toLowerCase();
        return t(key) || name;
    };

    if (loading) return <div className="loading">{t('loading')}</div>;

    return (
        <div className="article-list-container">
            <div className="main-layout-area">

                <div className="top-widgets-row">
                    <div className="magazines-widget">
                        <div className="widget-header">Featured Articles</div>
                        <div className="magazines-grid">
                            {recentArticles.slice(0, 4).map(post => (
                                <Link to={`/article/${post.id}`} key={post.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', textDecoration: 'none', minWidth: '160px', width: '200px' }}>
                                    <img src={post.featured_image || post.image_url} alt={post.title} className="mag-cover" style={{ objectFit: 'cover' }} />
                                    <h4 style={{ color: 'var(--text-dark)', fontSize: '0.85rem', lineHeight: '1.4', margin: 0, fontFamily: 'Inter, sans-serif' }}>{post.title}</h4>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="events-widget">
                        <div className="widget-header">Events</div>
                        <div className="video-container">
                            <iframe width="100%" height="230" src="https://www.youtube.com/embed/jfKfPfyJRdk" title="Events Video" frameBorder="0" allowFullScreen></iframe>
                        </div>
                    </div>
                </div>

                <div className="aseema-main-block">
                    <div className="block-header">
                        <h2>बिम्ब</h2>
                        <p>National Security, Foreign Affairs &amp; Indian Culture</p>
                    </div>

                    <div className="block-content">
                        {editorialArticles.length > 0 && (
                            <section className="editorial-section">
                                <div className="editorial-header">
                                    <h3>{t('editorial')}</h3>
                                </div>
                                <div className="editorial-grid">
                                    {editorialArticles.map(article => (
                                        <div key={article.id} className="editorial-card aseema-card"
                                            style={{ backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.15) 100%), url(${article.featured_image || article.image_url})` }}>
                                            <div className="card-content">
                                                <h4>{article.title}</h4>
                                                <div className="meta">
                                                    <span className="date">{new Date(article.published_date).toLocaleDateString()}</span>
                                                </div>
                                                <Link to={`/article/${article.id}`} className="read-more">{t('read_more')}</Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        <div className="categories-mosaic">
                            {categories.map((category) => {
                                const articles = categoryArticles[category.id] || [];
                                if (articles.length === 0) return null;

                                return (
                                    <section key={category.id} className="category-section">
                                        <div className="category-header">
                                            <h3>{getCategoryName(category.name)}</h3>
                                            <Link to={`/category/${category.id}`} className="view-all">{t('view_all')}</Link>
                                        </div>
                                        <div className="grid">
                                            {articles.map(article => (
                                                <div key={article.id} className="card aseema-card"
                                                    style={{ backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.15) 100%), url(${article.featured_image || article.image_url})` }}>
                                                    <div className="card-content">
                                                        <h4>{article.title}</h4>
                                                        <div className="meta">
                                                            <span className="date">{new Date(article.published_date).toLocaleDateString()}</span>
                                                        </div>
                                                        <Link to={`/article/${article.id}`} className="read-more">{t('read_more')}</Link>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                );
                            })}
                        </div>
                    </div>
                </div>

            </div>

            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-widget">
                    <div className="sidebar-widget-header">Latest Articles</div>
                    <div className="sidebar-posts-list">
                        {recentArticles.map(post => (
                            <Link to={`/article/${post.id}`} key={post.id} className="sidebar-post-item">
                                <div className="sidebar-thumb" style={{ backgroundImage: `url(${post.featured_image || post.image_url})` }}></div>
                                <div>
                                    <div className="sidebar-post-title">{post.title}</div>
                                    <div className="sidebar-post-meta">{new Date(post.published_date).toLocaleDateString()}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="sidebar-subscribe-widget">
                    <h4>Stay Informed</h4>
                    <p>Subscribe to get the latest articles, magazines and events delivered to you.</p>
                    <Link to="/subscribe" className="sidebar-subscribe-btn">Subscribe Now</Link>
                </div>
            </aside>
        </div>
    );
}

export default ArticleList;
