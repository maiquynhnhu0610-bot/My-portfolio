import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import WorkGrid from "@/components/WorkGrid"
import About from "@/components/About"
import Services from "@/components/Services"
import ContactForm from "@/components/ContactForm"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <WorkGrid />
      <About />
      <Services />
      <ContactForm />
      <Footer />
    </main>
  )
}
