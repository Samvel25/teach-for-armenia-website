import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Users, School, Target, Award } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-foreground text-background py-24 md:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                  Not a charity. A duty.
                </h1>
                <p className="text-xl md:text-2xl font-medium text-background/90">Not a job. A national calling.</p>
              </div>

              <p className="text-lg md:text-xl text-background/80 max-w-3xl mx-auto leading-relaxed">
                Teach For Armenia—now part of Armenia Education Initiative (AEI)—is Armenia's flagship Two-Year National
                Service Program in Education. As the 36th partner of the global Teach For All network, we stand
                alongside nations that treat education not as a sector, but as a strategic pillar of national survival
                and renewal.
              </p>

              <p className="text-base text-background/70 max-w-3xl mx-auto leading-relaxed">
                This program is for those who believe that serving Armenia means serving where the country needs you
                most. After more than a decade of impact, we are no longer asking whether change is possible. We are
                bringing together the people who will make it inevitable.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" variant="secondary" className="text-base">
                  <Link href="/apply">Apply for National Service</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-background text-background hover:bg-background hover:text-foreground"
                >
                  <Link href="/promise">Why Education Is Nation-Building</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why National Service */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Why National Service in Education</h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                Nations are built by people who show up where and when it's hardest.
              </p>
              <div className="prose prose-lg max-w-none space-y-4 text-foreground/90">
                <p className="leading-relaxed">
                  Armenia faces deep educational inequality—between rural and urban communities, between opportunity and
                  neglect. These gaps are not accidental. And they will not close without deliberate service.
                </p>
                <p className="leading-relaxed">
                  The Teach For Armenia National Service Program exists because education is not a side issue—it is
                  national infrastructure. Who teaches our children determines who leads our country.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What You Commit To / What You Become - Two Column */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* What You Commit To */}
              <div className="space-y-6 text-center">
                <h2 className="text-2xl md:text-3xl font-bold">What You Commit To</h2>
                <ul className="space-y-4">
                  {[
                    "Two years of full-time service in a high-need public school",
                    "Teaching, mentoring, and leading in under-resourced communities",
                    "Living alongside the people you serve",
                    "Upholding excellence, discipline, and responsibility",
                    "Preparing not just students—but yourself—for lifelong leadership",
                  ].map((item, index) => (
                    <li key={index} className="text-foreground/90 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-sm font-semibold pt-4 border-t">
                  This is not volunteering.
                  <br />
                  This is service with consequences.
                </p>
              </div>

              {/* What You Become */}
              <div className="space-y-6 text-center">
                <h2 className="text-2xl md:text-3xl font-bold">What You Become</h2>
                <p className="text-foreground/90 leading-relaxed">
                  By the end of two years, Teacher-Leaders emerge with:
                </p>
                <ul className="space-y-4">
                  {[
                    "Proven leadership under pressure",
                    "Deep understanding of Armenia's systemic challenges and opportunities",
                    "Professional teaching credentials",
                    "A lifelong obligation to act",
                  ].map((item, index) => (
                    <li key={index} className="text-foreground/90 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-sm font-semibold pt-4 border-t">
                  You leave with more than experience.
                  <br />
                  You leave with earned authority.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Stats - Updated stats to match new content */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Impact That Lasts</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <Card className="border-2">
                <CardContent className="pt-6 text-center">
                  <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-4xl font-bold mb-2">30,000+</div>
                  <p className="text-sm text-muted-foreground">Students reached every year</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6 text-center">
                  <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-4xl font-bold mb-2">550+</div>
                  <p className="text-sm text-muted-foreground">Alumni leaders</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6 text-center">
                  <Target className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-4xl font-bold mb-2">10</div>
                  <p className="text-sm text-muted-foreground">Regions served</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6 text-center">
                  <School className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-4xl font-bold mb-2">70%</div>
                  <p className="text-sm text-muted-foreground">Alumni remain in education or public service</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 max-w-3xl mx-auto text-center space-y-4">
              <p className="text-lg text-muted-foreground font-medium">But the real impact is harder to measure:</p>
              <div className="space-y-2 text-foreground/80">
                <p>Communities re-engaging with schools.</p>
                <p>Children daring to imagine futures of choice.</p>
                <p>A growing corps of Armenians who have served—and will lead.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-foreground text-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Call to Service</h2>
              <div className="space-y-4 text-lg text-background/90">
                <p>If you believe Armenia's future is built, not promised—</p>
                <p>If you believe leadership begins with responsibility—</p>
              </div>
              <p className="text-2xl font-semibold">Serve where it matters most.</p>
              <Button asChild size="lg" variant="secondary" className="mt-8">
                <Link href="/apply">Apply for National Service</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
