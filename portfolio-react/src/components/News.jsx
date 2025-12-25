import { Link } from 'react-router-dom'
import newsData from '../data/news.json'

function News() {
    const news = newsData.news.slice(0, 4) // Show only first 4 on homepage

    return (
        <section className="news" id="news">
            <div className="container">
                <h2 className="section-title">
                    Recent <span className="gradient-text">News</span>
                </h2>
                <p className="section-subtitle">Latest updates and achievements</p>

                <div className="news-grid">
                    {news.map((item, index) => (
                        <div key={index} className="news-item fade-in">
                            <span className="news-date">{item.date}</span>
                            <div className="news-content">
                                <h4>
                                    <span className="news-icon">{item.icon}</span>
                                    {item.title}
                                </h4>
                                <p className="news-summary">{item.summary}</p>
                                <Link to="/news" className="read-more-btn">Read more →</Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-4 fade-in" style={{ marginTop: '2rem' }}>
                    <Link to="/news" className="btn btn-primary">View All News</Link>
                </div>
            </div>
        </section>
    )
}

export default News
