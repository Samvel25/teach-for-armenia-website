import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProgramTabs } from "@/components/program-tabs"
import { Suspense } from "react"

export default function ProgramPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Program</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A two-year, full-time leadership commitment in Armenia's public education system—placing exceptional
                people where the country needs them most.
              </p>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <Suspense fallback={<div className="text-center py-8">Loading...</div>}>
              <ProgramTabs />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
