import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🍌</span>
              ImgEditor
            </h3>
            <p className="text-sm text-secondary-foreground/70">
              Professional AI-powered image enhancement for everyone.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#features" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#cases" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="#faq" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-secondary-foreground/70">© 2026 ImgEditor. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground text-sm">
              Twitter
            </Link>
            <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground text-sm">
              Instagram
            </Link>
            <Link href="#" className="text-secondary-foreground/70 hover:text-secondary-foreground text-sm">
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
