import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

export default function ReportsPage() {
  const reports = [
    { year: "2024", title: "Annual Report 2024", type: "Annual Report" },
    { year: "2023", title: "Annual Report 2023", type: "Annual Report" },
    { year: "2022", title: "Annual Report 2022", type: "Annual Report" },
    { year: "2021", title: "Annual Report 2021", type: "Annual Report" },
    { year: "2020", title: "Annual Report 2020", type: "Annual Report" },
    { year: "2019", title: "Annual Report 2019", type: "Annual Report" },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Reports & Financials</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Teach For Armenia, as part of the Armenia Education Initiative, is held to the highest standards of
                accountability and transparency.
              </p>
            </div>
          </div>
        </section>

        {/* About Our Reporting */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl space-y-6">
              <p className="text-lg text-foreground/90 leading-relaxed">
                Each year, the program undergoes a rigorous programmatic and financial audit, conducted by a Big Four
                accounting firm. These audits assess not only financial integrity, but also the effectiveness,
                governance, and impact of our work.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                The results are published in our Annual Reports, which are made publicly available in this section of
                our website. We believe that public trust is earned through openness, discipline, and measurable
                results.
              </p>
            </div>
          </div>
        </section>

        {/* Reports Grid */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold mb-8 text-center">Annual Reports</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {reports.map((report, i) => (
                  <Card key={i} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <FileText className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{report.title}</CardTitle>
                        <CardDescription>{report.type}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <a href="#" download>
                          <Download className="h-4 w-4 mr-2" />
                          Download PDF
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
