import Hero from '../components/Hero'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import News from '../components/News'
import Blog from '../components/Blog'
import Contact from '../components/Contact'

function Home() {
    return (
        <main>
            <Hero />
            <Experience />
            <Projects />
            <News />
            <Skills />
            <Blog />
            <Contact />
        </main>
    )
}

export default Home
