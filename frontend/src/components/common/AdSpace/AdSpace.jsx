import React from 'react';
import './AdSpace.css';

function AdSpace({ type = 'sidebar', size = 'medium' }) {
    // type: 'sidebar', 'banner', 'inline'
    // size: 'small', 'medium', 'large'

    const getAdDimensions = () => {
        if (type === 'sidebar') {
            return { width: '300px', height: '250px' }; // Standard sidebar ad
        } else if (type === 'banner') {
            return { width: '100%', height: '90px' }; // Leaderboard
        } else if (type === 'inline') {
            return { width: '100%', height: '250px' }; // Inline medium rectangle
        }
        return { width: '300px', height: '250px' };
    };

    const dimensions = getAdDimensions();

    return (
        <div className={`ad-space ad-${type} ad-${size}`} style={dimensions}>
            <div className="ad-placeholder">
                <span className="ad-label">Advertisement</span>
                <p className="ad-size">{dimensions.width} × {dimensions.height}</p>
            </div>
        </div>
    );
}

export default AdSpace;
