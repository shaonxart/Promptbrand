import { Sparkles } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms', href: '#terms' },
  { label: 'Submit Prompt', href: '#submit' },
]

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2" aria-label="PromptBrand home">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight">PromptBrand</span>
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} PromptBrand
        </p>
      </div>
    </footer>
  )
}
