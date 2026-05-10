import React from 'react';
import './AdvancedPdfViewer.css';

function AdvancedPdfViewer({ magazine, onClose }) {
    const getImageUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        return `http://127.0.0.1:8000${url}`;
    };

    const pdfUrl = getImageUrl(magazine.pdf_file);

    return (
        <div className="advanced-pdf-viewer-overlay">
            <div className="pdf-viewer-header">
                <div className="header-info">
                    <h2>{magazine.title}</h2>
                    <span>{magazine.issue_number}</span>
                </div>
                <button className="close-btn" onClick={onClose}>&times;</button>
            </div>
            <div className="pdf-viewer-body-rpv" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'white', height: '100%' }}>
                <p style={{ marginBottom: '1rem' }}>The PDF Viewer is being optimized.</p>
                {pdfUrl && (
                    <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            padding: '10px 20px',
                            background: '#DAA520',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '5px',
                            fontWeight: 'bold'
                        }}
                    >
                        Open PDF in New Tab
                    </a>
                )}
            </div>
        </div>
    );
}

export default AdvancedPdfViewer;
