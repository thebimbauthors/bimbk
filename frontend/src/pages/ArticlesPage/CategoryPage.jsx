import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './ArticleList.css'; // Reuse existing styles

function CategoryPage() {
    const { id } = useParams();
    const [category, setCategory] = useState(null);
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch category details
                const catRes = await axios.get(`http://127.0.0.1:8000/api/categories/${id}/`);
                setCategory(catRes.data);

                // Fetch articles for this category
                const artRes = await axios.get(`http://127.0.0.1:8000/api/articles/?category=${id}`);
                setArticles(artRes.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) return <div className="loading">Loading...</div>;
    if (!category) return <div className="error">Category not found</div>;

    return (
        <div className="article-list">
            <h1>{category.name}</h1>
            <div className="grid">
                {articles.map(article => (
                    <div key={article.id} className="card">
                        {article.featured_image && (
                            <img
                                src={article.featured_image}
                                alt={article.title}
                                className="article-image"
                            />
                        )}
                        <div className="card-content">
                            <h2>{article.title}</h2>
                            <div className="meta">
                                {article.author && <span className="author">By {article.author.username}</span>}
                                <span className="date">{new Date(article.published_date).toLocaleDateString()}</span>
                            </div>
                            <div
                                className="excerpt"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />
                            <Link to={`/article/${article.id}`} className="read-more">
                                Read More
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            {articles.length === 0 && <p>No articles found in this category.</p>}
        </div>
    );
}

export default CategoryPage;
