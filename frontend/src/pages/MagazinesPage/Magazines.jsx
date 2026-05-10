/**
 * @fileoverview Magazines Page - Magazine archive with filters and viewer integration
 * @module pages/MagazinesPage
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MagazineViewer from '../../components/magazine/MagazineViewer/MagazineViewer';
import MagazineCover from '../../components/magazine/MagazineCover/MagazineCover';
import { useLanguage } from '../../context/LanguageContext';
import './Magazines.css';


function Magazines() {
    const [magazines, setMagazines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMagazine, setSelectedMagazine] = useState(null);
    const [activeMenuId, setActiveMenuId] = useState(null);
    const [selectedYear, setSelectedYear] = useState('');
    const [selectedMonth, setSelectedMonth] = useState('');
    const { t } = useLanguage();

    const fetchMagazines = async () => {
        try {
            let url = 'http://127.0.0.1:8000/api/magazines/';
            const params = new URLSearchParams();
            if (selectedYear) params.append('year', selectedYear);
            if (selectedMonth) params.append('month', selectedMonth);

            if (params.toString()) {
                url += `?${params.toString()}`;
            }

            const response = await axios.get(url);
            setMagazines(response.data);
        } catch (error) {
            console.error('Error fetching magazines:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMagazines();
    }, [selectedYear, selectedMonth]); // Refetch when filters change

    // Generate years (current year down to 2010)
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: currentYear - 2009 }, (_, i) => currentYear - i);

    const months = [
        { value: '1', label: t('january') },
        { value: '2', label: t('february') },
        { value: '3', label: t('march') },
        { value: '4', label: t('april') },
        { value: '5', label: t('may') },
        { value: '6', label: t('june') },
        { value: '7', label: t('july') },
        { value: '8', label: t('august') },
        { value: '9', label: t('september') },
        { value: '10', label: t('october') },
        { value: '11', label: t('november') },
        { value: '12', label: t('december') }
    ];

    const toggleMenu = (e, id) => {
        e.stopPropagation();
        setActiveMenuId(activeMenuId === id ? null : id);
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setActiveMenuId(null);
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const getImageUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        return `http://127.0.0.1:8000${url}`;
    };

    const handleDownload = async (magazineId, type) => {
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/magazines/${magazineId}/`);
            const magazine = response.data;
            const fileUrl = type === 'pdf' ? magazine.pdf_file : magazine.epub_file;

            if (fileUrl) {
                window.open(fileUrl, '_blank');
            }
        } catch (error) {
            console.error('Error downloading magazine:', error);
        }
    };

    const openPdfDirectly = (magazine) => {
        const pdfUrl = getImageUrl(magazine.pdf_file);
        if (pdfUrl) {
            window.open(pdfUrl, '_blank');
        }
    };

    const openFlipbook = (magazine) => {
        setSelectedMagazine(magazine);
    };

    const handleCloseViewer = () => {
        setSelectedMagazine(null);
    };

    if (loading) {
        return <div className="magazines-loading">{t('loading')}</div>;
    }

    return (
        <div className="magazines-page">
            <div className="magazines-header">
                <h1>{t('magazine_archive')}</h1>
                <p>{t('browse_download')}</p>

                <div className="magazine-filters">
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className="filter-select"
                    >
                        <option value="">{t('all_years') || 'All Years'}</option>
                        {years.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>

                    <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="filter-select"
                    >
                        <option value="">{t('all_months') || 'All Months'}</option>
                        {months.map(month => (
                            <option key={month.value} value={month.value}>
                                {month.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {magazines.length === 0 ? (
                <div className="no-magazines">
                    <p>{t('no_magazines')}</p>
                </div>
            ) : (
                <div className="magazines-grid">
                    {magazines.map(magazine => (
                        <div key={magazine.id} className={`magazine-card ${magazine.is_featured ? 'featured' : ''}`}>
                            <div className="magazine-card-header">
                                <div
                                    className="magazine-cover clickable"
                                    onClick={() => openFlipbook(magazine)}
                                >
                                    <MagazineCover
                                        magazine={magazine}
                                        getImageUrl={getImageUrl}
                                        t={t}
                                    />
                                    <div className="magazine-overlay-info">
                                        <h3>{magazine.title}</h3>
                                        <p>{magazine.issue_number}</p>
                                    </div>
                                </div>

                                <div className="magazine-actions-menu">
                                    <button
                                        className="menu-dots-btn"
                                        onClick={(e) => toggleMenu(e, magazine.id)}
                                    >
                                        ⋮
                                    </button>

                                    {activeMenuId === magazine.id && (
                                        <div className="menu-dropdown">
                                            <div className="menu-item-info">
                                                <strong>{magazine.title}</strong>
                                                <span>{magazine.issue_number}</span>
                                            </div>
                                            <div className="menu-divider"></div>

                                            <button
                                                onClick={() => openFlipbook(magazine)}
                                                className="menu-item"
                                            >
                                                <span>📖</span> {t('view_as_book') || 'View as Book'}
                                            </button>

                                            {magazine.pdf_file && (
                                                <button
                                                    onClick={() => handleDownload(magazine.id, 'pdf')}
                                                    className="menu-item"
                                                >
                                                    <span>📄</span> {t('download_pdf')}
                                                </button>
                                            )}
                                            {magazine.epub_file && (
                                                <button
                                                    onClick={() => handleDownload(magazine.id, 'epub')}
                                                    className="menu-item"
                                                >
                                                    <span>📚</span> {t('download_epub')}
                                                </button>
                                            )}
                                            <div className="menu-divider"></div>
                                            <div className="menu-item-stats">
                                                {magazine.downloads} {t('downloads')}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            )}

            {selectedMagazine && (
                <MagazineViewer
                    magazine={selectedMagazine}
                    onClose={handleCloseViewer}
                />
            )}
        </div>
    );
}

export default Magazines;
