function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-bg">
                <div className="hero-gradient"></div>
                <div className="hero-pattern"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <span className="hero-label">
                            <span className="label-dot"></span>
                            Open to Opportunities
                        </span>
                        <h1 className="hero-title">
                            Hi, I'm <span className="gradient-text">Pulindu Vidmal</span>
                        </h1>
                        <p className="hero-subtitle">
                            Machine Learning & Robotics Engineer crafting intelligent systems at the intersection
                            of AI, computer vision, and robotics.
                        </p>
                        <div className="hero-highlights">
                            <div className="highlight-item">
                                <div className="highlight-icon">🎓</div>
                                <span>University of Moratuwa</span>
                            </div>
                            <div className="highlight-item">
                                <div className="highlight-icon">🔬</div>
                                <span>Research Intern @ SUTD</span>
                            </div>
                            <div className="highlight-item">
                                <div className="highlight-icon">🤖</div>
                                <span>ML Engineer @ Braingaze</span>
                            </div>
                        </div>
                        <div className="hero-buttons">
                            <a href="#contact" className="btn btn-primary">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                Get in Touch
                            </a>
                            <a href="#projects" className="btn btn-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                View Projects
                            </a>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="avatar-container">
                            <div className="avatar-glow"></div>
                            <img src="/assets/images/avatar.jpg" alt="Pulindu Vidmal" />
                            <div className="avatar-badge">
                                <span className="badge-text">🇱🇰</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
