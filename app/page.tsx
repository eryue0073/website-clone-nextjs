import { HeroSection } from "@/components/hero-section"
import { UploadSection } from "@/components/upload-section"
import { CaseStudies } from "@/components/case-studies"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <UploadSection />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  )
}
