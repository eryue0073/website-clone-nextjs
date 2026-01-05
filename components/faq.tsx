import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What image formats are supported?",
    answer:
      "ImgEditor supports all major image formats including JPG, PNG, WebP, HEIC, and TIFF. Files can be up to 10MB in size for free accounts and 50MB for premium users.",
  },
  {
    question: "How does the AI enhancement work?",
    answer:
      "Our advanced AI analyzes your image and applies professional-grade enhancements including color correction, sharpness optimization, noise reduction, and intelligent exposure adjustments. The entire process takes just seconds.",
  },
  {
    question: "Are my images stored on your servers?",
    answer:
      "No, your privacy is our priority. Images are processed in real-time and immediately deleted from our servers. We never store, share, or use your images for any purpose other than the enhancement you requested.",
  },
  {
    question: "Can I use enhanced images commercially?",
    answer:
      "Yes! All images you enhance through ImgEditor are 100% yours to use however you like, including commercial purposes. You retain all rights to your original and enhanced images.",
  },
  {
    question: "What is the difference between free and premium plans?",
    answer:
      "Free users get 10 image enhancements per month with standard processing. Premium users enjoy unlimited enhancements, priority processing, larger file sizes (up to 50MB), batch processing, and access to advanced editing features.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes, we offer a 30-day money-back guarantee on all premium plans. If you're not satisfied with ImgEditor, simply contact our support team within 30 days of purchase for a full refund.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground text-pretty">Everything you need to know about ImgEditor</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <p className="text-foreground">
              Contact us at{" "}
              <a href="mailto:support@imgeditor.com" className="text-primary hover:underline">
                support@imgeditor.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
