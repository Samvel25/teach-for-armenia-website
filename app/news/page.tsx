import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SocialLinks } from "@/components/social-links"

export default function NewsPage() {
  const newsItems = [
    {
      title: "New Cohort of Teacher-Leaders Begins Training",
      date: "January 2026",
      excerpt:
        "The newest cohort of Teacher-Leaders has begun their pre-service training, preparing to serve in schools across Armenia.",
      image: "/teachers-in-training-session-armenia.jpg",
    },
    {
      title: "Partnership Announcement with UNICEF Armenia",
      date: "December 2025",
      excerpt:
        "Teach For Armenia expands collaboration with UNICEF to strengthen education in under-resourced communities.",
      image: "/unicef-partnership-education-armenia.jpg",
    },
    {
      title: "Alumni-Ambassador Summit 2025",
      date: "November 2025",
      excerpt:
        "Over 200 alumni gathered to share experiences and strengthen their commitment to educational equity in Armenia.",
      image: "/professional-conference-armenia-education.jpg",
    },
    {
      title: "Tech4Armenia Launches in Syunik Region",
      date: "October 2025",
      excerpt:
        "Our STEM-focused track expands to bring high-quality science and technology education to border communities.",
      image: "/stem-education-classroom-technology.jpg",
    },
    {
      title: "Change-Based Learning Projects Showcase",
      date: "September 2025",
      excerpt: "Students across 10 regions presented their community innovation projects at the annual CBL showcase.",
      image: "/student-project-presentation-armenia.jpg",
    },
    {
      title: "Annual Report 2024 Released",
      date: "August 2025",
      excerpt:
        "Our latest annual report highlights the impact of our Teacher-Leaders and the growth of the alumni network.",
      image: "/annual-report-document-professional.jpg",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">News</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                This is where we share what's shaping Teach For Armenia in real time.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                From classrooms and communities across the country to national milestones and global collaborations, our
                News page highlights the moments, insights, and developments that move our work forward. Here you'll
                find updates on the Teach For Armenia National Service Program, stories from Teacher-Leaders and
                students, organizational announcements, and reflections on education, leadership, and nation-building in
                Armenia.
              </p>
              <p className="text-muted-foreground">
                We share news to remain transparent, accountable, and connected—to the communities we serve, the
                partners who stand with us, and the broader public invested in Armenia's future through education.
              </p>
            </div>
          </div>
        </section>

        {/* Social Media Follow */}
        <section className="py-8 bg-background border-b">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <p className="text-sm text-muted-foreground">Follow our work and ongoing updates:</p>
              <SocialLinks size="md" />
            </div>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {newsItems.map((item, i) => (
                <Card key={i} className="group hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="aspect-video bg-muted overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardDescription>{item.date}</CardDescription>
                    <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.excerpt}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
