import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Award, MapPin, Briefcase, TrendingUp, Heart } from "lucide-react"

export default function ImpactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Impact</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For over a decade, Teach For Armenia has been building a movement of teacher-leaders committed to
                educational equity and national renewal.
              </p>
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="text-center border-2">
                <CardHeader>
                  <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-4xl font-bold">38,000+</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Students reached across Armenia</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardHeader>
                  <Award className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-4xl font-bold">400+</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Alumni leaders developed</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardHeader>
                  <MapPin className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-4xl font-bold">11</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Regions served nationwide</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardHeader>
                  <Briefcase className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-4xl font-bold">70%</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Alumni remain in education or public service</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardHeader>
                  <TrendingUp className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-4xl font-bold">10+</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Years of sustained impact</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardHeader>
                  <Heart className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-4xl font-bold">100%</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Commitment to Armenia's future</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Real Impact */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">The Real Impact is Harder to Measure</h2>

              <div className="grid md:grid-cols-3 gap-8 pt-8 text-left">
                <div className="space-y-3">
                  <div className="h-1 w-12 bg-primary rounded" />
                  <p className="text-lg font-medium">Communities re-engaging with schools</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Parents becoming partners in their children's education. Villages rallying around their schools as
                    centers of hope and possibility.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="h-1 w-12 bg-primary rounded" />
                  <p className="text-lg font-medium">Children daring to imagine futures of choice</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Students who never thought they could pursue higher education now planning careers. Dreams expanding
                    beyond survival to aspiration.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="h-1 w-12 bg-primary rounded" />
                  <p className="text-lg font-medium">A growing corps who have served—and will lead</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    400+ alumni carrying forward a lifelong commitment to strengthen Armenia through education and
                    public service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stories Section */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Stories from the Field</h2>
              <p className="text-lg text-muted-foreground">
                The impact of national service extends far beyond statistics.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <div className="w-full aspect-video bg-muted rounded-lg mb-4" />
                    <CardTitle>Impact Story {i}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Stories of transformation, resilience, and leadership will be featured here—showcasing the real
                      people and communities behind the numbers.
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Beyond Classrooms */}
        <section className="py-16 md:py-24 bg-foreground text-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Impact Beyond Classrooms</h2>
              <p className="text-lg text-background/90 leading-relaxed">
                Our alumni go on to become school principals, NGO directors, policy advisors, entrepreneurs, and leaders
                across sectors—carrying forward their commitment to strengthen Armenia's systems and communities.
              </p>
              <p className="text-lg font-medium pt-4">
                They don't just remember their service.
                <br />
                They build on it.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
