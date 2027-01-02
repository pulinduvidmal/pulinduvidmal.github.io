import { Link } from 'react-router-dom'
import newsData from '../data/news.json'

// Group the items by year, keeping the order of the data file (newest first)
const years = []
for (const item of newsData.news) {
    const year = item.date.slice(-4)
    if (years.at(-1)?.year !== year) years.push({ year, items: [] })
    years.at(-1).items.push(item)
}

function NewsPage() {
    return (
        <main className="news-page">
            <div className="container cv">
                <h1>News</h1>
                {years.map(({ year, items }) => (
                    <section key={year} className="news-year">
                        <h2>{year}</h2>
                        <ul className="news-list">
                            {items.map((item) => (
                                <li key={item.id} id={item.id}>
                                    <span className="news-list-date">{item.date}</span>
                                    <Link to={`/news/${item.id}`}>{item.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
                <Link to="/" className="news-all">← Back to Home</Link>
            </div>
        </main>
    )
}

export default NewsPage
