import experienceData from '../data/experience.json'

const { experience, education, leadership, awards } = experienceData
const research = ['sutd', 'odu', 'braingaze']

const groups = [
    ['Research Experience', research.map(id => experience.find(e => e.id === id))],
    ['Education', education.map(e => ({ ...e, company: e.institution }))],
    ['Industry & Teaching', experience.filter(e => !research.includes(e.id))],
    ['Leadership & Volunteering', leadership]
]

// Description text, with the link text (if any) turned into a link
function Description({ description, link }) {
    if (!link) return description
    const [before, after] = description.split(link.text)
    return <>{before}<a href={link.url} target="_blank" rel="noopener noreferrer">{link.text}</a>{after}</>
}

function Experience() {
    return (
        <section className="experience" id="experience">
            <div className="container cv">
                {groups.map(([heading, entries]) => (
                    <div key={heading} className="cv-group">
                        <h2>{heading}</h2>
                        {entries.map((entry) => (
                            <article key={entry.id} className="cv-entry">
                                <div className="cv-row">
                                    <h3>{entry.title}</h3>
                                    <span className="cv-date">{entry.date}</span>
                                </div>
                                <p className="cv-org">{entry.company}</p>
                                {entry.supervisor && <p className="cv-supervisor">{entry.supervisor}</p>}
                                {entry.description && <p><Description {...entry} /></p>}
                                {entry.highlights && (
                                    <ul className="cv-highlights">
                                        {entry.highlights.map(({ label, text }) => (
                                            <li key={label}><strong>{label}:</strong> {text}</li>
                                        ))}
                                    </ul>
                                )}
                            </article>
                        ))}
                    </div>
                ))}

                <div className="cv-group">
                    <h2>Honors & Awards</h2>
                    <ul>
                        {awards.map((award) => (
                            <li key={award.title} className="cv-row cv-award">
                                <span>{award.title}</span>
                                <span className="cv-date">{award.year}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Experience
