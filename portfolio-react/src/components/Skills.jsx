function Skills() {
    const skillCategories = [
        {
            title: "Fields",
            iconColor: "blue",
            skills: ["Machine Learning", "Computer Vision", "NLP", "Generative AI", "TinyML", "Embedded Systems", "Medical Imaging"]
        },
        {
            title: "Programming Languages",
            iconColor: "pink",
            skills: ["Python", "C++", "MATLAB", "C", "JavaScript", "React"]
        },
        {
            title: "Frameworks & Libraries",
            iconColor: "blue",
            skills: ["PyTorch", "TensorFlow", "Keras", "OpenCV", "YOLO", "MediaPipe", "SciPy", "ROS1/ROS2", "NodeRED"]
        },
        {
            title: "Developer Tools",
            iconColor: "pink",
            skills: ["Microsoft Azure", "AWS AutoGluon", "Google Colab", "Jupyter Notebook", "PyCharm", "VS Code"]
        },
        {
            title: "Hardware & Platforms",
            iconColor: "blue",
            skills: ["Arduino", "Raspberry Pi", "Jetson AGX Orin", "Linux", "Git", "Docker"]
        },
        {
            title: "Software & Design",
            iconColor: "pink",
            skills: ["Gazebo", "RViz", "SolidWorks", "Altium Designer", "MS Office", "Photoshop"]
        },
        {
            title: "Mathematics",
            iconColor: "blue",
            skills: ["Optimization", "Calculus", "Linear Algebra", "Probability & Statistics", "Numerical Methods", "Differential Equations"]
        },
        {
            title: "Languages",
            iconColor: "pink",
            skills: ["English (Professional)", "Sinhala (Native)"]
        }
    ]

    const getIcon = (index) => {
        switch (index) {
            case 0: // Fields - brain icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                )
            case 1: // Programming Languages - code icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                )
            case 2: // Frameworks - flask icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                )
            case 3: // Developer Tools - terminal icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                )
            case 4: // Hardware - chip icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                )
            case 5: // Software & Design - cube icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                )
            case 6: // Mathematics - calculator icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                )
            case 7: // Languages - globe icon
                return (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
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
