import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"
import scgLogo from "@/assets/scg.webp"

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
              <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-6">

                <div className="min-w-0 flex-1">
                  <CardHeader className="p-0">
                    <CardTitle>{item.role}</CardTitle>
                    <CardDescription>
                      {item.company} · {item.start} – {item.end}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4 px-0 pt-4 pb-0">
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
                </div>
                {item.company.includes("SCG") ? (
                  <img
                    src={scgLogo}
                    alt=""
                    width={1024}
                    height={355}
                    className="h-14 w-auto max-w-full shrink-0 rounded-lg object-contain sm:h-16"
                  />
                ) : null}
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export { Experience }
