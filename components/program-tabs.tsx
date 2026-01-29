"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Calendar,
  Users,
  Award,
  Code,
  GraduationCap,
  Lightbulb,
  Search,
  FileText,
  Rocket,
  BarChart,
} from "lucide-react"
import { useSearchParams } from "next/navigation"

export function ProgramTabs() {
  const searchParams = useSearchParams()
  const tab = searchParams.get("tab") || "overview"

  return (
    <Tabs value={tab} className="space-y-8">
      <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-2 lg:grid-cols-5 h-auto">
        <TabsTrigger value="overview" className="text-sm py-3" asChild>
          <Link href="/program?tab=overview">Overview</Link>
        </TabsTrigger>
        <TabsTrigger value="training" className="text-sm py-3" asChild>
          <Link href="/program?tab=training">Training</Link>
        </TabsTrigger>
        <TabsTrigger value="tech4armenia" className="text-sm py-3" asChild>
          <Link href="/program?tab=tech4armenia">Tech4Armenia</Link>
        </TabsTrigger>
        <TabsTrigger value="learning" className="text-sm py-3" asChild>
          <Link href="/program?tab=learning">Change-Based</Link>
        </TabsTrigger>
        <TabsTrigger value="credentials" className="text-sm py-3" asChild>
          <Link href="/program?tab=credentials">Credentials</Link>
        </TabsTrigger>
      </TabsList>

      {/* Overview Tab */}
      <TabsContent value="overview" className="space-y-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="text-3xl font-bold">Program Overview</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our National Service Program is a two-year, full-time leadership commitment in Armenia's public education
            system—placing exceptional people where the country needs them most, and forming them through real
            responsibility.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            This is not a short-term volunteer experience. It is structured national service: a disciplined,
            high-expectation program that asks participants to teach, lead, and build alongside school communities in
            under-resourced regions—often in rural and border areas—where educational opportunity has historically been
            limited.
          </p>
        </div>

        {/* Three Goals */}
        <div className="mx-auto max-w-4xl">
          <p className="text-foreground/90 mb-6">It is designed to:</p>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <Award className="h-10 w-10 mb-2 text-primary" />
                <CardTitle className="text-lg">Address immediate educational inequities</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  By bringing strong teachers and high expectations to classrooms that have been left behind—so
                  children's futures aren't determined by their zip code, village, or family income.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 mb-2 text-primary" />
                <CardTitle className="text-lg">Develop future national leaders through service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  By immersing participants in the realities of Armenia's public systems, sharpening their judgment
                  under pressure, and building the humility, resilience, and moral clarity that leadership in Armenia
                  requires.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Calendar className="h-10 w-10 mb-2 text-primary" />
                <CardTitle className="text-lg">Create long-term systemic change across sectors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  By graduating alumni who carry this lived experience into education, government, entrepreneurship,
                  civil society, and the private sector—bringing with them the skills to improve institutions, mobilize
                  communities, and solve complex problems at scale.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="border-l-4 border-primary pl-6 py-4">
            <p className="font-semibold text-lg">This program is intentionally demanding.</p>
            <p className="text-foreground/90 mt-2">
              Because Armenia's future doesn't need more commentary—it needs people who can execute, endure, and lead
              with integrity. In two years, Teacher-Leaders don't just gain experience. They earn credibility. And they
              join a lifelong community of Alumni–Ambassadors committed to strengthening Armenia through education.
            </p>
          </div>
        </div>

        {/* Who We Recruit */}
        <div className="mx-auto max-w-4xl space-y-6 pt-8">
          <h3 className="text-2xl font-bold">Who We Recruit</h3>
          <p className="text-foreground/90 leading-relaxed">
            The Teach For Armenia National Service Program recruits Armenia's most capable and values-driven
            individuals—people who believe that leadership begins with responsibility, and that service to the nation is
            not abstract, but lived.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            We look for candidates with strong academic or professional foundations and, more importantly, a
            demonstrated commitment to impact. Our cohorts include:
          </p>
          <ul className="space-y-4">
            {[
              "University graduates who want their first professional experience to matter—and who are willing to take on real responsibility early in their careers.",
              "Early-career professionals seeking purpose beyond conventional career tracks, and eager to apply their skills where they are most needed.",
              "Diaspora Armenians in pursuit of a meaningful return, not through symbolic engagement, but through deep, sustained service in Armenian communities and institutions.",
              "Career-changers ready to serve, bringing maturity, perspective, and professional discipline into public education.",
            ].map((item, index) => (
              <li key={index} className="flex gap-3">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span className="text-foreground/90 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-foreground/90 leading-relaxed">
            Our Teacher-Leaders come from a wide range of disciplines—science and engineering, humanities, economics,
            the arts, and beyond. What unites them is not their résumé, but their willingness to commit fully, to learn
            quickly, and to lead under real constraints.
          </p>
          <p className="font-semibold pt-4 border-t">Backgrounds differ. Commitment does not.</p>
          <p className="text-muted-foreground">
            We select for resilience, humility, and a deep sense of responsibility to Armenia's future—because the work
            is demanding, the stakes are high, and the impact lasts far beyond two years.
          </p>
        </div>

        <div className="text-center pt-8">
          <Button asChild size="lg">
            <Link href="/apply">Apply for National Service</Link>
          </Button>
        </div>
      </TabsContent>

      {/* Training Tab */}
      <TabsContent value="training" className="space-y-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="text-3xl font-bold">Training & Preparation</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We do not place people in classrooms and hope for the best. We prepare Teacher-Leaders with the seriousness
            the work requires—because children's learning is not a trial run, and service must be earned through
            competence.
          </p>
        </div>

        {/* Training Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Pre-Service Training (5 weeks)</CardTitle>
              <CardDescription>Building foundational competence</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Before entering the classroom, Teacher-Leaders complete a rigorous foundational training phase designed
                to build strong habits, shared language, and professional readiness. This includes:
              </p>
              <ul className="space-y-3">
                {[
                  "Instructional practice: lesson planning, pacing, assessment, differentiation, and the fundamentals of what drives student learning.",
                  "Classroom leadership: building culture, setting high expectations, managing behavior with dignity, and creating safe, structured learning environments.",
                  "Child development: understanding how children learn, how trauma and stress affect learning, and how to support students academically and emotionally.",
                  "Educational equity: recognizing systemic barriers in Armenia's education system and learning how to respond without lowering standards.",
                  "Ethical leadership: responsibility, professionalism, and the moral clarity required when you hold influence over children's futures.",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-medium pt-4 border-t">
                This phase is about more than preparation—it's about alignment. Teacher-Leaders enter schools with a
                shared commitment to excellence, discipline, and service.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Teacher Leadership Academy (5 weeks)</CardTitle>
              <CardDescription>High-intensity summer formation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                The program officially begins with a high-intensity, high-expectation summer academy—a training
                experience that functions like leadership formation, not orientation. Teacher-Leaders engage in:
              </p>
              <ul className="space-y-3">
                {[
                  "Global best practices, adapted—not imported—drawing on what works across strong education systems while respecting Armenian context.",
                  "Armenian public-school realities, including multi-grade classrooms, resource limitations, and the complexity of leading change inside institutions.",
                  "Practice teaching, with real students, real classrooms, and real feedback—because confidence must be built through performance, not theory.",
                  "Leadership formation, focused on communication, decision-making under pressure, relationship-building, and the habits of effective, values-driven leadership.",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-medium pt-4 border-t">
                By the end, Teacher-Leaders don't just "feel ready." They've been tested, coached, and shaped into
                professionals prepared to deliver.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Two Years of Service</CardTitle>
              <CardDescription>Two academic years of September to May</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Training matters—but service is where leaders are forged. For two full years, Teacher-Leaders:
              </p>
              <ul className="space-y-3">
                {[
                  "Teach full-time in high-need public schools, carrying full responsibility for student learning and growth.",
                  "Often serve in rural or border communities, where educational inequity is most visible and the stakes are highest.",
                  "Work with limited resources and high responsibility, learning to execute, adapt, and lead without waiting for perfect conditions.",
                  "Set a different standard for what public education can be, through strong instruction, high expectations, and consistent follow-through.",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-medium pt-4 border-t">
                This is where leadership stops being theoretical—because in a real classroom, every day brings decisions
                that matter.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Coaching & Accountability</CardTitle>
              <CardDescription>High standards with support to meet them</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                We believe in high standards—and we believe in building people up to meet them. Each Teacher-Leader
                receives:
              </p>
              <ul className="space-y-3">
                {[
                  "A dedicated Leadership Development Manager (LDM) who serves as a coach and accountability partner",
                  "Regular classroom observations, both in-person and virtual",
                  "Continuous feedback and practical support, rooted in evidence and real student outcomes",
                  "Leadership coaching beyond teaching, including stakeholder management, resilience, professional judgment, and school-community leadership",
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-semibold pt-4 border-t">
                Excellence is not left to chance. Excellence is coached. Growth is expected.
              </p>
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      {/* Tech4Armenia Tab */}
      <TabsContent value="tech4armenia" className="space-y-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <Code className="h-10 w-10 text-secondary" />
            <h2 className="text-3xl font-bold">Tech4Armenia</h2>
          </div>
          <p className="text-lg font-medium text-muted-foreground">
            A Specialized Track within the National Service Program
          </p>
          <p className="text-foreground/90 leading-relaxed">
            Tech4Armenia (T4A) is a specialized sub-track within the Teach For Armenia National Service Program, created
            in response to an urgent national challenge: the growing shortage of strong STEM teachers in Armenia's
            public schools.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            As Armenia's economy and security increasingly depend on technical capacity, too many students—especially
            outside Yerevan—lack consistent access to high-quality instruction in math, science, and technology. The
            result is predictable: widened inequality, lost talent, and communities falling further behind.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            Tech4Armenia was developed to begin solving this crisis now—by recruiting and training high-potential
            participants with STEM backgrounds to serve where the need is greatest, and to raise the standard for STEM
            learning in public education.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Who the Tech4Armenia Track Is For</h3>
            <p className="text-foreground/90 leading-relaxed">
              The Tech4Armenia track is designed for National Service participants with backgrounds or strengths in:
            </p>
            <ul className="space-y-3">
              {[
                "Mathematics, physics, chemistry, biology",
                "Computer science, engineering, data, or analytics",
                "Technology and systems thinking",
                "STEM education or related fields",
              ].map((item, index) => (
                <li key={index} className="flex gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  <span className="text-foreground/90 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-foreground/90 leading-relaxed">
              Like all Teach For Armenia participants, Tech4Armenia Fellows commit to two years of full-time national
              service. What distinguishes this track is the focus: strengthening STEM teaching and learning as a
              national priority.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>The 1+1 Format</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Tech4Armenia Teacher-Leaders serve in public schools—often in under-resourced, rural, or border
                communities—where strong STEM teachers are hardest to find. The track is built on a 1+1 format:
                participants commit to one year of full-time teaching in an underserved public school, with the option
                to extend for a second year.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                Uniquely, Tech4Armenia Teacher-Leaders remain employed by their tech company and continue receiving
                their current salary, making it possible for top technical talent to serve without stepping away from
                their long-term career trajectory.
              </p>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">What They Do</h3>
            <p className="text-foreground/90 leading-relaxed">
              Depending on placement and community needs, Tech4Armenia Teacher-Leaders may:
            </p>
            <ul className="space-y-3">
              {[
                "Teach STEM subjects full-time and raise academic expectations",
                "Build student confidence and ambition in STEM pathways",
                "Launch STEM clubs, labs, and project-based learning experiences",
                "Support schools in integrating practical technology and digital tools",
                "Strengthen school-wide capacity for STEM instruction beyond a single classroom",
              ].map((item, index) => (
                <li key={index} className="flex gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  <span className="text-foreground/90 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-foreground/90 leading-relaxed">
              The goal is not only improved grades or test scores. The goal is expanded opportunity—so students across
              Armenia can access futures in science, technology, and innovation without leaving their communities
              behind.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Training & Support</h3>
            <p className="text-foreground/90 leading-relaxed">
              Tech4Armenia Teacher-Leaders receive the same leadership training, coaching, and accountability as all
              Teach For Armenia Teacher-Leaders, alongside additional support tailored to STEM instruction—because
              excellence in STEM requires both strong content knowledge and strong pedagogy.
            </p>
          </div>

          <div className="border-l-4 border-secondary pl-6 py-4">
            <p className="font-semibold text-lg">Technology is not the mission. Opportunity is.</p>
            <p className="text-foreground/90">STEM is one of the most urgent pathways to protect it.</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Why Tech4Armenia Matters</h3>
            <p className="text-foreground/90 leading-relaxed">
              A shortage of STEM teachers is not just an education issue—it's a national capacity issue. Tech4Armenia
              helps address that gap by developing leaders who can:
            </p>
            <ul className="space-y-3">
              {[
                "Teach rigorous STEM content effectively",
                "Inspire students to pursue ambitious pathways",
                "Lead under real constraints",
                "Strengthen systems and communities through education",
              ].map((item, index) => (
                <li key={index} className="flex gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                  <span className="text-foreground/90 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-foreground/90 leading-relaxed">
              By embedding STEM talent inside a national service model, Tech4Armenia ensures this work is not
              episodic—it is disciplined, accountable, and built to last.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Button asChild size="lg" variant="secondary">
            <Link href="/apply">Apply for Tech4Armenia</Link>
          </Button>
        </div>
      </TabsContent>

      {/* Change-Based Learning Tab - Updated with full CBL content */}
      <TabsContent value="learning" className="space-y-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className="text-3xl font-bold">Change-Based Learning</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We envision an Armenia where opportunity is distributed equitably across the nation—where a child's future
            is not determined by whether they were born in Yerevan or in a village, but by the strength of the education
            they receive and the leadership they develop.
          </p>
          <p className="text-foreground/90 leading-relaxed">
            We believe our communities are full of infinite possibilities, and our students have the power to unlock
            that potential. That's why community innovation is not an "extra" in our work—it is essential to realizing
            our Student Vision and driving system-wide transformation.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">We teach students to become builders of their communities</h3>
            <p className="text-foreground/90 leading-relaxed">By developing three capacities:</p>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <Lightbulb className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-base">Imagine infinite possibilities</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    To spark local ingenuity. When students learn to innovate from within their own context, they begin
                    to feel pride in what their communities can offer—and responsibility for what they can become.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Users className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-base">Practice civic responsibility</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Across the country. Students develop leadership by identifying real needs, taking initiative,
                    collaborating with others, and following through.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Search className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-base">Stay connected to global trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    To solve local issues. Students learn to draw on global ideas and tools—then apply them to the
                    realities of their own towns and villages, shaping Armenia in a rapidly changing world.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-foreground/90 leading-relaxed">
              Our vehicle for this is <strong>Change-Based Learning (CBL)</strong>—Teach For Armenia's signature
              approach to fostering student leadership and innovative thinking through a structured five-step process.
            </p>
          </div>

          <Card className="bg-muted/50">
            <CardHeader>
              <CardTitle>How CBL Works (5 Steps)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                {[
                  {
                    step: 1,
                    title: "Big Idea",
                    description: "Teachers introduce a concept that inspires curiosity and possibility",
                    icon: Lightbulb,
                  },
                  {
                    step: 2,
                    title: "Exploration",
                    description: "Students deepen understanding through self-guided learning",
                    icon: Search,
                  },
                  {
                    step: 3,
                    title: "Project Proposal",
                    description:
                      "Students work in teams to design a project that applies learning to real community challenges",
                    icon: FileText,
                  },
                  {
                    step: 4,
                    title: "Action",
                    description: "Students implement their projects, practicing leadership and problem-solving",
                    icon: Rocket,
                  },
                  {
                    step: 5,
                    title: "Evaluation",
                    description: "Students reflect, assess impact, and learn how to improve",
                    icon: BarChart,
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4 p-4 bg-background rounded-lg">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-4 text-center">Impact Over the Past Decade</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary">30,000+</div>
                  <p className="text-sm text-muted-foreground">
                    Students reached annually across Armenia and Nagorno-Karabakh (2017–2023)
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <p className="text-sm text-muted-foreground">Student groups inspired</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">150</div>
                  <p className="text-sm text-muted-foreground">
                    Student-led projects implemented in a single year (2021–2022)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="border-l-4 border-primary pl-6 py-4">
            <p className="text-lg font-semibold">
              In short: we don't just want students to learn about the world. We want them to learn how to change
              it—starting with their own communities, and carrying that capacity forward for life.
            </p>
          </div>
        </div>
      </TabsContent>

      {/* Credentials Tab - Updated with full credentials content */}
      <TabsContent value="credentials" className="space-y-12">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="h-10 w-10 text-primary" />
            <h2 className="text-3xl font-bold">Academic & Professional Credentials</h2>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We invest in Teacher-Leaders as professionals, not temporary volunteers.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-8">
          <div className="space-y-4">
            <p className="text-foreground/90 leading-relaxed">The program includes:</p>
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pathway to a Fully Funded Master's</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    A Master's in Teacher Leadership for participants who need certification or advanced training.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">State-Recognized Teaching Credentials</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Ensuring Teacher-Leaders meet national professional standards.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Ongoing Professional Development</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    So growth continues through both years, not just at the beginning.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bg-muted/50 p-6 rounded-lg space-y-4">
            <h3 className="text-xl font-bold">Beyond the Classroom</h3>
            <p className="text-foreground/90 leading-relaxed">
              And the investment continues beyond the classroom. Teach For Armenia alumni are qualified and often
              preferred candidates for leadership roles across the broader Armenia Education Initiative
              ecosystem—including Seroond, Káits, Public Policy work, and other AEI initiatives—because they bring
              proven field experience, systems understanding, and a deeply internalized commitment to educational
              justice.
            </p>
          </div>

          <div className="border-l-4 border-primary pl-6 py-4">
            <p className="text-lg font-semibold">
              We do this because Armenia doesn't need more good intentions.
              <br />
              It needs competence, craft, and leaders who can deliver.
            </p>
            <p className="text-foreground/90 mt-2">We invest in competence—not just passion.</p>
          </div>
        </div>

        <div className="text-center pt-8">
          <Button asChild size="lg">
            <Link href="/apply">Apply for National Service</Link>
          </Button>
        </div>
      </TabsContent>
    </Tabs>
  )
}
