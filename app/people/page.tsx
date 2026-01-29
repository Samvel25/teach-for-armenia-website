import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Linkedin } from "lucide-react"
import Link from "next/link"

export default function PeoplePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our People</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The heart of Teach For Armenia is our community—our team, our teacher-leaders, our alumni, and our
                school partners who work together to build Armenia's future through education.
              </p>
            </div>
          </div>
        </section>

        {/* Tabs Navigation */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <Tabs defaultValue="team" className="space-y-8">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 lg:grid-cols-4 h-auto">
                <TabsTrigger value="team" className="text-sm py-3">
                  Our Team
                </TabsTrigger>
                <TabsTrigger value="teachers" className="text-sm py-3">
                  Teacher-Leaders
                </TabsTrigger>
                <TabsTrigger value="alumni" className="text-sm py-3">
                  Alumni-Ambassadors
                </TabsTrigger>
                <TabsTrigger value="partners" className="text-sm py-3">
                  School Partners
                </TabsTrigger>
              </TabsList>

              <TabsContent value="team" className="space-y-8">
                <div className="mx-auto max-w-4xl space-y-6">
                  <h2 className="text-3xl font-bold">Our Team</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Teach For Armenia is led by a team of builders, educators, and operators who believe that
                    nation-building is a discipline, not a slogan.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    Our team brings together former teachers, public servants, policy thinkers, and systems leaders—many
                    of them alumni of the Teach For Armenia National Service Program itself. They have taught in
                    Armenia's classrooms, worked alongside school leaders and communities, and understand firsthand the
                    realities of public education across the country.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    What unites us is a shared standard: excellence in service. We operate with urgency, accountability,
                    and long-term commitment—because the work we do shapes the future of the Republic. From recruiting
                    and training teacher-leaders, to supporting schools, to building national partnerships, our team
                    works every day to ensure that talent, resources, and leadership are directed where they are needed
                    most.
                  </p>
                  <div className="border-l-4 border-primary pl-6 py-2">
                    <p className="font-semibold text-lg">We are not here to manage programs.</p>
                    <p className="font-semibold text-lg">
                      We are here to build institutions, develop leaders, and strengthen Armenia through education.
                    </p>
                  </div>
                </div>

                {/* Team profiles with LinkedIn links */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto pt-8">
                  {[
                    { name: "Team Member 1", title: "Executive Director", linkedin: "#" },
                    { name: "Team Member 2", title: "Director of Programs", linkedin: "#" },
                    { name: "Team Member 3", title: "Director of Recruitment", linkedin: "#" },
                    { name: "Team Member 4", title: "Director of Training", linkedin: "#" },
                    { name: "Team Member 5", title: "Director of Partnerships", linkedin: "#" },
                    { name: "Team Member 6", title: "Director of Operations", linkedin: "#" },
                  ].map((member, i) => (
                    <Card key={i} className="group hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="w-full aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                          <img
                            src={`/professional-headshot-person.png?height=300&width=300&query=professional headshot person ${i + 1}`}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle>{member.name}</CardTitle>
                            <CardDescription>{member.title}</CardDescription>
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
                        <p className="text-sm text-muted-foreground">
                          Brief bio and background information about their journey with Teach For Armenia.
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="teachers" className="space-y-8">
                <div className="mx-auto max-w-4xl space-y-6">
                  <h2 className="text-3xl font-bold">Our Teacher-Leaders</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Teacher-Leaders are the backbone of the Teach For Armenia National Service Program.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    They are Armenia's brightest graduates and emerging professionals who make a deliberate choice: to
                    commit two years of their lives to serving children and communities that have been historically
                    under-resourced. They come from diverse academic and professional backgrounds, but they share a
                    common belief—that education is a national responsibility, and leadership begins with service.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    Our Teacher-Leaders teach full-time in public schools across Armenia, often in rural or border
                    communities. They take on the hardest classrooms, work under real constraints, and hold themselves
                    to high standards of excellence and accountability. Beyond delivering curriculum, they build trust
                    with students, families, and school communities, creating learning environments where children are
                    challenged, supported, and seen.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    Through rigorous training, ongoing coaching, and lived experience, Teacher-Leaders develop the
                    skills and judgment required of future leaders. They leave the classroom not only as stronger
                    educators, but as citizens with a deep understanding of Armenia's systems, inequities, and
                    possibilities.
                  </p>
                  <div className="border-l-4 border-primary pl-6 py-2">
                    <p className="font-semibold text-lg">Teacher-Leaders do more than teach.</p>
                    <p className="font-semibold text-lg">
                      They serve. They lead. And they carry that responsibility with them long after their two years
                      end.
                    </p>
                  </div>
                </div>

                {/* Teacher-Leader Spotlights */}
                <div className="max-w-6xl mx-auto pt-8">
                  <h3 className="text-2xl font-bold mb-6 text-center">Teacher-Leader Spotlights</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: "Teacher-Leader 1", school: "School Name, Syunik", subject: "Mathematics" },
                      { name: "Teacher-Leader 2", school: "School Name, Tavush", subject: "English Language" },
                      { name: "Teacher-Leader 3", school: "School Name, Shirak", subject: "Science" },
                      { name: "Teacher-Leader 4", school: "School Name, Lori", subject: "Armenian Literature" },
                      { name: "Teacher-Leader 5", school: "School Name, Gegharkunik", subject: "History" },
                      { name: "Teacher-Leader 6", school: "School Name, Armavir", subject: "Technology" },
                    ].map((tl, i) => (
                      <Card key={i} className="group hover:shadow-lg transition-shadow overflow-hidden">
                        <div className="w-full aspect-video bg-muted overflow-hidden">
                          <img
                            src={`/teacher-in-armenian-classroom-teaching-students-.jpg?height=200&width=350&query=teacher in Armenian classroom teaching students ${i + 1}`}
                            alt={`${tl.name} teaching`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardHeader>
                          <CardTitle>{tl.name}</CardTitle>
                          <CardDescription>{tl.school}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            Teaching {tl.subject}. Background and teaching philosophy details here.
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="alumni" className="space-y-8">
                <div className="mx-auto max-w-4xl space-y-6">
                  <h2 className="text-3xl font-bold">Our Alumni–Ambassadors</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Graduates of the Teach For Armenia National Service Program become Alumni–Ambassadors for
                    Educational Equity—a growing network of professionals shaped by two years of frontline service in
                    Armenia's public education system.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    To date, the program has developed <strong>550+ alumni</strong>, over <strong>70% of whom</strong>{" "}
                    continue working in education, public service, or social impact. Others have moved into the private
                    sector, entrepreneurship, policy, and international organizations—bringing with them a rare
                    combination of leadership under pressure, systems thinking, and deep local insight.
                  </p>

                  {/* Skills section */}
                  <div className="bg-muted/50 rounded-lg p-6 my-6">
                    <h3 className="font-semibold text-lg mb-4">
                      Alumni–Ambassadors are highly sought after because they leave the program with more than
                      credentials. Through two years of full-time teaching and community leadership, they develop:
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>Proven leadership and decision-making in complex, resource-constrained environments</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>
                          Strong communication and stakeholder management skills, working daily with students, parents,
                          school leaders, and local authorities
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>Data-driven problem-solving and adaptive execution</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>Team leadership, coaching, and performance management</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>Cultural fluency and the ability to operate across diverse communities</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>
                          Resilience, discipline, and accountability developed through sustained public service
                        </span>
                      </li>
                    </ul>
                  </div>

                  <p className="text-foreground/90 leading-relaxed">
                    Employers across sectors recognize that Teach For Armenia alumni have earned their leadership
                    capacity. Many go on to become school principals, NGO directors, policy advisors, founders, and
                    senior professionals in both Armenian and international institutions. A significant number remain
                    within the Armenia Education Initiative ecosystem, continuing to mentor new cohorts and shape
                    national education reform.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    Alumni–Ambassadors carry forward a lifelong responsibility: to use their skills, influence, and
                    positions of authority to strengthen Armenia's education system and contribute to the country's
                    long-term development.
                  </p>
                  <div className="border-l-4 border-primary pl-6 py-2">
                    <p className="font-semibold text-lg">Service does not end after two years.</p>
                    <p className="font-semibold text-lg">It compounds.</p>
                  </div>
                </div>

                {/* Alumni grid with photos and LinkedIn */}
                <div className="max-w-6xl mx-auto pt-8">
                  <h3 className="text-2xl font-bold mb-6 text-center">Our Alumni Network</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[
                      { name: "Alumnus 1", role: "School Principal", org: "Public School, Yerevan", cohort: "2015" },
                      { name: "Alumnus 2", role: "Program Manager", org: "UNICEF Armenia", cohort: "2016" },
                      { name: "Alumnus 3", role: "Policy Advisor", org: "Ministry of Education", cohort: "2017" },
                      { name: "Alumnus 4", role: "Founder & CEO", org: "EdTech Startup", cohort: "2018" },
                      { name: "Alumnus 5", role: "Teacher Trainer", org: "Teach For Armenia", cohort: "2016" },
                      { name: "Alumnus 6", role: "NGO Director", org: "Youth Development Org", cohort: "2019" },
                      { name: "Alumnus 7", role: "Data Analyst", org: "World Bank", cohort: "2020" },
                      { name: "Alumnus 8", role: "School Leader", org: "Partner School, Syunik", cohort: "2017" },
                      { name: "Alumnus 9", role: "Curriculum Developer", org: "Education Initiative", cohort: "2018" },
                      { name: "Alumnus 10", role: "Community Organizer", org: "Rural Development NGO", cohort: "2019" },
                      { name: "Alumnus 11", role: "Research Fellow", org: "Think Tank Armenia", cohort: "2020" },
                      { name: "Alumnus 12", role: "Program Director", org: "International NGO", cohort: "2021" },
                    ].map((alumnus, i) => (
                      <Card key={i} className="group hover:shadow-lg transition-shadow">
                        <CardHeader className="p-4">
                          <div className="w-full aspect-square bg-muted rounded-lg mb-3 overflow-hidden">
                            <img
                              src={`/professional-headshot-armenian-person-.jpg?height=200&width=200&query=professional headshot Armenian person ${i + 1}`}
                              alt={alumnus.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <CardTitle className="text-base truncate">{alumnus.name}</CardTitle>
                              <CardDescription className="text-xs">
                                {alumnus.role}
                                <br />
                                {alumnus.org}
                                <br />
                                <span className="text-primary">Cohort {alumnus.cohort}</span>
                              </CardDescription>
                            </div>
                            <Link
                              href="#"
                              className="text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
                              aria-label={`${alumnus.name}'s LinkedIn profile`}
                            >
                              <Linkedin className="h-4 w-4" />
                            </Link>
                          </div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="partners" className="space-y-8">
                <div className="mx-auto max-w-4xl space-y-6">
                  <h2 className="text-3xl font-bold">Our School Partners</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    At the heart of Teach For Armenia's work are our school partners—local principals and teachers who,
                    day after day, hold together Armenia's public schools under some of the most challenging conditions
                    in the country.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    These educators are the unspoken heroes of Armenia's villages and towns. Often working with limited
                    resources, multi-grade classrooms, and high community needs, they remain deeply committed to their
                    students and to the future of their communities. Long before Teach For Armenia arrives, they are
                    already doing the work of keeping schools open, children learning, and hope alive.
                  </p>
                  <div className="border-l-4 border-primary pl-6 py-2 my-6">
                    <p className="font-semibold text-lg italic">
                      We do not enter schools as outsiders with answers. We enter as allies.
                    </p>
                  </div>
                  <p className="text-foreground/90 leading-relaxed">
                    Our partnerships are built on mutual respect and shared responsibility. Principals and veteran
                    teachers collaborate closely with our Teacher-Leaders—mentoring them, integrating them into school
                    culture, and co-creating stronger learning environments. Together, they raise academic expectations,
                    strengthen school-wide practices, and reimagine what public education can look like even in the most
                    under-resourced settings.
                  </p>
                  <p className="text-foreground/90 leading-relaxed">
                    These partnerships are essential to lasting change. Schools do not improve because of programs
                    alone—they improve because committed educators work side by side, trust one another, and stay when
                    it's hard. Our school partners are not recipients of support; they are co-architects of
                    transformation.
                  </p>
                  <div className="border-l-4 border-primary pl-6 py-2">
                    <p className="font-semibold text-lg">
                      Their leadership, resilience, and belief in their students are what make this work possible—and
                      what keeps Armenia's villages alive through education.
                    </p>
                  </div>
                </div>

                {/* School Partner Spotlights */}
                <div className="max-w-6xl mx-auto pt-8">
                  <h3 className="text-2xl font-bold mb-6 text-center">Partner School Spotlights</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      {
                        school: "Village School",
                        location: "Syunik Region",
                        principal: "Principal Name",
                        students: 120,
                        years: 5,
                      },
                      {
                        school: "Community School",
                        location: "Tavush Region",
                        principal: "Principal Name",
                        students: 85,
                        years: 4,
                      },
                      {
                        school: "Border School",
                        location: "Gegharkunik Region",
                        principal: "Principal Name",
                        students: 95,
                        years: 6,
                      },
                      {
                        school: "Mountain Village School",
                        location: "Lori Region",
                        principal: "Principal Name",
                        students: 65,
                        years: 3,
                      },
                    ].map((partner, i) => (
                      <Card key={i} className="group hover:shadow-lg transition-shadow overflow-hidden">
                        <div className="w-full aspect-video bg-muted overflow-hidden">
                          <img
                            src={`/armenian-village-school-building-with-mountains-.jpg?height=250&width=450&query=Armenian village school building with mountains ${i + 1}`}
                            alt={`${partner.school} in ${partner.location}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardHeader>
                          <CardTitle>{partner.school}</CardTitle>
                          <CardDescription>{partner.location}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2 text-sm">
                            <p>
                              <strong>Principal:</strong> {partner.principal}
                            </p>
                            <p>
                              <strong>Students Served:</strong> {partner.students}
                            </p>
                            <p>
                              <strong>Partnership Duration:</strong> {partner.years} years
                            </p>
                            <p className="text-muted-foreground pt-2">
                              A dedicated team of local educators working alongside Teach For Armenia Teacher-Leaders to
                              transform educational outcomes in their community.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
