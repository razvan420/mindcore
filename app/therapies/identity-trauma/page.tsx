import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function IdentityTraumaPage() {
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

          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Trauma der Identität</h1>

          <Card className="mb-8 border-none shadow-sm">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Das Trauma der Identität entsteht, wenn die grundlegenden Bedürfnisse nach Existenz, Sicherheit und
                Selbstsein in frühen Lebensphasen nicht erfüllt werden. Es betrifft das Fundament unserer Persönlichkeit
                und kann sich in verschiedenen Formen zeigen.
              </p>

              <h2 className="text-2xl font-serif font-semibold mb-4">Symptome und Anzeichen</h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Panikattacken und chronische Ängste",
                  "Gefühl, nicht gewollt oder nicht richtig zu sein",
                  "Schwierigkeiten, eigene Bedürfnisse und Grenzen wahrzunehmen",
                  "Suche nach Identität im Außen (Arbeit, Familie, Religion)",
                  "Perfektionismus und der Drang, besser als andere zu sein",
                  "Unfähigkeit, sich gegen Zuschreibungen anderer zu wehren",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Therapeutischer Ansatz</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In der Therapie arbeiten wir daran, Ihre gesunde Identität zu stärken und die traumatischen Erfahrungen
                zu verarbeiten. Durch die Identitätsorientierte Psychotraumatherapie (IoPT) können wir:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Die Wurzeln Ihrer Identitätsprobleme verstehen",
                  "Traumatische Überlebensstrategien erkennen und auflösen",
                  "Einen stabilen Kontakt zu Ihrem authentischen Selbst aufbauen",
                  "Eigene Bedürfnisse und Grenzen wahrnehmen lernen",
                  "Selbstbestimmung und innere Freiheit entwickeln",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Weg zur gesunden Identität</h2>
              <p className="text-muted-foreground leading-relaxed">
                Eine gesunde Identität bedeutet, in stabilem Kontakt mit dem eigenen Ich zu sein, über einen eigenen
                Willen zu verfügen und zu fühlen, was zu einem gehört und was nicht. Gemeinsam arbeiten wir daran, dass
                Sie sich selbst besser verstehen und ein erfülltes, selbstbestimmtes Leben führen können.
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
