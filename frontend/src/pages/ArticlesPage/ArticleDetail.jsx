import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './ArticleDetail.css';

function ArticleDetail() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);

    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/articles/${id}/`)
            .then(response => {
                setArticle(response.data);
            })
            .catch(error => {
                console.error('Error fetching article:', error);
            });
    }, [id]);

    if (!article) return <div>Loading...</div>;

    return (
        <div className="article-detail">
            <Link to="/" className="back-link">← Back to Articles</Link>
            {article.featured_image ? (
                <img src={article.featured_image} alt={article.title} className="detail-image" />
            ) : article.image_url ? (
                <img src={article.image_url} alt={article.title} className="detail-image" />
            ) : null}
            <h1>{article.title}</h1>
            <div className="meta">
                <span className="author">
                    By {article.author ? article.author.username : 'Unknown'}
                    {article.author && article.author.profile && article.author.profile.bio && (
                        <span className="author-bio"> - {article.author.profile.bio}</span>
                    )}
                </span>
                <span className="date">{new Date(article.published_date).toLocaleDateString()}</span>
                {article.category && <span className="category"> | {article.category.name}</span>}
            </div>
            <div className="content" dangerouslySetInnerHTML={{ __html: article.content }}></div>
        </div>
    );
}

export default ArticleDetail;
