function Skills() {
    const skillCategories = [
        {
            title: "Programming Languages",
            icon: "💻",
            skills: ["Python", "C/C++", "JavaScript", "MATLAB", "Verilog"]
        },
        {
            title: "Machine Learning",
            icon: "🧠",
            skills: ["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "Hugging Face"]
        },
        {
            title: "Robotics & Hardware",
            icon: "🤖",
            skills: ["ROS 2", "FPGA", "Raspberry Pi", "Arduino", "UR Robots"]
        },
        {
            title: "Tools & Platforms",
            icon: "🛠️",
            skills: ["Git", "Docker", "Linux", "AWS", "Weights & Biases"]
        }
    ]

    return (
        <section className="skills" id="skills">
            <div className="container">
                <h2 className="section-title">
                    Technologies & Tools <span className="gradient-text">I work with</span>
                </h2>
                <p className="section-subtitle">Building intelligent systems with cutting-edge technologies</p>

                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category fade-in">
                            <div className="category-header">
                                <span className="category-icon">{category.icon}</span>
                                <h3>{category.title}</h3>
                            </div>
                            <div className="skills-list">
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
