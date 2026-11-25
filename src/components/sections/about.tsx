import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"

function About() {
  return (
    <Section id="about" title="About" className="bg-muted">
      <p className="max-w-3xl text-base leading-relaxed text-foreground/90">
        {portfolio.summary}
      </p>
      <div className="mt-8 grid gap-4">
        {portfolio.education.map((item) => (
          <Card key={`${item.school}-${item.start}`}>
            <CardHeader>
              <CardTitle>{item.school}</CardTitle>
              <CardDescription>
                {item.degree} · {item.start} – {item.end}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {item.gpa || item.credits != null ? (
                <p className="text-sm text-muted-foreground">
                  {item.gpa ? <span>GPA {item.gpa}</span> : null}
                  {item.gpa && item.credits != null ? <span> · </span> : null}
                  {item.credits != null ? <span>{item.credits} credits</span> : null}
                </p>
              ) : null}
              {item.coursework && item.coursework.length > 0 ? (
                <ul className="flex flex-wrap gap-2" aria-label="Coursework">
                  {item.coursework.map((course) => (
                    <li key={course}>
                      <Badge variant="outline">{course}</Badge>
                    </li>
                  ))}
                </ul>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}

export { About }
