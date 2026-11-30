import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Section } from "@/components/section"
import { portfolio } from "@/data/portfolio"
import kmitlSeal from "@/assets/kmitl.png"

function About() {
  return (
    <Section id="about" title="Education" className="bg-muted">
      <div className="mt-8 grid gap-4">
        {portfolio.education.map((item) => (
          <Card key={`${item.school}-${item.start}`}>
            <div className="flex items-center gap-4 p-6 sm:gap-6">
              <img
                src={kmitlSeal}
                alt=""
                width={1024}
                height={1024}
                className="size-20 shrink-0 rounded-full object-cover sm:size-32"
              />
              <div className="min-w-0 flex-1">
                <CardHeader className="p-0">
                  <CardTitle>{item.school}</CardTitle>
                  <CardDescription>
                    {item.degree} · {item.start} – {item.end}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4 px-0 pb-0">
                  {item.gpa || item.credits != null ? (
                    <p className="text-sm text-muted-foreground">
                      {item.gpa ? <span>GPA {item.gpa}</span> : null}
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
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}

export { About }
