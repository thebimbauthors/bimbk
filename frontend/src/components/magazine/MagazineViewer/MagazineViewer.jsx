/**
 * @fileoverview MagazineViewer - Interactive PDF viewer with dual-mode display
 * 
 * Features:
 * - **Flipbook Mode**: 3D page-turning animation with dual-page spread (like a real book)
 * - **Scroll Mode**: Native browser PDF viewer (iframe-based) for better text selection
 * - PDF.js integration with blob loading for CORS compatibility
 * - Navigation arrows for page flipping
 * - Error handling with user-friendly messages
 * 
 * Technical Implementation:
 * - Uses `react-pageflip` for the 3D flipbook effect
 * - Uses `react-pdf` with PDF.js worker for PDF rendering
 * - Fetches PDFs as blobs via axios to bypass CORS worker restrictions
 * - Creates object URLs from blobs for secure client-side rendering
 * - Supports dual-page spread (showCover: true) for realistic book experience
 * 
 * @module components/magazine/MagazineViewer
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import HTMLFlipBook from 'react-pageflip';
import { Document, Page, pdfjs } from 'react-pdf';
import { useLanguage } from '../../../context/LanguageContext';
import './MagazineViewer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// PDF.js Worker Configuration
// Uses local worker from node_modules to ensure version compatibility
// The import.meta.url resolves to the correct path for Vite bundling
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.js',
    import.meta.url
).toString();


/**
 * MagazineViewer - Interactive PDF magazine viewer with dual viewing modes
 * 
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.magazine - Magazine object containing metadata and PDF URL
 * @param {string} props.magazine.title - Magazine title
 * @param {string} props.magazine.issue_number - Issue identifier (e.g., "VOL 1, ISSUE 2")
 * @param {string} props.magazine.pdf_file - Relative or absolute URL to PDF file
 * @param {Function} props.onClose - Callback function when viewer is closed
 * 
 * @returns {JSX.Element|null} The magazine viewer overlay or null if no magazine
 * 
 * @example
 * const [selectedMagazine, setSelectedMagazine] = useState(null);
 * 
 * <MagazineViewer 
 *   magazine={selectedMagazine} 
 *   onClose={() => setSelectedMagazine(null)} 
 * />
 */
