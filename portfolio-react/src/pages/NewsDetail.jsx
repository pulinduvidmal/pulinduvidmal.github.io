import { useParams, Link } from 'react-router-dom'
import newsData from '../data/news.json'

// One bullet: a label (linked when it has a target) and optional text
function Item({ label, text, to, href }) {
    let name = text ? <strong>{label}</strong> : label
    if (to) name = <Link to={to}>{name}</Link>
    if (href) name = <a href={href} target="_blank" rel="noopener noreferrer">{name}</a>
    return <li>{name}{text && <>: {text}</>}</li>
}

function NewsDetail() {
    const { newsId } = useParams()
    const item = newsData.news.find(n => n.id === newsId)

    return (
        <main className="news-page">
            <article className="container news-article">
                <Link to="/news" className="news-all">← All news</Link>
                {item ? (
                    <>
                        <h1>{item.title}</h1>
                        <p className="cv-date">{item.date}</p>
                        <p>{item.description}</p>
                        {item.image && <img src={`/${item.image}`} alt={item.title} />}
                        {item.sections?.map(({ heading, text, items }) => (
                            <section key={heading}>
                                <h2>{heading}</h2>
                                {text && <p>{text}</p>}
                                {items && <ul>{items.map(i => <Item key={i.label} {...i} />)}</ul>}
                            </section>
                        ))}
                    </>
                ) : <h1>News item not found</h1>}
            </article>
        </main>
    )
}

export default NewsDetail
