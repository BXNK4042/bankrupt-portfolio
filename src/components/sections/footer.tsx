import { portfolio } from "@/data/portfolio"

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 pt-8 pb-28 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {portfolio.name}
        </p>
        {portfolio.contact.website ? (
          <a
            href={portfolio.contact.website}
            className="rounded-lg hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {portfolio.contact.website.replace(/^https?:\/\//, "")}
          </a>
        ) : null}
      </div>
    </footer>
  )
}

export { Footer }
