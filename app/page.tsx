import Abouthome from '@/app/about/homeaboutpage'
import Header from '@/components/Header'
import CTASection from '@/components/home/CTASection'
import HeroSection from '@/components/home/HeroSection'
import ServicesSection from '@/components/home/ServicesSection'
import SubjectsSection from '@/components/home/SubjectsSection'
import { Metadata } from 'next'

export const metadata: Metadata = {
    alternates: {
        canonical: 'https://delhitutors.com',
    },
}

export default function Home() {
    return (
        <main className="min-h-screen">
            <Header />
            <HeroSection />
            <Abouthome />
            <SubjectsSection />
            <ServicesSection />

            <CTASection />
        </main>
    )
}