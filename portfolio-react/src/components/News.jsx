import { Link } from 'react-router-dom'
import newsData from '../data/news.json'

function News() {
    const news = newsData.news.slice(0, 5) // Show only the latest 5 on homepage

    return (
        <section className="news" id="news">
            <div className="container">
                <h2>News</h2>
                <ul className="news-list">
                    {news.map((item) => (
                        <li key={item.id}>
                            <span className="news-list-date">{item.date}</span>
                            <Link to={`/news#${item.id}`}>{item.title}</Link>
                        </li>
                    ))}
                </ul>
                <Link to="/news" className="news-all">All news →</Link>
            </div>
        </section>
    )
}

export default News
