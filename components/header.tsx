"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl">🍌</div>
            <span className="text-xl font-bold text-foreground">ImgEditor</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-foreground/80 hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#cases" className="text-foreground/80 hover:text-foreground transition-colors">
              Cases
            </Link>
            <Link href="#testimonials" className="text-foreground/80 hover:text-foreground transition-colors">
              Reviews
            </Link>
            <Link href="#faq" className="text-foreground/80 hover:text-foreground transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost">Sign In</Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-4">
            <Link href="#features" className="text-foreground/80 hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#cases" className="text-foreground/80 hover:text-foreground transition-colors">
              Cases
            </Link>
            <Link href="#testimonials" className="text-foreground/80 hover:text-foreground transition-colors">
              Reviews
            </Link>
            <Link href="#faq" className="text-foreground/80 hover:text-foreground transition-colors">
              FAQ
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="ghost">Sign In</Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
