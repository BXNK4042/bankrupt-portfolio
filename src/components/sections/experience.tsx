import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-6 border-l border-border pl-6">
        {portfolio.experience.map((item) => (
          <li key={`${item.company}-${item.start}`} className="relative">
            <span
              className="absolute top-7 -left-[1.95rem] size-3 rounded-full border-2 border-primary bg-background"
              aria-hidden="true"
            />
            <Card>
              <CardHeader>
                <CardTitle>{item.role}</CardTitle>
                <CardDescription>
                  {item.company} · {item.start} – {item.end}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 pt-4">
                <p className="text-sm leading-relaxed text-foreground/90">{item.description}</p>
                {item.tech && item.tech.length > 0 ? (
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {item.tech.map((tech) => (
                      <li key={tech}>
                        <Badge>{tech}</Badge>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export { Experience }
