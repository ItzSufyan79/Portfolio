import { Hero } from "@/components/hero"
import { Principles } from "@/components/principles"
import { Projects } from "@/components/projects"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionCounter } from "@/components/section-counter"
import { SectionDivider } from "@/components/section-divider"
import { StatusBar } from "@/components/status-bar"
import { Achievements } from "@/components/achievements"
import { Skills } from "@/components/skills"
import { Testimonial } from "@/components/testimonial"
import { Process } from "@/components/process"
import { AiDemo } from "@/components/ai-demo"
import { AiChat } from "@/components/ai-chat"
import { ParallaxDepth } from "@/components/parallax-depth"

export default function Home() {
  return (
    <>
      <Navbar />
      <SectionCounter />
      <main>
        <Hero />
        <StatusBar />
        <Achievements />
        <SectionDivider index={0} />
        <section id="skills" className="relative">
          <ParallaxDepth sectionId="skills" />
          <Skills />
        </section>
        <SectionDivider index={1} />
        <section id="principles" className="relative">
          <ParallaxDepth sectionId="principles" />
          <Principles />
        </section>
        <Testimonial />
        <SectionDivider index={2} />
        <div id="work">
          <Projects />
        </div>
        <SectionDivider index={3} />
        <Process />
        <div id="experience">
          <Experience />
        </div>
        <SectionDivider index={4} />
        <div id="contact">
          <Contact />
        </div>
      </main>
      <AiDemo />
      <Footer />
      <AiChat />
    </>
  )
}
