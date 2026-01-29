import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function ArtsakhPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 md:py-32">
          <div className="absolute inset-0 z-0">
            <Image src="/mountainous-landscape-of-nagorno-karabakh-armenia.jpg" alt="Nagorno-Karabakh landscape" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="container relative z-10 px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center space-y-6 text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
                Teach For Armenia's Work in Nagorno-Karabakh (Artsakh)
              </h1>
              <p className="text-2xl md:text-3xl font-medium">(2017–2023)</p>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl space-y-6">
              <p className="text-lg leading-relaxed">
                Teach For Armenia launched its efforts in Nagorno-Karabakh (Artsakh) in 2017, with a deep commitment to
                expanding educational opportunities in underserved communities. Through the placement of committed
                Teacher-Leaders, we invested in students, empowered educators, and built enduring partnerships with
                families, schools, and local leaders.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Between 2017 and 2023, our Teacher-Leaders served in communities across Nagorno-Karabakh (Artsakh),
                collaborating closely with stakeholders to strengthen learning environments and advance student
                potential. These years laid the groundwork for what became a long-term commitment to the region, one
                rooted in trust, resilience, and a shared belief in the transformative power of education.
              </p>
              <div className="pt-4">
                <Button asChild size="lg">
                  <Link href="/reports">Read the 5-Year Impact Report</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Education in Emergencies - 2020 */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold">Education in Emergencies</h2>
                  <p className="text-xl font-medium text-primary">(2020 War Response)</p>
                  <p className="text-lg leading-relaxed">
                    In the wake of the 2020 Artsakh War, Teach For Armenia launched a rapid-response{" "}
                    <em>Education in Emergencies</em> initiative to support forcibly displaced students across Artsakh
                    and Armenia. Recognizing the urgent need for both academic continuity and emotional healing, we
                    mobilized resources to meet students where they were, providing support and guidance.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Through this effort, we distributed over <strong>500 care packages</strong> to families and, in
                    partnership with the Armenian Missionary Association of America, provided tablets and internet
                    access to <strong>250 students</strong> who lacked digital connectivity, ensuring their continued
                    ability to learn remotely.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    In parallel, we partnered with local coalitions and mental health professionals to offer
                    trauma-informed teaching, social-emotional learning, and art therapy, including sand-art classes, to
                    help children process the psychological toll of war and rebuild a sense of safety, expression, and
                    community.
                  </p>
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src="/armenian-children-in-classroom-receiving-education.jpg"
                    alt="Education in Emergencies - 2020 response"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right to Education During Blockade */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden order-2 lg:order-1">
                  <Image
                    src="/armenian-school-children-studying-during-difficult.jpg"
                    alt="Right to Education During the Blockade"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-6 order-1 lg:order-2">
                  <h2 className="text-3xl md:text-4xl font-bold">Right to Education During the Blockade</h2>
                  <p className="text-xl font-medium text-primary">(December 2022–September 2023)</p>
                  <p className="text-lg leading-relaxed">
                    In September 2022, the Government of Azerbaijan launched a series of attacks on civilian communities
                    within the Republic of Armenia, specifically in the Gegharkunik, Syunik, and Vayots Dzor regions,
                    including areas where Teach For Armenia places Teacher-Leaders to work in partner schools.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    From December 2022 until September 2023, the Government of Azerbaijan imposed a total blockade of
                    Artsakh, severely disrupting access to food, healthcare, and education. Over{" "}
                    <strong>30,000 children</strong> were affected, in violation of their rights under international
                    law. The closure of the Goris–Stepanakert corridor paralyzed movement, making it impossible for
                    local and international organizations to operate.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Civilians were unable to return to their communities, and our staff, alumni, teachers, and students
                    found themselves trapped under siege conditions. Access to education was completely cut off, and our
                    communities endured severe malnutrition and critical health crises.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tragedy Statement */}
        <section className="py-16 md:py-20 bg-foreground text-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center space-y-6">
              <p className="text-lg md:text-xl leading-relaxed">
                During the forced and total displacement of Artsakh's people in September 2023, Teach For Armenia's
                students, communities, stakeholders, staff, teachers, and alumni were profoundly impacted. Tragically,
                some of our students lost their lives as a result of the indiscriminate shelling and bombing of civilian
                areas.
              </p>
              <p className="text-xl md:text-2xl font-medium pt-4">
                These are not just personal tragedies; they are violations of the fundamental rights of children to
                learn, to thrive, and to live in safety and dignity.
              </p>
            </div>
          </div>
        </section>

        {/* Education in Emergencies - 2023 */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold">Education in Emergencies</h2>
                  <p className="text-xl font-medium text-primary">(2023 Response & Onward)</p>
                  <p className="text-lg leading-relaxed">
                    In response to the 2023 forcible displacement of the Armenian population of Nagorno-Karabakh
                    (Artsakh), Teach For Armenia launched a coordinated emergency initiative to support students and
                    families as they resettled into new communities and began the long process of healing.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Building on lessons learned from our 2020 war response, we established the{" "}
                    <strong>405 Educational Alliance</strong>, a coalition of organizations dedicated to providing
                    comprehensive, wraparound support for forcibly displaced students. In close collaboration with the
                    Government of Armenia, we are working to transform public schools into local hubs of resilience,
                    coordinating access to education, psychosocial support, nutrition, and other essential services.
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    Our goal is to ensure that every child and family affected by displacement has the foundation they
                    need to begin rebuilding their lives with dignity and hope.
                  </p>
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                  <Image
                    src="/armenian-teachers-helping-displaced-students-in-cl.jpg"
                    alt="Education in Emergencies - 2023 response"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Map */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Our Impact in Nagorno-Karabakh (Artsakh)</h2>
            </div>
            <div className="mx-auto max-w-3xl">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-background shadow-lg">
                <Image
                  src="/map-of-nagorno-karabakh-artsakh-region-with-highli.jpg"
                  alt="Map of Teach For Armenia's impact in Nagorno-Karabakh"
                  fill
                  className="object-contain p-4"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Partnerships */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Partnerships in Action</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-xl">UNICEF Armenia</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Following the forcible displacement of over 100,000 people from Nagorno-Karabakh (Artsakh) in 2023,
                    including approximately 30,000 children, Teach For Armenia partnered with UNICEF Armenia to deliver
                    urgent educational and psychosocial support.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Drawing on its experience in emergency response, Teach For Armenia helped establish trauma-informed
                    frameworks within schools, embedding mental health services, social-emotional learning, and
                    therapeutic approaches such as art and play-based healing.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    This initiative complemented UNICEF Armenia's broader efforts, which included the distribution of
                    essential school kits and learning materials, as well as the delivery of teacher training in
                    trauma-sensitive practices.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-xl">World Bank in Armenia</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Since 2023, Teach For Armenia has served as a key implementation partner in a{" "}
                    <strong>$2.9 million World Bank-funded initiative</strong> to support teachers in providing
                    psycho-social support to displaced children from Nagorno-Karabakh (Artsakh) across more than 200
                    schools.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Co-led with Armenia's Ministry of Education and other key institutions, the initiative focuses on
                    building the capacity of school staff to embed mental health services into daily learning
                    environments, strengthening students' emotional resilience, fostering inclusion, and supporting
                    long-term societal integration.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    In parallel, Teach For Armenia is contributing to broader World Bank efforts to modernize Armenia's
                    education system, including improvements to school infrastructure and the advancement of STEM
                    curricula.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Support Our Work</h2>
              <p className="text-lg opacity-90 leading-relaxed">
                Help us continue providing education and support to displaced students and communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/donate">Donate Now</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  <Link href="/apply">Join Our Movement</Link>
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
