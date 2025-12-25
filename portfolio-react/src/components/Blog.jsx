import blogData from '../data/blog.json'

function Blog() {
    const articles = blogData.articles

    return (
        <section className="publications" id="publications">
            <div className="container">
                <h2 className="section-title">
                    Blog & <span className="gradient-text">Articles</span>
                </h2>
                <p className="section-subtitle">Sharing knowledge and insights</p>

                <div className="blog-grid">
                    {articles.map((article, index) => (
                        <a
                            key={index}
                            href={article.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="blog-card fade-in"
                        >
                            <div className="blog-content">
                                <span className="blog-date">{article.date}</span>
                                <h3>{article.title}</h3>
                                <p>{article.summary}</p>
                                <span className="blog-link">Read on Medium →</span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Blog
