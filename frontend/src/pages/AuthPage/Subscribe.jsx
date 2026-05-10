import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Subscribe.css';

function Subscribe() {
    const [email, setEmail] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showCheckout, setShowCheckout] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/categories/');
            const filtered = response.data.filter(cat => cat.name !== 'Editorial');
            setCategories(filtered);
        } catch (err) {
            console.error('Error fetching categories:', err);
        }
    };

    const handleCategoryToggle = (categoryId) => {
        setSelectedCategories(prev => {
            if (prev.includes(categoryId)) {
                return prev.filter(id => id !== categoryId);
            } else {
                return [...prev, categoryId];
            }
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        if (selectedCategories.length === 0) {
            setError('Please select at least one topic');
            setLoading(false);
            return;
        }

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/subscribe/', {
                email: email,
                category_ids: selectedCategories
            });

            setSuccess(`Successfully subscribed to ${response.data.topics.join(', ')}!`);
            setEmail('');
            setSelectedCategories([]);

            setTimeout(() => {
                setShowCheckout(false);
                setSuccess('');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to subscribe');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="subscription-page-container">
            {!showCheckout ? (
                <div className="subscription-plans-grid">
                    <div className="sub-card aseema-pricing-card">
                        <h3>5 Year Subscription</h3>
                        <p className="sub-type">Digital Copy</p>
                        <p className="sub-price">
                            <span className="old-price">₹2499.00</span> ₹2000.00
                        </p>
                        <button className="sub-btn" onClick={() => setShowCheckout(true)}>Subscribe now</button>
                    </div>
                    <div className="sub-card aseema-pricing-card">
                        <h3>5 Year Subscription</h3>
                        <p className="sub-type">Digital Copy + Printed Magazine (60 Copies)</p>
                        <p className="sub-price">
                            <span className="old-price">₹4999.00</span> ₹4500.00
                        </p>
                        <button className="sub-btn" onClick={() => setShowCheckout(true)}>Subscribe Now</button>
                    </div>
                </div>
            ) : (
                <div className="checkout-form-container">
                    <button className="back-btn" onClick={() => setShowCheckout(false)}>← Back to plans</button>
                    <div className="subscribe-checkout-box">
                        <h2>Complete Your Subscription</h2>
                        <p className="subscribe-subtitle">Select topics to personalize your magazine</p>

                        <form onSubmit={handleSubmit} className="subscribe-form">
                            {error && <div className="error-message">{error}</div>}
                            {success && <div className="success-message">{success}</div>}

                            <div className="form-group">
                                <label htmlFor="subscribe-email">Email Address *</label>
                                <input
                                    type="email"
                                    id="subscribe-email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div className="form-group">
                                <label>Select Topics * (choose at least one)</label>
                                <div className="topics-grid">
                                    {categories.map(category => (
                                        <label key={category.id} className="topic-checkbox">
                                            <input
                                                type="checkbox"
                                                checked={selectedCategories.includes(category.id)}
                                                onChange={() => handleCategoryToggle(category.id)}
                                                disabled={loading}
                                            />
                                            <span>{category.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <button type="submit" className="checkout-submit-btn" disabled={loading}>
                                {loading ? 'Processing...' : 'Confirm Subscription'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Subscribe;
