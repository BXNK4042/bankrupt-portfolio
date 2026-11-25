import { useEffect } from "react"
import { About } from "@/components/sections/about"
import { Awards } from "@/components/sections/awards"
import { Contact } from "@/components/sections/contact"
import { Experience } from "@/components/sections/experience"
import { Footer } from "@/components/sections/footer"
import { Hero } from "@/components/sections/hero"
import { Navbar } from "@/components/sections/navbar"
import { Projects } from "@/components/sections/projects"
import { SkillsSection } from "@/components/sections/skills"
import { TooltipProvider } from "@/components/ui/tooltip"
import { portfolio } from "@/data/portfolio"

export default function App() {
  useEffect(() => {
    document.title = `${portfolio.name} · Portfolio`
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", portfolio.summary)
  }, [])

  return (
    <TooltipProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <SkillsSection />
          <Awards />
          <Contact />
        </main>
        <Footer />
    </TooltipProvider>
  )
}
