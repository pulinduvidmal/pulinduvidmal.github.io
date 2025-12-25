function Skills() {
    const skillCategories = [
        {
            title: "Languages",
            iconColor: "blue",
            skills: ["Python", "C++", "MATLAB", "C", "JavaScript", "React"]
        },
        {
            title: "Frameworks & Libraries",
            iconColor: "pink",
            skills: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "YOLO", "MediaPipe", "SciPy"]
        },
        {
            title: "Tools & Platforms",
            iconColor: "blue",
            skills: ["Linux", "ROS1/ROS2", "Node-RED", "Git", "Docker"]
        },
        {
            title: "Mathematical Foundations",
            iconColor: "blue",
            skills: ["Optimization", "Linear Algebra"]
        }
    ]

    const getIcon = (index) => {
        switch (index) {
            case 0: // Languages - code icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                )
            case 1: // Frameworks - flask icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                )
            case 2: // Tools - terminal icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                )
            case 3: // Mathematical - book icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                )
            default:
                return null
        }
    }

    return (
        <section className="skills" id="skills">
            <div className="container">
                <h2 className="section-title">
                    Technologies & <span className="gradient-text">Tools</span>
                </h2>
                <p className="section-subtitle">I work with</p>

                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category fade-in">
                            <div className="skill-category-header">
                                <span className={`skill-icon ${category.iconColor}`}>
                                    {getIcon(index)}
                                </span>
                                <h4>{category.title}</h4>
                            </div>
                            <div className="skill-tags">
                                {category.skills.map((skill, skillIndex) => (
                                    <span key={skillIndex} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
