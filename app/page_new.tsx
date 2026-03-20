import Header from '@/components/Header'
import HeroSection from '@/components/home/HeroSection'
import ServicesSection from '@/components/home/ServicesSection'
import SubjectsSection from '@/components/home/SubjectsSection'
import ClassesSection from '@/components/home/ClassesSection'
import CTASection from '@/components/home/CTASection'
import AboutPage from './about/page'

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      
      <ServicesSection />
      <SubjectsSection />
      <ClassesSection />
      <CTASection />
    </main>
  )
}