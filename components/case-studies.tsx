import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const cases = [
  {
    title: "E-commerce Product",
    description: "Enhanced product photography with automatic background removal and color correction.",
    image: "/professional-product-photography-enhanced.jpg",
    results: "+45% Click Rate",
  },
  {
    title: "Portrait Photography",
    description: "Professional retouching and lighting adjustments for stunning portrait results.",
    image: "/professional-portrait-photography-enhanced.jpg",
    results: "10x Faster Editing",
  },
  {
    title: "Real Estate",
    description: "Architectural photography enhanced with HDR processing and perspective correction.",
    image: "/real-estate-interior-photography-enhanced.jpg",
    results: "+60% Engagement",
  },
]

export function CaseStudies() {
  return (
    <section id="cases" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Real Results from Real Users</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            See how professionals are using ImgEditor to transform their workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((caseStudy, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="relative overflow-hidden">
                <img
                  src={caseStudy.image || "/placeholder.svg"}
                  alt={caseStudy.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {caseStudy.results}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{caseStudy.title}</h3>
                <p className="text-muted-foreground mb-4">{caseStudy.description}</p>
                <button className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all">
                  View Case Study
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Decorative banana */}
        <div className="text-center mt-12 text-6xl opacity-30">🍌</div>
      </div>
    </section>
  )
}
