import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SocialLinks } from "@/components/social-links"

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and Mission */}
          <div className="space-y-4">
            <Image
              src="/images/eng-long-20version-20black-403x.png"
              alt="Teach For Armenia"
              width={180}
              height={36}
              className="h-7 w-auto"
            />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Armenia's flagship Two-Year National Service Program in Education. Building a corps of teacher-leaders for
              Armenia's future.
            </p>
            <SocialLinks className="pt-2" />
          </div>

          {/* Quick Links - Updated links to match new navigation structure */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/people/team" className="text-muted-foreground hover:text-foreground transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/program" className="text-muted-foreground hover:text-foreground transition-colors">
                  Our Program
                </Link>
              </li>
              <li>
                <Link href="/2050-promise" className="text-muted-foreground hover:text-foreground transition-colors">
                  Our 2050 Promise
                </Link>
              </li>
              <li>
                <Link href="/artsakh" className="text-muted-foreground hover:text-foreground transition-colors">
                  Artsakh
                </Link>
              </li>
              <li>
                <Link href="/impact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Impact
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-muted-foreground hover:text-foreground transition-colors">
                  News
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h3 className="font-semibold mb-4">Get Involved</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/apply" className="text-muted-foreground hover:text-foreground transition-colors">
                  Apply for National Service
                </Link>
              </li>
              <li>
                <Link
                  href="/partners/employment"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Employment Partners
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-muted-foreground hover:text-foreground transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to receive updates about our work and impact.
            </p>
            <form className="space-y-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit" className="w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Teach For Armenia. Part of Armenia Education Initiative. 36th Partner of
              Teach For All.
            </p>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <Link href="/reports" className="hover:text-foreground transition-colors">
                Reports & Financials
              </Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
