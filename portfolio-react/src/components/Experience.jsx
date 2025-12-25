import experienceData from '../data/experience.json'

function Experience() {
    const { experience, education } = experienceData

    return (
        <section className="experience" id="experience">
            <div className="container">
                <h2 className="section-title">
                    Experience & <span className="gradient-text">Education</span>
                </h2>
                <p className="section-subtitle">My professional journey and academic background</p>

                <div className="timeline-container">
                    <div className="timeline-section">
                        <h3 className="timeline-title">💼 Work Experience</h3>
                        <div className="timeline" id="experience-container">
                            {experience.map((exp, index) => (
                                <div key={index} className="timeline-item fade-in">
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-content">
                                        <div className="timeline-header">
                                            <h4>{exp.title}</h4>
                                            <span className="timeline-date">{exp.date}</span>
                                        </div>
                                        <p className="timeline-company">{exp.company}</p>
                                        <p className="timeline-description">{exp.description}</p>
                                        {exp.tags && (
                                            <div className="timeline-tags">
                                                {exp.tags.map((tag, tagIndex) => (
                                                    <span key={tagIndex} className="tag">{tag}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="timeline-section">
                        <h3 className="timeline-title">🎓 Education</h3>
                        <div className="timeline" id="education-container">
                            {education.map((edu, index) => (
                                <div key={index} className="timeline-item fade-in">
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-content">
                                        <div className="timeline-header">
                                            <h4>{edu.degree}</h4>
                                            <span className="timeline-date">{edu.date}</span>
                                        </div>
                                        <p className="timeline-company">{edu.institution}</p>
                                        <p className="timeline-description">{edu.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experience
