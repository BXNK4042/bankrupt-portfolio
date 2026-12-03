import { ImageCard } from "@/components/image-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"

function Awards() {
  return (
    <Section id="awards" title="Awards & languages" className="bg-muted">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold tracking-tight">Awards</h3>
          <ul className="mt-3 grid gap-3">
            {portfolio.awards.map((award) => (
              <li key={award.title}>
                <ImageCard image={award.image} title={award.title}>
                  <CardHeader>
                    <CardTitle className="text-base">{award.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <p className="text-sm text-muted-foreground">{award.detail}</p>
                  </CardContent>
                </ImageCard>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold tracking-tight">Languages</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {portfolio.spokenLanguages.map((item) => (
              <li key={item.language}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">{item.language}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                  <CardDescription>{item.level}</CardDescription>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export { Awards }
