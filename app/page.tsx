import Hero from '@/components/sections/Hero'
import CollectionSection from '@/components/sections/CollectionSection'
import StorySection from '@/components/sections/StorySection'
import BenefitsSection from '@/components/sections/BenefitsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import NewsletterSection from '@/components/sections/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionSection />
      <StorySection />
      <BenefitsSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  )
}
