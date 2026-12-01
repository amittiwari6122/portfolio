import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from './utils/gsap'
import { initMotionState } from './utils/motionState'
import { MotionProvider } from './hooks/useMotion'
import SvgDefs from './components/SvgDefs'
import Background from './components/Background'
import WebGLScene from './components/WebGLScene'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import SpiralPath from './components/SpiralPath'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Marquee from './components/Marquee'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'

function Site() {
  const [ready, setReady] = useState(false)
  const [loaderDone, setLoaderDone] = useState(false)
  const [modal, setModal] = useState(null)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    return initMotionState()
  }, [])

  // Recalculate every trigger once fonts and the reveal are settled
  useEffect(() => {
    if (!ready) return undefined
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('load', onLoad)
    }
  }, [ready])

  const openProject = useCallback((project, source) => setModal({ project, source }), [])
  const closeProject = useCallback(() => setModal(null), [])
  const onReveal = useCallback(() => setReady(true), [])
  const onLoaded = useCallback(() => setLoaderDone(true), [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SvgDefs />
      <Background />
      <WebGLScene />
      {!loaderDone && <Preloader onReveal={onReveal} onComplete={onLoaded} />}
      <CustomCursor />
      <ScrollProgress />
      <Navbar ready={ready} />

      <main id="main">
        <SpiralPath />
        <Hero ready={ready} />
        <About />
        <Skills />
        <Marquee />
        <Experience />
        <Projects onOpen={openProject} />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />
      <ProjectModal state={modal} onClose={closeProject} />
    </>
  )
}

export default function App() {
  return (
    <MotionProvider>
      <Site />
    </MotionProvider>
  )
}
