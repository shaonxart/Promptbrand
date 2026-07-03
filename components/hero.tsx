'use client'

import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

const trendingSearches = [
  'Logo Presentation',
  'Packaging',
  'Business Card',
  'Luxury Branding',
  'Glass Logo',
  'Coffee Cup',
  'Bottle',
  'Billboard',
]

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Free library · 1,000+ curated prompts
          </span>

          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Professional AI Branding Prompts
          </h1>

          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Create logos, packaging, brand identity, mockups, advertisements, and marketing visuals
            using production-ready AI prompts for ChatGPT, GPT Image, Midjourney, Flux, Nano Banana,
            and other leading image models.
          </p>

          <form
            className="mt-8 w-full max-w-2xl"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="hero-search" className="sr-only">
              Search prompts
            </label>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-2.5 pl-5 shadow-sm transition-colors focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
              <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                id="hero-search"
                type="search"
                placeholder="Search 1,000+ professional branding prompts..."
                className="h-12 w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <Button type="submit" size="lg" className="hidden h-12 shrink-0 px-6 sm:inline-flex">
                Search
              </Button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">Trending:</span>
            {trendingSearches.map((term) => (
              <button
                key={term}
                type="button"
                className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
