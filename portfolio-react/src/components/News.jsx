import { useState } from 'react'
import { Link } from 'react-router-dom'
import newsData from '../data/news.json'

function News() {
    const news = newsData.news.slice(0, 4) // Show only first 4 on homepage
    const [expandedId, setExpandedId] = useState(null)

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id)
    }

    return (
        <section className="news" id="news">
            <div className="container">
                <h2 className="section-title">
                    Recent <span className="gradient-text">News</span>
                </h2>
                <p className="section-subtitle">Latest updates and achievements</p>

                <div className="news-grid">
                    {news.map((item) => (
                        <div key={item.id} className={`news-item fade-in ${expandedId === item.id ? 'expanded' : ''}`}>
                            <span className="news-date">{item.date}</span>
                            <div className="news-content">
                                <h4>
                                    <span className="news-icon">{item.icon}</span>
                                    {item.title}
                                </h4>
                                {expandedId === item.id ? (
                                    <>
                                        <p className="news-description">{item.description}</p>
                                        {item.image && (
                                            <div className="news-image">
                                                <img src={`/${item.image}`} alt={item.title} />
                                            </div>
                                        )}
                                        <button className="read-more-btn" onClick={() => toggleExpand(item.id)}>
                                            Show less ↑
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <p className="news-summary">{item.summary}</p>
                                        <button className="read-more-btn" onClick={() => toggleExpand(item.id)}>
                                            Read more →
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="news-footer">
                    <Link to="/news" className="btn btn-secondary">View All News →</Link>
                </div>
            </div>
        </section>
    )
}

export default News
