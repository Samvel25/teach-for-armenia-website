"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SocialLinks } from "@/components/social-links"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null)

  const toggleMobileDropdown = (name: string) => {
    setOpenMobileDropdown(openMobileDropdown === name ? null : name)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="hidden md:block border-b border-border/40 bg-muted/30">
        <div className="mx-auto flex h-10 max-w-[1400px] items-center justify-between px-4 md:px-6">
          <p className="text-xs text-muted-foreground">
            Armenia's flagship Two-Year National Service Program in Education
          </p>
          <SocialLinks iconClassName="h-4 w-4" />
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 md:gap-8 md:px-6">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/eng-long-20version-20black-403x.png"
            alt="Teach For Armenia"
            width={200}
            height={40}
            className="h-8 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium whitespace-nowrap">
          {/* Our People Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary">
              Our People <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/leadership">Our Founder & Board</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/people?tab=team">Our Team</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/people?tab=teachers">Our Teacher-Leaders</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/people?tab=alumni">Our Alumni-Ambassadors</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/people?tab=partners">Our School Partners</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Our Program Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary">
              Our Program <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/program?tab=overview">Overview</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/program?tab=training">Training & Preparation</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/program?tab=tech4armenia">Tech4Armenia</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/program?tab=learning">Change-Based Learning</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/program?tab=credentials">Academic & Professional Credentials</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/artsakh">Our Work in Artsakh</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/promise" className="transition-colors hover:text-primary">
            Our 2050 Promise
          </Link>

          <Link href="/news" className="transition-colors hover:text-primary">
            News
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-primary">
              Partners <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/partners?tab=employment">Employment Partners</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/partners?tab=supporters">Our Supporters</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/reports" className="transition-colors hover:text-primary">
            Reports
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Button asChild variant="outline" size="sm">
            <Link href="/contact">Contact</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/apply">Apply Now</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border/40 bg-background p-4">
          <nav className="flex flex-col space-y-2">
            {/* Our People Mobile */}
            <div>
              <button
                onClick={() => toggleMobileDropdown("people")}
                className="flex items-center justify-between w-full text-sm font-medium py-2"
              >
                Our People
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMobileDropdown === "people" ? "rotate-180" : ""}`}
                />
              </button>
              {openMobileDropdown === "people" && (
                <div className="pl-4 space-y-2 pb-2">
                  <Link
                    href="/leadership"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Founder & Board
                  </Link>
                  <Link
                    href="/people?tab=team"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Team
                  </Link>
                  <Link
                    href="/people?tab=teachers"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Teacher-Leaders
                  </Link>
                  <Link
                    href="/people?tab=alumni"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Alumni-Ambassadors
                  </Link>
                  <Link
                    href="/people?tab=partners"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our School Partners
                  </Link>
                </div>
              )}
            </div>

            {/* Our Program Mobile */}
            <div>
              <button
                onClick={() => toggleMobileDropdown("program")}
                className="flex items-center justify-between w-full text-sm font-medium py-2"
              >
                Our Program
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMobileDropdown === "program" ? "rotate-180" : ""}`}
                />
              </button>
              {openMobileDropdown === "program" && (
                <div className="pl-4 space-y-2 pb-2">
                  <Link
                    href="/program?tab=overview"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Overview
                  </Link>
                  <Link
                    href="/program?tab=training"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Training & Preparation
                  </Link>
                  <Link
                    href="/program?tab=tech4armenia"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Tech4Armenia
                  </Link>
                  <Link
                    href="/program?tab=learning"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Change-Based Learning
                  </Link>
                  <Link
                    href="/program?tab=credentials"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Academic & Professional Credentials
                  </Link>
                  <Link
                    href="/artsakh"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Work in Artsakh
                  </Link>
                </div>
              )}
            </div>

            <Link href="/promise" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Our 2050 Promise
            </Link>
            <Link href="/news" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              News
            </Link>

            <div>
              <button
                onClick={() => toggleMobileDropdown("partners")}
                className="flex items-center justify-between w-full text-sm font-medium py-2"
              >
                Partners
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMobileDropdown === "partners" ? "rotate-180" : ""}`}
                />
              </button>
              {openMobileDropdown === "partners" && (
                <div className="pl-4 space-y-2 pb-2">
                  <Link
                    href="/partners?tab=employment"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Employment Partners
                  </Link>
                  <Link
                    href="/partners?tab=supporters"
                    className="block text-sm text-muted-foreground hover:text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Supporters
                  </Link>
                </div>
              )}
            </div>

            <Link href="/reports" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>
              Reports & Financials
            </Link>

            <div className="pt-4 flex flex-col space-y-2">
              <Button asChild variant="outline" onClick={() => setMobileMenuOpen(false)}>
                <Link href="/contact">Contact</Link>
              </Button>
              <Button asChild onClick={() => setMobileMenuOpen(false)}>
                <Link href="/apply">Apply Now</Link>
              </Button>
            </div>

            <div className="pt-4 border-t border-border/40">
              <p className="text-xs text-muted-foreground mb-3">Follow us</p>
              <SocialLinks />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
