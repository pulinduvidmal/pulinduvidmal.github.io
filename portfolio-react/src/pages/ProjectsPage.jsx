import { useState } from 'react'
import { Link } from 'react-router-dom'
import projectsData from '../data/projects.json'

function ProjectsPage() {
    const [filter, setFilter] = useState('all')
    const categories = ['all', 'ai', 'robotics', 'hardware', 'web']

    const filteredProjects = filter === 'all'
        ? projectsData.projects
        : projectsData.projects.filter(p =>
            Array.isArray(p.category) ? p.category.includes(filter) : p.category === filter
        )

    return (
        <section className="projects-page">
            <div className="container">
                <h1 className="section-title">
                    All <span className="gradient-text">Projects</span>
                </h1>
                <p className="section-subtitle">Explore my complete portfolio of work</p>

                <div className="project-filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat === 'all' ? 'All' : cat === 'ai' ? 'AI/ML' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="project-card fade-in" data-category={project.category}>
                            <div className="project-image">
                                {project.image && <img src={`/${project.image}`} alt={project.title} />}
                                <div className="project-overlay">
                                    <Link to={`/project/${project.id}`} className="project-link">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                            <div className="project-content">
                                <span className="project-category">
                                    {Array.isArray(project.category)
                                        ? project.category.map(c => c === 'ai' ? 'AI/ML' : c.toUpperCase()).join(' & ')
                                        : (project.category === 'ai' ? 'AI/ML' : project.category.toUpperCase())
                                    }
                                </span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                                <Link to={`/project/${project.id}`} className="project-details-link">
                                    More Details →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="back-home">
                    <Link to="/" className="btn btn-secondary">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default ProjectsPage
