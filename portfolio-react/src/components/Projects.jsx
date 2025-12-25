import { useState } from 'react'
import { Link } from 'react-router-dom'
import projectsData from '../data/projects.json'

function Projects() {
    const [filter, setFilter] = useState('all')
    const projects = projectsData.projects

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category === filter)

    const categories = ['all', 'ai', 'robotics', 'hardware', 'web']

    return (
        <section className="projects" id="projects">
            <div className="container">
                <h2 className="section-title">
                    Featured <span className="gradient-text">Projects</span>
                </h2>
                <p className="section-subtitle">A selection of my recent work</p>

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
                                <img src={`/${project.image}`} alt={project.title} />
                                <div className="project-overlay">
                                    <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                            <div className="project-content">
                                <span className="project-category">
                                    {project.category === 'ai' ? 'AI/ML' : project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                                </span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                                <Link to={`/project/${project.id}`} className="project-view-link">
                                    View Details →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
