import { Hero } from '@/components/sections/Hero'
import { Modules } from '@/components/sections/Modules'
import { Features } from '@/components/sections/Features'
import { Stats } from '@/components/sections/Stats'
import { Testimonials } from '@/components/sections/Testimonials'
import { CTA } from '@/components/sections/CTA'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Stats />
      <Modules />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}