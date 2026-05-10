import React from 'react';
import './About.css';

function About() {
    return (
        <div className="about-page">
            <div className="about-hero">
                <h1>About बिम्ब</h1>
            </div>

            <div className="about-content">
                <section className="about-section">
                    <h2>Our Story</h2>
                    <p>
                        बिम्ब is a modern digital magazine dedicated to celebrating Marathi literature, culture, and contemporary voices.
                        We provide a platform for writers, poets, and artists to share their work and perspectives with a global audience.
                    </p>
                </section>

                <section className="about-section">
                    <h2>Our Mission</h2>
                    <p>
                        To preserve and promote Marathi literary heritage while embracing contemporary creative expression.
                        We believe in fostering dialogue between traditional and modern voices, creating a vibrant space for cultural exchange.
                    </p>
                </section>

                <section className="about-section">
                    <h2>What We Cover</h2>
                    <div className="topics-grid">
                        <div className="topic">
                            <h3>Literature</h3>
                            <p>Short stories, novels, and literary criticism</p>
                        </div>
                        <div className="topic">
                            <h3>Culture</h3>
                            <p>Cultural insights and traditions</p>
                        </div>
                        <div className="topic">
                            <h3>History</h3>
                            <p>Historical perspectives and analysis</p>
                        </div>
                        <div className="topic">
                            <h3>Art</h3>
                            <p>Visual arts and artistic movements</p>
                        </div>
                        <div className="topic">
                            <h3>Poetry</h3>
                            <p>Contemporary and classical poetry</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default About;
