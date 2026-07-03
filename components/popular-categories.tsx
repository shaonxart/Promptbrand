import { categories } from '@/lib/prompts'

export function PopularCategories() {
  return (
    <section id="categories" className="border-b border-border scroll-mt-16">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Popular Categories</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Browse curated prompt collections organized by the branding asset you need to create.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <a
                key={category.name}
                href="#featured"
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {category.name}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {category.count} prompts
                  </span>
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
