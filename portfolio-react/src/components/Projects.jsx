import { Link } from 'react-router-dom'
import projectsData from '../data/projects.json'

function Projects() {
    // Show only 6 featured projects on homepage
    const featuredProjects = projectsData.projects.filter(p => p.featured).slice(0, 6)

    return (
        <section className="projects" id="projects">
            <div className="container">
                <h2 className="section-title">
                    Featured <span className="gradient-text">Projects</span>
                </h2>
                <p className="section-subtitle">A selection of my recent work</p>

                <div className="projects-grid">
                    {featuredProjects.map((project) => (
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
                                    View Details →
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="projects-footer">
                    <Link to="/projects" className="btn btn-secondary see-all-btn">
                        See All Projects →
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default Projects
