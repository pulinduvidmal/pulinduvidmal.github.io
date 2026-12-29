import { Link } from 'react-router-dom'
import newsData from '../data/news.json'

function NewsPage() {
    const news = newsData.news

    return (
        <main className="news-page">
            <div className="container">
                <h1 className="section-title">
                    All <span className="gradient-text">News</span>
                </h1>
                <p className="section-subtitle">Latest updates, achievements, and milestones</p>

                <div className="news-full-grid">
                    {news.map((item, index) => (
                        <article key={index} id={item.id} className="news-full-item fade-in">
                            {item.image && (
                                <div className="news-full-image">
                                    <img src={`/${item.image}`} alt={item.title} />
                                </div>
                            )}
                            <div className="news-full-content">
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <span className="news-full-date">{item.date}</span>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="back-home">
                    <Link to="/" className="btn btn-secondary">← Back to Home</Link>
                </div>
            </div>
        </main>
    )
}

export default NewsPage
