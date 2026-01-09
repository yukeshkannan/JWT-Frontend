import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    return (
        <div className="landing-page">
            <header className="hero">
                <div className="hero-content">
                    <h1>Secure Authentication</h1>
                    <p>Experience the next generation of web security. Simple, fast, and scalable JWT authentication for your modern applications.</p>
                    <div className="cta-buttons">
                        <Link to="/register" className="btn btn-primary">Get Started</Link>
                        <Link to="/login" className="btn btn-secondary">Login</Link>
                    </div>
                </div>
            </header>

            <section className="features">
                <h2>Why Choose Us?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <span className="feature-icon">🔒</span>
                        <h3>Secure by Design</h3>
                        <p>Industry standard JWT implementation ensuring your data remains protected at all times.</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">⚡</span>
                        <h3>Lightning Fast</h3>
                        <p>Optimized performance with minimal overhead. Authentication that doesn't slow you down.</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">🚀</span>
                        <h3>Scalable</h3>
                        <p>Built to handle millions of requests. Stateless authentication for infinite scalability.</p>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <p>&copy; 2026 JWT Auth System. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
