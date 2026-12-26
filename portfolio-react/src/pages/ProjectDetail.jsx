import { useParams, Link } from 'react-router-dom'
import projectsData from '../data/projects.json'

// Extended project details with full descriptions
const projectDetails = {
    'lumina-ai-tutor': {
        fullDescription: `Lumina – AI Tutor is an advanced AI system designed to provide a personalized learning experience for each student. It engages in natural conversations, understands the student's knowledge and preferences, and creates customized explanations, practice activities, and learning paths.`,
        features: [
            'Personalized learning paths tailored to individual student needs',
            'Natural language conversations using GPT-4 and Gemini',
            'Socratic-style hints to encourage critical thinking',
            'Adaptive difficulty based on student performance',
            'Real-time feedback and progress tracking'
        ],
        technologies: [
            { name: 'PyTorch', desc: 'Deep learning framework for model training' },
            { name: 'GPT-4 & Gemini', desc: 'Large language models for conversation' },
            { name: 'React', desc: 'Frontend user interface' }
        ]
    },
    'blind-guide': {
        fullDescription: `A smart glass and cane system that helps blind users navigate indoor environments independently. YOLOv8 detects obstacles, and BLIP and GPT-4 generate contextual scene descriptions that are spoken back to the user.`,
        features: [
            'Real-time object detection using YOLOv8',
            'Scene understanding with BLIP vision-language model',
            'Natural language descriptions via GPT-4',
            'Audio feedback for obstacle avoidance',
            'Hazard alerts and environment awareness'
        ],
        award: '🏆 First Runners-up - Sri Lanka Circuits Challenge 2024 (IEEE Sri Lanka ChallengeSphere)'
    },
    'slrc-vision': {
        fullDescription: `A computer vision system built for SLRC 2024 that identifies 3D objects and their colors with deep learning and OpenCV, and guides a robotic gripper using visual feedback.`,
        features: [
            'MobileNetV2 object detection with quantization-aware training',
            'Real-time computer vision on Raspberry Pi',
            'PID-controlled robotic gripper for precise manipulation',
            '3D object and color identification with OpenCV'
        ],
        award: '🤖 Finalist - Sri Lanka Robotics Challenge (SLRC) 2024'
    },
    'speech-robot': {
        fullDescription: `This project integrates OpenAI's Whisper model with a UR10 robotic arm to enable speech-controlled automation. Users give voice commands, which are transcribed using Whisper and processed by a Flask server to control the UR10 robot. The robot then performs specific assembly tasks based on the detected command.`,
        features: [
            'Voice command recognition using finetuned Whisper ASR',
            '98% transcription accuracy for assembly task commands',
            'Real-time speech-to-robot control pipeline',
            'Flask server for command processing',
            'UR10 robotic arm integration via URBasic'
        ]
    },
    'criminal-face': {
        fullDescription: `Stable Diffusion-based forensic facial synthesis system using textual inversion and LoRA finetuning for law enforcement applications. This project enables generating realistic facial sketches from textual descriptions.`,
        features: [
            'Stable Diffusion for image generation',
            'Textual inversion for style embedding',
            'LoRA finetuning for domain adaptation',
            'ONNX optimization for inference'
        ],
        award: '🎯 Top 30 out of 150 teams - IEEE IES Generative AI Challenge 2024'
    },
    'ecm-analysis': {
        fullDescription: `Research at Old Dominion University, supervised by Dr. Dushan Wadduwage, on comparing ECM signatures in microscope and fiber-probe images. A deep learning pipeline quantifies features such as collagen and elastin from noisy, low-resolution in-vivo Lightcore fiber-probe images.`,
        features: [
            'Shared embedding space for fiber-probe and microscope image patches',
            'Contrastive and regression-based training objectives',
            'Scoring network with uncertainty estimates to support clinical trust',
            'Image registration and simulated data for semi-supervised training',
            'Fiber orientation and structure analysis'
        ],
        badge: '🎓 Final Year Research Project'
    }
}

function ProjectDetail() {
    const { projectId } = useParams()
    const project = projectsData.projects.find(p => p.id === projectId)
    const details = projectDetails[projectId] || {}

    if (!project) {
        return (
            <main className="project-detail" style={{ paddingTop: '120px' }}>
                <div className="container">
                    <h1>Project not found</h1>
                    <Link to="/" className="btn btn-primary">Back to Home</Link>
                </div>
            </main>
        )
    }

    return (
        <main className="project-detail" style={{ paddingTop: '120px' }}>
            <div className="container">
                <Link to="/#projects" className="back-link">← Back to Projects</Link>

                <div className="project-detail-header fade-in">
                    <span className="project-category">
                        {Array.isArray(project.category)
                            ? project.category.map(c => c === 'ai' ? 'AI/ML' : c.toUpperCase()).join(' & ')
                            : (project.category === 'ai' ? 'AI/ML' : project.category.charAt(0).toUpperCase() + project.category.slice(1))
                        }
                    </span>
                    <h1>{project.title}</h1>
                    <div className="project-tech">
                        {project.tech.map((tech, index) => (
                            <span key={index} className="tech-tag">{tech}</span>
                        ))}
                    </div>
                </div>

                <div className="project-detail-image fade-in">
                    {project.image && <img src={`/${project.image}`} alt={project.title} />}
                </div>

                <div className="project-detail-content fade-in">
                    <h2>About the Project</h2>
                    <p>{details.fullDescription || project.description}</p>

                    {details.features && (
                        <>
                            <h3>Key Features</h3>
                            <ul>
                                {details.features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>
                        </>
                    )}

                    {details.technologies && (
                        <>
                            <h3>Technologies Used</h3>
                            <ul>
                                {details.technologies.map((tech, index) => (
                                    <li key={index}><strong>{tech.name}</strong> - {tech.desc}</li>
                                ))}
                            </ul>
                        </>
                    )}

                    {details.badge && (
                        <>
                            <h3>Project Type</h3>
                            <p><strong>{details.badge}</strong></p>
                        </>
                    )}

                    {project.contributions && (
                        <>
                            <h3>My Contributions</h3>
                            <ul>
                                {project.contributions.map((contribution, index) => (
                                    <li key={index}>{contribution}</li>
                                ))}
                            </ul>
                        </>
                    )}

                    {details.award && (
                        <>
                            <h3>Achievement</h3>
                            <p><strong>{details.award}</strong></p>
                        </>
                    )}

                    <div className="project-links">
                        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                            View on GitHub
                        </a>}
                        {project.demo && (
                            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                View Demo
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default ProjectDetail
