import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function LoveTraumaPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <Link
            href="/#therapies"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück zu Therapiebereichen
          </Link>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Trauma der Liebe</h1>

          <Card className="mb-8 border-none shadow-sm">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Das Trauma der Liebe entsteht, wenn Kinder nicht die Liebe, Zuwendung und emotionale Sicherheit
                erhalten, die sie für eine gesunde Entwicklung brauchen. Diese frühen Bindungstraumata prägen unser
                gesamtes Beziehungsleben.
              </p>

              <h2 className="text-2xl font-serif font-semibold mb-4">Symptome und Anzeichen</h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Gefühl, nie genug geliebt worden zu sein",
                  "Übermäßige Sorge um andere Menschen",
                  "Schwierigkeiten, eigene Bedürfnisse zu äußern",
                  "Starke Fixierung auf die Meinung anderer",
                  "Schuldgefühle gegenüber den Eltern",
                  "Hoffnung, eines Tages von den Eltern geliebt zu werden",
                  "Plötzliche, intensive Wutausbrüche",
                  "Gefühl, für die Eltern da sein zu müssen",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Therapeutischer Ansatz</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In der Therapie schaffen wir einen sicheren Raum, in dem Sie Ihre Bindungsmuster verstehen und heilen
                können. Wir arbeiten daran:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Die Wurzeln Ihrer Beziehungsmuster zu erkennen",
                  "Unerfüllte Liebesbedürfnisse aus der Kindheit zu verarbeiten",
                  "Gesunde Grenzen in Beziehungen zu entwickeln",
                  "Sich von der Verantwortung für die Eltern zu lösen",
                  "Selbstliebe und Selbstfürsorge zu kultivieren",
                  "Authentische, erfüllende Beziehungen aufzubauen",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Weg zu gesunden Beziehungen</h2>
              <p className="text-muted-foreground leading-relaxed">
                Heilung bedeutet, zu lernen, Liebe zu geben und anzunehmen, ohne sich selbst aufzugeben. Es bedeutet,
                den eigenen Wert zu erkennen und Beziehungen auf Augenhöhe zu führen. Gemeinsam arbeiten wir daran, dass
                Sie erfüllende, authentische Beziehungen leben können.
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/#contact" className="flex-1">
              <Button size="lg" className="w-full rounded-full">
                Termin vereinbaren
              </Button>
            </Link>
            <Link href="/trauma-checklist" className="flex-1">
              <Button size="lg" variant="outline" className="w-full rounded-full bg-transparent">
                Trauma-Checkliste
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
