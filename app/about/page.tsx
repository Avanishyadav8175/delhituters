import Header from '@/components/Header'
import { Metadata } from 'next'
import Abouthome from './homeaboutpage'

export const metadata: Metadata = {
  title: 'About Us - Expert Home & Online Tutors | DelhiTutors.com',
  description: 'Learn about DelhiTutors.com - Delhi\'s most trusted tutoring service with 10+ years experience. Meet our 500+ expert tutors specializing in CBSE, ICSE, IIT JEE, NEET coaching. Personalized learning, proven results, affordable fees. Serving South Delhi, North Delhi & online across India.',
  keywords: 'about delhitutors, best tutoring company delhi, expert tutors delhi, educational services delhi, home tuition delhi, online tuition india, experienced tutors, qualified teachers delhi, tutoring company delhi ncr, professional tutors, academic coaching delhi, personalized learning delhi, tuition services delhi',
  alternates: {
    canonical: 'https://delhitutors.com/about',
  },
  openGraph: {
    title: 'About DelhiTutors.com - 10+ Years of Excellence in Education',
    description: 'Discover our mission to provide quality education through 500+ expert home and online tutors. Trusted by thousands of students across Delhi NCR.',
    type: 'website',
    url: 'https://delhitutors.com/about',
    images: [
      {
        url: 'https://delhitutors.com/about-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'About DelhiTutors.com - Expert Tutoring Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About DelhiTutors.com - Expert Tutoring Services',
    description: '10+ years experience, 500+ expert tutors, thousands of successful students',
    images: ['https://delhitutors.com/about-og-image.jpg'],
  },
}

export default function AboutPage() {
  return (
    <main>
      <Header />
      <Abouthome />
    </main>
  )
}