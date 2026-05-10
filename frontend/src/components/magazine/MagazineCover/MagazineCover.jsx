import React from 'react';

function MagazineCover({ magazine, getImageUrl, t }) {
    const coverUrl = getImageUrl(magazine.cover_image);

    if (coverUrl) {
        return (
            <div className="magazine-cover-image">
                <img src={coverUrl} alt={magazine.title} />
                {magazine.is_featured && <span className="featured-badge">{t('featured')}</span>}
                <div className="view-overlay">
                    <span className="view-icon">👁️ {t('view_magazine')}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="magazine-cover-placeholder">
            <div className="placeholder-content">
                <span>{magazine.title}</span>
            </div>
        </div>
    );
}

export default MagazineCover;
