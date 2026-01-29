"use client"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export function PartnersTabs() {
  const searchParams = useSearchParams()
  const tab = searchParams.get("tab") || "employment"

  return (
    <Tabs value={tab} className="space-y-8">
      <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 h-auto">
        <TabsTrigger value="employment" className="text-sm py-3" asChild>
          <Link href="/partners?tab=employment">Employment Partners</Link>
        </TabsTrigger>
        <TabsTrigger value="supporters" className="text-sm py-3" asChild>
          <Link href="/partners?tab=supporters">Our Supporters</Link>
        </TabsTrigger>
      </TabsList>

      {/* Employment Partners */}
      <TabsContent value="employment" className="space-y-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="text-3xl font-bold">Employment Partners</h2>
          <p className="text-xl text-muted-foreground">Hiring Leaders Who Have Earned Responsibility</p>
          <p className="text-foreground/90 leading-relaxed">
            Graduates of the Teach For Armenia National Service Program—our Alumni–Ambassadors—are among the most
            sought-after early- and mid-career professionals in Armenia's public, private, and social sectors.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            Through two years of full-time service in high-need public schools, alumni develop a rare combination of
            skills that translate across industries and institutions.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <h3 className="text-2xl font-bold mb-6">Why Employers Partner With Us</h3>
          <p className="text-foreground/90 mb-4">Teach For Armenia alumni bring:</p>
          <ul className="space-y-3 mb-8">
            {[
              "Proven leadership in complex, high-stakes environments",
              "Strong communication and stakeholder management skills",
              "Data-driven problem-solving and adaptive execution",
              "Team leadership, coaching, and performance management experience",
              "Cultural fluency across Armenia's diverse communities",
              "Resilience, accountability, and ethical judgment earned through service",
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground italic">
            Employers consistently tell us that alumni arrive ready to lead, able to navigate ambiguity, take ownership,
            and deliver results.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <h3 className="text-2xl font-bold mb-6">Where Our Alumni Work</h3>
          <p className="text-foreground/90 mb-4">Our alumni go on to roles across:</p>
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            {[
              "Education leadership and school administration",
              "Government and public policy",
              "NGOs and international organizations",
              "Technology and innovation",
              "Consulting, finance, and entrepreneurship",
            ].map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                <span className="text-foreground/90">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-foreground/90">
            Many continue working in education and public service. Others apply their skills in the private
            sector—bringing a systems mindset and a strong sense of responsibility wherever they go.
          </p>
        </div>

        <div className="mx-auto max-w-4xl bg-muted/50 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Partner With Us</h3>
          <p className="text-foreground/90 mb-4">By becoming an Alumni Employment Partner, organizations gain:</p>
          <ul className="space-y-3 mb-6">
            {[
              "Access to a vetted pool of mission-driven, high-performing professionals",
              "Opportunities to engage with alumni through events and networking",
              "A role in supporting Armenia's next generation of leaders",
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
          <p className="font-semibold">
            If you are seeking talent with both competence and character, we invite you to partner with us.
          </p>
          <Button asChild className="mt-6">
            <Link href="/contact">Contact Us About Partnership</Link>
          </Button>
        </div>
      </TabsContent>

      {/* Our Supporters */}
      <TabsContent value="supporters" className="space-y-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="text-3xl font-bold">Our Supporters</h2>
          <p className="text-xl text-muted-foreground">Standing With the Work</p>
          <p className="text-foreground/90 leading-relaxed">
            Teach For Armenia's impact is made possible by a community of supporters who believe that education is
            national infrastructure—and that serious challenges require long-term, disciplined investment.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            Our supporters include individuals, families, foundations, corporations, and institutional partners in
            Armenia and across the diaspora. They stand with us not for visibility, but for results.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <h3 className="text-2xl font-bold mb-6">Funding Partners</h3>
          <p className="text-foreground/90 mb-4">
            Our funding partners provide the resources that sustain the Teach For Armenia National Service Program and
            the broader work of the Armenia Education Initiative. Their support enables us to:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Recruit and train exceptional Teacher-Leaders",
              "Sustain two years of full-time national service",
              "Strengthen public schools in under-resourced communities",
              "Develop future leaders across sectors",
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground italic">
            This support is paired with rigorous accountability, transparency, and annual financial and programmatic
            audits.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <h3 className="text-2xl font-bold mb-6">Strategic Partners</h3>
          <p className="text-foreground/90 mb-4">Our strategic partners contribute more than funding. They bring:</p>
          <ul className="space-y-3 mb-6">
            {[
              "Expertise and institutional knowledge",
              "Access to networks and platforms",
              "Thought partnership on systems change",
              "Long-term collaboration aligned with shared values",
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-foreground/90">
            Together, we work to strengthen education, leadership, and opportunity across Armenia.
          </p>
        </div>

        <div className="mx-auto max-w-4xl bg-foreground text-background rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">A Shared Commitment</h3>
          <p className="text-background/90 mb-6">
            We are grateful to every supporter who chooses to invest in people, institutions, and long-term change. This
            work is demanding, and the stakes are high—but when partners move in step, impact compounds.
          </p>
          <p className="font-semibold mb-6">
            If you are interested in supporting Teach For Armenia—financially or strategically—we invite you to join us.
          </p>
          <Button asChild variant="secondary">
            <Link href="/donate">Support Our Work</Link>
          </Button>
        </div>
      </TabsContent>
    </Tabs>
  )
}
