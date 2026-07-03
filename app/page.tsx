import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { PopularCategories } from '@/components/popular-categories'
import { FeaturedPrompts } from '@/components/featured-prompts'
import { WhyPromptBrand } from '@/components/why-promptbrand'
import { LatestPrompts } from '@/components/latest-prompts'
import { Newsletter } from '@/components/newsletter'
import { SiteFooter } from '@/components/site-footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <PopularCategories />
        <FeaturedPrompts />
        <WhyPromptBrand />
        <LatestPrompts />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  )
}