function MagazineViewer({ magazine, onClose }) {
    // Page tracking state
    const [currentPage, setCurrentPage] = useState(0);
    const [numPages, setNumPages] = useState(null);

    // View mode toggle: 'flipbook' for 3D book view, 'scroll' for native PDF viewer
    const [viewMode, setViewMode] = useState('flipbook');

    // PDF loading state
    const [pdfBlobUrl, setPdfBlobUrl] = useState(null);      // Object URL created from blob
    const [errorMsg, setErrorMsg] = useState(null);          // Fetch error message
    const [renderError, setRenderError] = useState(null);    // PDF rendering error message

    // Language context for translations
    const { t } = useLanguage();

    // Ref to access flipbook API methods (flipNext, flipPrev)
    const flipBookRef = React.useRef(null);

    /**
     * Handles page flip events from HTMLFlipBook
     * Updates current page number for UI display
     * 
     * @param {Object} e - Flip event object
     * @param {number} e.data - New page index
     */
    const handleFlip = (e) => {
        setCurrentPage(e.data);
    };

    /**
     * Callback when PDF document successfully loads
     * Stores total page count and clears any previous render errors
     * 
     * @param {Object} pdfInfo - PDF document information
     * @param {number} pdfInfo.numPages - Total number of pages in PDF
     */
    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
        setRenderError(null);
    };

    /**
     * Callback when PDF document fails to load
     * Logs error to console and displays user-friendly error message
     * 
     * @param {Error} error - PDF.js error object
     */
    const onDocumentLoadError = (error) => {
        console.error("PDF Load Error:", error);
        setRenderError(error.message);
    };

    /**
     * Navigates to the next page spread in flipbook mode
     * Uses flipbook API via ref
     */
    const nextFlip = () => {
        if (flipBookRef.current) {
            flipBookRef.current.pageFlip().flipNext();
        }
    };

    /**
     * Navigates to the previous page spread in flipbook mode
     * Uses flipbook API via ref
     */
    const prevFlip = () => {
        if (flipBookRef.current) {
            flipBookRef.current.pageFlip().flipPrev();
        }
    };

    /**
     * Converts relative URLs to absolute URLs using backend API base URL
     * Handles both absolute URLs (starting with 'http') and relative paths
     * 
     * @param {string} url - Relative or absolute URL
     * @returns {string|null} Absolute URL or null if input is falsy
     * 
     * @example
     * getImageUrl('/media/pdf/magazine.pdf')  // => 'http://127.0.0.1:8000/media/pdf/magazine.pdf'
     * getImageUrl('http://example.com/file.pdf')  // => 'http://example.com/file.pdf'
     */
    const getImageUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        return `http://127.0.0.1:8000${url}`;
    };

    useEffect(() => {
        const fetchPdf = async () => {
            if (!magazine || !magazine.pdf_file) {
                setErrorMsg("No PDF file specified for this magazine.");
                return;
            }

            const url = getImageUrl(magazine.pdf_file);
            console.log("Fetching PDF from:", url);

            try {
                const response = await axios.get(url, {
                    responseType: 'blob',
                    withCredentials: false
                });

                console.log("PDF Fetched. Size:", response.data.size, "Type:", response.data.type);

                if (response.data.type !== 'application/pdf') {
                    throw new Error(`Invalid content type: ${response.data.type}`);
                }

                const blob = new Blob([response.data], { type: 'application/pdf' });
                const objectUrl = URL.createObjectURL(blob);
                setPdfBlobUrl(objectUrl);
                setErrorMsg(null);
                setRenderError(null);
            } catch (err) {
                console.error("Error fetching PDF:", err);
                setErrorMsg(`Failed to load PDF: ${err.message}`);
            }
        };

        setPdfBlobUrl(null);
        setErrorMsg(null);
        setRenderError(null);
        fetchPdf();

        return () => {
            if (pdfBlobUrl) {
                URL.revokeObjectURL(pdfBlobUrl);
            }
        };
    }, [magazine]);

    if (!magazine) return null;

    return (
        <div className="magazine-viewer-overlay">
            <button className="close-viewer-btn" onClick={onClose}>&times;</button>

            {viewMode === 'flipbook' && (
                <>
                    <button className="nav-btn prev-btn" onClick={prevFlip}>&#10094;</button>
                    <button className="nav-btn next-btn" onClick={nextFlip}>&#10095;</button>
                </>
            )}

            <div className={`magazine-viewer-container ${viewMode === 'scroll' ? 'scroll-mode' : ''}`} onClick={(e) => e.stopPropagation()}>
                <div className="viewer-header">
                    <div className="header-content">
                        <div>
                            <h2>{magazine.title}</h2>
                            <p>{magazine.issue_number}</p>
                        </div>
                        <div className="view-mode-toggle">
                            <button
                                className={`toggle-btn ${viewMode === 'flipbook' ? 'active' : ''}`}
                                onClick={() => setViewMode('flipbook')}
                            >
                                📖 Book
                            </button>
                            <button
                                className={`toggle-btn ${viewMode === 'scroll' ? 'active' : ''}`}
                                onClick={() => setViewMode('scroll')}
                            >
                                📄 Scroll
                            </button>
                        </div>
                    </div>
                </div>

                <div className="viewer-content-area">
                    {errorMsg ? (
                        <div className="error-pdf-container">
                            <p>{errorMsg}</p>
                            {magazine.pdf_file && (
                                <a href={getImageUrl(magazine.pdf_file)} target="_blank" rel="noopener noreferrer" className="download-fallback">
                                    Download PDF Directly
                                </a>
                            )}
                        </div>
                    ) : pdfBlobUrl ? (
                        viewMode === 'flipbook' ? (
                            <div className="flipbook-container">
                                <Document
                                    file={pdfBlobUrl}
                                    onLoadSuccess={onDocumentLoadSuccess}
                                    onLoadError={onDocumentLoadError}
                                    loading={<div className="loading-pdf">Loading PDF...</div>}
                                    error={
                                        <div className="error-pdf-container">
                                            <p>Unable to render PDF.</p>
                                            {renderError && <p className="error-details">{renderError}</p>}
                                        </div>
                                    }
                                >
                                    <HTMLFlipBook
                                        width={400}
                                        height={550}
                                        size="stretch"
                                        minWidth={300}
                                        maxWidth={600}
                                        minHeight={400}
                                        maxHeight={700}
                                        maxShadowOpacity={0.5}
                                        showCover={true}
                                        mobileScrollSupport={true}
                                        onFlip={handleFlip}
                                        className="flipbook"
                                        flippingTime={1000}
                                        drawShadow={true}
                                        useMouseEvents={true}
                                        clickEventForward={true}
                                        ref={flipBookRef}
                                    >
                                        {/* PDF Pages */}
                                        {Array.from(new Array(numPages), (el, index) => (
                                            <div
                                                key={`page_${index + 1}`}
                                                className="page pdf-page"
                                                data-density={index === 0 ? 'hard' : 'soft'}
                                            >
                                                <Page
                                                    pageNumber={index + 1}
                                                    width={400}
                                                    renderTextLayer={false}
                                                    renderAnnotationLayer={false}
                                                />
                                                <div className="page-footer">{index + 1}</div>
                                            </div>
                                        ))}

                                        {/* Back Cover */}
                                        <div className="page back-cover" data-density="hard">
                                            <div className="back-cover-content">
                                                <h2>{t('bimb_prakashan')}</h2>
                                                <p>{t('thank_you_reading')}</p>
                                                <p className="issue-info">{magazine.issue_number}</p>
                                            </div>
                                        </div>
                                    </HTMLFlipBook>
                                </Document>
                            </div>
                        ) : (
                            <div className="scroll-viewer-container">
                                <iframe
                                    src={pdfBlobUrl}
                                    title={magazine.title}
                                    className="pdf-iframe"
                                    width="100%"
                                    height="100%"
                                />
                            </div>
                        )
                    ) : (
                        <div className="loading-pdf">
                            <p>Fetching PDF file...</p>
                        </div>
                    )}
                </div>

                {viewMode === 'flipbook' && numPages && (
                    <div className="viewer-controls">
                        <p>{t('page')} {currentPage} {t('of')} {numPages + 1} • {t('click_flip')}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MagazineViewer;
