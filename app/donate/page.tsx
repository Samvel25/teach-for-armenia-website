import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DollarSign, Heart, Users, Award } from "lucide-react"

export default function DonatePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-foreground text-background py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Support Our Mission</h1>
              <p className="text-lg text-background/90 leading-relaxed">
                Your support strengthens Armenia's future through education. Every contribution helps us train
                teacher-leaders, support schools, and build a movement for educational equity.
              </p>
            </div>
          </div>
        </section>

        {/* Donation Impact */}
        <section className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Your Impact</h2>
              <p className="text-lg text-muted-foreground">
                See how your contribution directly supports our teacher-leaders and students across Armenia.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <Card className="text-center">
                <CardHeader>
                  <DollarSign className="h-10 w-10 mx-auto mb-2 text-primary" />
                  <CardTitle className="text-xl">$100</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Provides classroom materials for one month</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Users className="h-10 w-10 mx-auto mb-2 text-primary" />
                  <CardTitle className="text-xl">$500</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Supports a teacher-leader's monthly stipend</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Award className="h-10 w-10 mx-auto mb-2 text-primary" />
                  <CardTitle className="text-xl">$2,500</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Funds complete pre-service training for one teacher-leader
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Heart className="h-10 w-10 mx-auto mb-2 text-primary" />
                  <CardTitle className="text-xl">$10,000</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Sponsors a full year of service for one teacher-leader
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Donation Form */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-2xl">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Make a Donation</CardTitle>
                  <CardDescription>
                    Support Teach For Armenia's mission to build educational equity across the nation.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    {/* Donation Amount */}
                    <div className="space-y-4">
                      <Label>Select Amount</Label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {["$50", "$100", "$250", "$500", "$1,000", "$2,500", "$5,000", "Custom"].map((amount) => (
                          <Button key={amount} type="button" variant="outline" className="h-12 bg-transparent">
                            {amount}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Custom Amount */}
                    <div className="space-y-2">
                      <Label htmlFor="customAmount">Custom Amount (USD)</Label>
                      <Input id="customAmount" type="number" placeholder="Enter amount" />
                    </div>

                    {/* Donation Type */}
                    <div className="space-y-2">
                      <Label>Donation Frequency</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <Button type="button" variant="outline">
                          One-Time
                        </Button>
                        <Button type="button" variant="outline">
                          Monthly
                        </Button>
                      </div>
                    </div>

                    {/* Donor Information */}
                    <div className="space-y-4 pt-4 border-t">
                      <h3 className="font-semibold">Your Information</h3>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="donorFirstName">First Name *</Label>
                          <Input id="donorFirstName" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="donorLastName">Last Name *</Label>
                          <Input id="donorLastName" required />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="donorEmail">Email Address *</Label>
                        <Input id="donorEmail" type="email" required />
                      </div>
                    </div>

                    {/* Submit */}
                    <Button type="submit" size="lg" className="w-full">
                      Complete Donation
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Your donation is tax-deductible. You will receive a receipt via email.
                    </p>
                  </form>
                </CardContent>
              </Card>

              {/* Other Ways to Support */}
              <div className="mt-12 space-y-6">
                <h2 className="text-2xl font-bold text-center">Other Ways to Support</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Corporate Partnerships</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Partner with us to support Tech4Armenia or sponsor teacher-leaders.
                      </p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Become a Funder</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        Join our community of institutional supporters investing in Armenia's future.
                      </p>
                      <Button variant="outline" className="w-full bg-transparent">
                        Contact Us
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
