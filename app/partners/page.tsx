import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PartnersTabs } from "@/components/partners-tabs"
import { Suspense } from "react"

export default function PartnersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Partners</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Together with our partners, we are building a stronger Armenia through education.
              </p>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <Suspense fallback={null}>
              <PartnersTabs />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
