import HeroSection    from '../components/home/HeroSection'
import FeaturedProducts from '../components/home/FeaturedProducts'
import AboutPreview  from '../components/home/AboutPreview'
import WhyChooseUs   from '../components/home/WhyChooseUs'
import GalleryPreview from '../components/home/GalleryPreview'
import Testimonials  from '../components/home/Testimonials'
import CTASection    from '../components/home/CTASection'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedProducts />
      <AboutPreview />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <CTASection />
    </main>
  )
}
