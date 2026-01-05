import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Product Photographer",
    content:
      "This tool has completely transformed my workflow. What used to take hours now takes minutes. The AI enhancement is incredibly accurate.",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    content:
      "Our team uses ImgEditor daily for all our social media content. The consistency and quality are outstanding. Highly recommended!",
    rating: 5,
    avatar: "MC",
  },
  {
    name: "Emma Rodriguez",
    role: "Freelance Designer",
    content:
      "I was skeptical at first, but the results speak for themselves. The automatic enhancements are spot-on, and it saves me so much time.",
    rating: 5,
    avatar: "ER",
  },
  {
    name: "James Wilson",
    role: "Real Estate Agent",
    content:
      "Property photos look amazing after processing through ImgEditor. My listings get significantly more attention now.",
    rating: 5,
    avatar: "JW",
  },
  {
    name: "Lisa Thompson",
    role: "Content Creator",
    content:
      "The best investment for my content creation business. Simple to use, powerful results, and the banana theme makes me smile!",
    rating: 5,
    avatar: "LT",
  },
  {
    name: "David Park",
    role: "E-commerce Owner",
    content:
      "Increased our product page conversions by 40%. The enhanced images look so professional. Worth every penny.",
    rating: 5,
    avatar: "DP",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Loved by Thousands of Users</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Join the community of professionals who trust ImgEditor for their image enhancement needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
