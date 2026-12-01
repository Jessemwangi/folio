import { Analytics } from "@vercel/analytics/react"
import Contact from "./Components/Contact"
import About from "./Components/About"
import Footer from "./Components/Footer"
import Header from "./Components/Header"
import Hero from "./Components/Hero"
import HowIDeliver from "./Components/HowIDeliver"
import ProjectsList from "./Components/ProjectsList"
import WorkingWithAI from "./Components/WorkingWithAI"

function App() {


  return (
    <>
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen font-sans">
      <Header />
      <main className="container mx-auto max-w-5xl px-4 py-8">
        <Hero />
          <ProjectsList />
          <HowIDeliver />
          <WorkingWithAI />
          <About />
          <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
    </>
  )
}

export default App
