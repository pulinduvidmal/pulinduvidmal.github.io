import { Link } from 'react-router-dom'
import newsData from '../data/news.json'

function NewsPage() {
    const news = newsData.news

    return (
        <main className="news-page" style={{ paddingTop: '120px' }}>
            <div className="container">
                <div className="page-header fade-in">
                    <Link to="/" className="back-link">← Back to Home</Link>
                    <h1>All <span className="gradient-text">News</span></h1>
                    <p>Latest updates, achievements, and milestones</p>
                </div>

                <div className="news-full-grid">
                    {news.map((item, index) => (
                        <article key={index} className="news-full-item fade-in">
                            {item.image && (
                                <div className="news-full-image">
                                    <img src={`/assets/images/news/${item.image}`} alt={item.title} />
                                </div>
                            )}
                            <div className="news-full-content">
                                <span className="news-full-date">{item.date}</span>
                                <h2>
                                    <span className="news-icon">{item.icon}</span>
                                    {item.title}
                                </h2>
                                <p>{item.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </main>
    )
}

export default NewsPage
