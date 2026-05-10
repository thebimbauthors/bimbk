import React from 'react';
import './Hero.css';

function Hero() {
    return (
        <div className="hero-banner-aseema">
            <div className="hero-content">
                <div className="logo-center">
                    <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3.8rem', color: 'white', letterSpacing: '6px', textShadow: '0 2px 20px rgba(0,0,0,0.6)', margin: 0 }}>बिम्ब</h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', letterSpacing: '3px', marginTop: '6px', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase' }}>प्रकाशन</p>
                </div>
            </div>
        </div>
    );
}

export default Hero;
