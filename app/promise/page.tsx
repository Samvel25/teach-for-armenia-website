import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PromisePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-foreground text-background py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our 2050 Promise</h1>
              <p className="text-xl text-background/90 leading-relaxed">
                This is the problem as we see it—and the promise we refuse to break.
              </p>
            </div>
          </div>
        </section>

        {/* The Problem */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
                Over half of Armenia's population is now concentrated around Yerevan, and much of the nation's wealth is
                centered within a few square kilometers of the capital. Across Armenia—and across Nagorno-Karabakh
                (Artsakh, 2017–2023)—villages have been dwindling as opportunity disappears.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                When schools weaken, families leave. When families leave, communities fade. And a nation built on
                concentrated opportunity becomes a nation at risk.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                The current reality is clear: too many students across Armenia still do not have access to an excellent
                education, and in rural communities, opportunity remains scarce. Teach For Armenia's Student Vision
                exists to change that—to ensure that where a child is born no longer determines what they can become,
                and that every community can build a future worth staying for.
              </p>
              <p className="text-lg font-semibold text-primary">
                But we believe transformation is possible. And we believe it will be led by the very students most often
                overlooked.
              </p>
            </div>
          </div>
        </section>

        {/* The Promise */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Here is our promise to a child born into one of our communities today:
              </h2>
              <div className="bg-foreground text-background p-8 md:p-12 rounded-lg">
                <p className="text-xl md:text-2xl leading-relaxed text-center">
                  <strong>By the time you are 25 years old, Armenia will be transformed—because of you.</strong>
                </p>
                <p className="text-lg text-background/90 leading-relaxed mt-6 text-center">
                  You will grow up equipped to tackle local problems using global solutions. You will learn how to lead,
                  how to build, and how to serve. Your commitment to civic responsibility will help galvanize a movement
                  for educational justice. The pride you carry for your community will spark local ingenuity—and the
                  Armenia you inherit as an adult will be radically different from the Armenia we know today, because of
                  your leadership, and the leadership of your peers, parents, teachers, and mentors.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What 2050 Promise Means */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl space-y-6">
              <h2 className="text-3xl font-bold mb-6">This is what "2050 Promise" means to us:</h2>
              <p className="text-xl font-semibold text-primary mb-8">
                Not a distant aspiration, but a generational promise.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                To deliver on it, Teach For Armenia develops Teacher-Leaders through our two-year National Service
                Program and trains them to use Change-Based Learning—so students don't just learn about the world, they
                learn how to change it. In every community, our goal is the same: to help children become the kind of
                citizens who strengthen their schools, their villages, and ultimately the nation.
              </p>

              <div className="border-l-4 border-primary pl-6 py-4 mt-8">
                <p className="text-xl font-semibold">Education is how we reverse decline.</p>
                <p className="text-xl font-semibold">Leadership is how we rebuild.</p>
                <p className="text-xl font-semibold">And students are how Armenia wins its future.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-foreground text-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-8">
              <h2 className="text-3xl font-bold">Join Us in Building This Future</h2>
              <p className="text-lg text-background/90">
                Be part of the generation that transforms Armenia through education.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/apply">Apply for National Service</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-background text-background hover:bg-background hover:text-foreground"
                >
                  <Link href="/program">Learn About Our Program</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
