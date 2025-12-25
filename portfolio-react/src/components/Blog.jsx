import blogData from '../data/blog.json'

function Blog() {
    const articles = blogData.articles

    // Format date for vertical display (e.g., "Apr 2024" → "2024 APR")
    const formatDate = (date) => {
        const parts = date.split(' ')
        return `${parts[1]} ${parts[0].toUpperCase()}`
    }

    return (
        <section className="blog" id="blog">
            <div className="container">
                <h2 className="section-title">
                    Blog <span className="gradient-text">Articles</span>
                </h2>
                <p className="section-subtitle">Sharing knowledge through technical writing</p>

                <div className="blog-list">
                    {articles.map((article, index) => (
                        <a
                            key={index}
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="blog-card fade-in"
                        >
                            <div className="blog-date-badge">
                                <span>{formatDate(article.date)}</span>
                            </div>
                            <div className="blog-content">
                                <h3>{article.title}</h3>
                                <p className="blog-description">{article.description}</p>
                            </div>
                        </a>
                    ))}
                </div>

                <div className="blog-footer">
                    <a
                        href="https://medium.com/@celonvp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                    >
                        View All on Medium
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Blog
