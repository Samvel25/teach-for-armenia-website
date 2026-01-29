import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Linkedin } from "lucide-react"
import Link from "next/link"

export default function LeadershipPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Founder & Board of Directors</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The leadership behind Teach For Armenia—visionaries, builders, and public servants committed to
                transforming education in Armenia.
              </p>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-3xl font-bold mb-8">Our Founder</h2>

              <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-1">
                  <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                    <img
                      src="/professional-portrait-woman-founder-armenian.jpg"
                      alt="Larisa Hovannisian, Founder"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">Larisa Hovannisian</h3>
                      <p className="text-muted-foreground">Founder & CEO</p>
                    </div>
                    <Link
                      href="https://www.linkedin.com/in/larisahovannisian/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Larisa Hovannisian's LinkedIn profile"
                    >
                      <Linkedin className="h-5 w-5" />
                    </Link>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                  <p className="text-lg leading-relaxed">
                    Larisa Hovannisian founded Teach For Armenia in 2013 with a bold vision: to build a movement of
                    Armenia's most promising leaders who would commit to serving in the nation's most under-resourced
                    schools and communities.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    Born and raised in the United States, Larisa moved to Armenia driven by a deep conviction that the
                    country's future depends on the quality of its education system and the commitment of its people to
                    serve where they are needed most.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    Under her leadership, Teach For Armenia has grown from a small pilot program to Armenia's flagship
                    National Service Program in Education, now part of the Armenia Education Initiative (AEI). The
                    organization has trained over 550 teacher-leaders who have reached more than 30,000 students across
                    all ten regions of Armenia.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    As the 36th partner of the global Teach For All network, Teach For Armenia stands alongside nations
                    that treat education not as a sector, but as a strategic pillar of national survival and renewal.
                    Larisa continues to lead the organization with the same conviction that drove her to start it: that
                    nation-building begins with children, and leadership begins with service.
                  </p>
                  <div className="border-l-4 border-primary pl-6 py-2 mt-6">
                    <p className="font-semibold text-lg italic">
                      "Not a charity. A duty. Not a job. A national calling."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Board of Directors Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Board of Directors</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Our Board of Directors brings together accomplished leaders from diverse sectors—education, business,
                  policy, and philanthropy—united by their commitment to Armenia's future through education.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    name: "Board Member 1",
                    title: "Board Chair",
                    organization: "Organization Name",
                    bio: "Background in education policy and philanthropy. Former advisor to government education initiatives.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 2",
                    title: "Vice Chair",
                    organization: "Organization Name",
                    bio: "Technology entrepreneur and investor. Committed to expanding educational opportunity through innovation.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 3",
                    title: "Treasurer",
                    organization: "Organization Name",
                    bio: "Finance executive with expertise in nonprofit governance and strategic planning.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 4",
                    title: "Secretary",
                    organization: "Organization Name",
                    bio: "Legal expert specializing in education law and organizational development.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 5",
                    title: "Board Member",
                    organization: "Organization Name",
                    bio: "Public servant with extensive experience in government and civil society leadership.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 6",
                    title: "Board Member",
                    organization: "Organization Name",
                    bio: "Diaspora leader dedicated to strengthening Armenia through education and community building.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 7",
                    title: "Board Member",
                    organization: "Organization Name",
                    bio: "Education researcher and former school administrator with deep expertise in teacher development.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 8",
                    title: "Board Member",
                    organization: "Organization Name",
                    bio: "Business leader and philanthropist committed to social impact and national development.",
                    linkedin: "#",
                  },
                  {
                    name: "Board Member 9",
                    title: "Board Member",
                    organization: "Organization Name",
                    bio: "Teach For Armenia alumna now serving in education leadership, bringing firsthand program experience.",
                    linkedin: "#",
                  },
                ].map((member, i) => (
                  <Card key={i} className="group hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-full aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                        <img
                          src={`/placeholder-xw0d9.png?height=300&width=300&query=professional headshot business leader ${i + 1}`}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle>{member.name}</CardTitle>
                          <CardDescription>
                            {member.title}
                            <br />
                            <span className="text-xs">{member.organization}</span>
                          </CardDescription>
                        </div>
                        <Link
                          href={member.linkedin}
                          className="text-muted-foreground hover:text-primary transition-colors"
                          aria-label={`${member.name}'s LinkedIn profile`}
                        >
                          <Linkedin className="h-5 w-5" />
                        </Link>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{member.bio}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Advisory Council Section */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-6xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Advisory Council</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Distinguished advisors who provide strategic guidance and expertise to support Teach For Armenia's
                  mission.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Advisor 1", role: "Education Expert" },
                  { name: "Advisor 2", role: "Policy Advisor" },
                  { name: "Advisor 3", role: "Diaspora Leader" },
                  { name: "Advisor 4", role: "Business Leader" },
                  { name: "Advisor 5", role: "Academic Partner" },
                  { name: "Advisor 6", role: "International Partner" },
                  { name: "Advisor 7", role: "Community Leader" },
                  { name: "Advisor 8", role: "Strategic Advisor" },
                ].map((advisor, i) => (
                  <Card key={i} className="text-center p-4">
                    <div className="w-20 h-20 mx-auto bg-muted rounded-full mb-3 overflow-hidden">
                      <img
                        src={`/professional-headshot-advisor-.jpg?height=80&width=80&query=professional headshot advisor ${i + 1}`}
                        alt={advisor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-semibold text-sm">{advisor.name}</h4>
                    <p className="text-xs text-muted-foreground">{advisor.role}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-12 md:py-16 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
              <p className="text-lg mb-8 opacity-90">
                Whether you want to serve as a Teacher-Leader, support our work, or explore partnership opportunities,
                there's a place for you in building Armenia's future through education.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center rounded-md bg-background text-foreground px-6 py-3 font-medium hover:bg-background/90 transition-colors"
                >
                  Apply Now
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-primary-foreground/30 px-6 py-3 font-medium hover:bg-primary-foreground/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
