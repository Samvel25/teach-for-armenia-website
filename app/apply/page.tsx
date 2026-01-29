import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

export default function ApplyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero - Updated with new content */}
        <section className="bg-foreground text-background py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
                Two Years of Service. A Lifetime of Impact.
              </h1>
              <p className="text-lg text-background/90 leading-relaxed">
                The Teach For Armenia National Service Program is a two-year, full-time commitment to serve in Armenia's
                public education system. Participants teach, lead, and build alongside communities where opportunity has
                been limited—earning the experience, judgment, and responsibility that define true leadership.
              </p>
              <p className="text-xl font-semibold text-background">
                This is not a volunteer opportunity.
                <br />
                It is national service through education.
              </p>
            </div>
          </div>
        </section>

        {/* Who Should Apply - New section */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-6">Who Should Apply</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We are looking for individuals who believe that leadership begins with service—and who are ready to
                commit fully.
              </p>
              <p className="text-foreground/90 mb-4">You should consider applying if you:</p>
              <ul className="space-y-3 mb-8">
                {[
                  "Want your work to matter beyond yourself",
                  "Are motivated by responsibility, not comfort",
                  "Are willing to serve where the need is greatest",
                  "Believe education is foundational to Armenia's future",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-foreground/90 mb-4">Our cohorts include:</p>
              <ul className="space-y-3 mb-6">
                {[
                  "University graduates",
                  "Early-career professionals",
                  "Diaspora Armenians seeking a meaningful return",
                  "Career-changers ready to serve",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="font-semibold border-t pt-4">Backgrounds differ. Commitment does not.</p>
            </div>
          </div>
        </section>

        {/* Eligibility - New section */}
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-6">Eligibility Overview</h2>
              <p className="text-foreground/90 mb-4">To be eligible, applicants must:</p>
              <ul className="space-y-3 mb-8">
                {[
                  "Hold a Bachelor's degree (or equivalent) by program start",
                  "Commit to two years, full-time (including training and placement)",
                  "Be willing to relocate to a partner community (often rural or border regions)",
                  "Be legally eligible to live and work in Armenia for the duration of the program",
                  "Demonstrate alignment with our mission, values, and standards of excellence",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground italic">
                Teaching experience is not required. We provide rigorous training and ongoing coaching.
              </p>
            </div>
          </div>
        </section>

        {/* Program Tracks - New section */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-6">Program Tracks</h2>
              <p className="text-foreground/90 mb-6">Applicants may be considered for:</p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Teacher-Leader Track</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Classroom-based teaching and community leadership across all subjects.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Tech4Armenia Track</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      A specialized STEM-focused pathway addressing the national shortage of strong STEM teachers.
                    </p>
                  </CardContent>
                </Card>
              </div>
              <p className="text-sm text-muted-foreground">
                All participants commit to the same two-year service, training, and accountability. Tracks reflect
                focus—not level of responsibility.
              </p>
            </div>
          </div>
        </section>

        {/* Application Process - Updated steps */}
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-4">The Application Process</h2>
              <p className="text-muted-foreground mb-8">
                Our selection process is designed to assess commitment, leadership potential, and readiness for service.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mb-2">
                      1
                    </div>
                    <CardTitle className="text-lg">Online Application</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Submit your application form, including background information and short response questions.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mb-2">
                      2
                    </div>
                    <CardTitle className="text-lg">Interviews & Assessment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Selected applicants participate in interviews and evaluations focused on leadership,
                      problem-solving, communication, and values alignment.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mb-2">
                      3
                    </div>
                    <CardTitle className="text-lg">Final Selection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Admitted candidates receive placement preparation, training timelines, and relocation guidance.
                    </p>
                  </CardContent>
                </Card>
              </div>
              <p className="text-sm font-medium text-center mt-6">
                Selection is competitive. We are transparent, rigorous, and fair—because the responsibility is real.
              </p>
            </div>
          </div>
        </section>

        {/* What You Receive - New section */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold mb-6">What You Receive</h2>
              <p className="text-foreground/90 mb-4">Participants receive:</p>
              <ul className="space-y-3 mb-8">
                {[
                  "Intensive pre-service training and a summer leadership academy",
                  "Ongoing coaching and professional development",
                  "A living stipend and program support",
                  "A pathway to professional teaching credentials (and a funded Master's, where applicable)",
                  "Entry into a lifelong alumni network of leaders across sectors",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Before You Apply - New section */}
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold mb-6">Before You Apply</h2>
              <p className="text-foreground/90 leading-relaxed mb-6">
                This program is demanding. You will work long hours, face constraints, and carry responsibility for
                students' learning and well-being. In return, you will gain something rare: earned credibility and deep
                understanding of Armenia's systems and communities.
              </p>
              <p className="text-muted-foreground mb-8">
                If you are unsure about your availability or readiness for the full two-year commitment, we encourage
                you to apply in a future cycle.
              </p>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
                <p className="text-muted-foreground">
                  If you are prepared to serve seriously—and to grow through responsibility—we invite you to apply.
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Application Form</CardTitle>
                  <CardDescription>
                    Complete this form to begin your application process. We review applications on a rolling basis.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Personal Information</h3>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input id="firstName" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" required />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" type="email" required />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input id="phone" type="tel" required />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Current Location *</Label>
                        <Input id="location" placeholder="City, Country" required />
                      </div>
                    </div>

                    {/* Education & Background */}
                    <div className="space-y-4 pt-6 border-t">
                      <h3 className="text-lg font-semibold">Education & Background</h3>

                      <div className="space-y-2">
                        <Label htmlFor="education">Highest Level of Education *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                            <SelectItem value="masters">Master's Degree</SelectItem>
                            <SelectItem value="phd">PhD</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="university">University/Institution *</Label>
                        <Input id="university" required />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="fieldOfStudy">Field of Study *</Label>
                        <Input id="fieldOfStudy" required />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gradYear">Graduation Year *</Label>
                        <Input id="gradYear" type="number" placeholder="YYYY" required />
                      </div>
                    </div>

                    {/* Program Interest */}
                    <div className="space-y-4 pt-6 border-t">
                      <h3 className="text-lg font-semibold">Program Interest</h3>

                      <div className="space-y-2">
                        <Label htmlFor="programTrack">Which track are you interested in? *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">Teacher-Leader Track</SelectItem>
                            <SelectItem value="tech4armenia">Tech4Armenia Track (STEM)</SelectItem>
                            <SelectItem value="unsure">Not sure yet</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="motivation">Why do you want to join Teach For Armenia? *</Label>
                        <Textarea
                          id="motivation"
                          rows={5}
                          placeholder="Tell us about your motivation to serve..."
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="experience">Relevant Experience</Label>
                        <Textarea
                          id="experience"
                          rows={4}
                          placeholder="Teaching, volunteering, community work, leadership roles, etc."
                        />
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="space-y-4 pt-6 border-t">
                      <h3 className="text-lg font-semibold">Availability</h3>

                      <div className="space-y-2">
                        <Label htmlFor="startDate">When could you start? *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fall2025">Fall 2025</SelectItem>
                            <SelectItem value="spring2026">Spring 2026</SelectItem>
                            <SelectItem value="fall2026">Fall 2026</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox id="twoYearCommit" />
                        <Label htmlFor="twoYearCommit" className="text-sm font-normal">
                          I understand and can commit to two full years of service *
                        </Label>
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="pt-6">
                      <Button type="submit" size="lg" className="w-full">
                        Submit Application
                      </Button>
                      <p className="text-xs text-muted-foreground text-center mt-4">
                        By submitting this application, you agree to our privacy policy and terms of service.
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
