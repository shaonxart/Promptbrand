import { featuredPrompts } from '@/lib/prompts'
import { PromptCard } from '@/components/prompt-card'

export function FeaturedPrompts() {
  return (
    <section id="featured" className="border-b border-border scroll-mt-16">
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Featured Prompts</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Hand-picked, production-ready prompts that consistently deliver premium brand visuals.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      </div>
    </section>
  )
}
