import Footer from '@/components/Footer'
import LeadPopup from '@/components/LeadPopup'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://delhitutors.com'),
  title: 'Best Home Tutors in Delhi | Online Tutors India | DelhiTutors.com',
  description: 'Find expert home tutors in Delhi NCR & online tutors across India. Specialized coaching for Classes 1-12, IIT JEE, NEET, CBSE, ICSE, B.Tech, MBA, CAT. 10+ years experience. Book FREE demo class today! Available in South Delhi, North Delhi, East Delhi, West Delhi.',
  keywords: 'home tutors delhi, online tutors india, private tutors south delhi, home tuition delhi, tutors in delhi, delhi tutors, best tutors delhi, IIT JEE coaching delhi, NEET coaching delhi, CBSE tutors delhi, ICSE tutors delhi, class 10 tutors delhi, class 12 tutors delhi, maths tutors delhi, science tutors delhi, physics tutors delhi, chemistry tutors delhi, biology tutors delhi, english tutors delhi, home tuition south delhi, home tuition north delhi, online tuition india, private tuition delhi, tuition teacher delhi, home teacher delhi, tutor near me, best home tutors, experienced tutors delhi, qualified tutors delhi, affordable tutors delhi, tutoring services delhi, academic tutors delhi, competitive exam coaching, board exam preparation, personalized tutoring delhi',
  authors: [{ name: 'DelhiTutors.com' }],
  creator: 'DelhiTutors.com',
  publisher: 'DelhiTutors.com',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://delhitutors.com',
    languages: {
      'en-IN': 'https://delhitutors.com',
      'hi-IN': 'https://delhitutors.com',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://delhitutors.com',
    siteName: 'DelhiTutors.com - Best Home & Online Tutors in Delhi',
    title: 'Best Home Tutors in Delhi | Online Tutors India | Expert Coaching',
    description: 'Top-rated home tutors in Delhi NCR & online tutors across India. Expert coaching for Classes 1-12, IIT JEE, NEET, CBSE, ICSE. 10+ years experience. Book FREE demo!',
    images: [
      {
        url: 'https://delhitutors.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DelhiTutors.com - Best Home & Online Tutoring Services in Delhi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@delhitutors',
    creator: '@delhitutors',
    title: 'Best Home Tutors in Delhi | Online Tutors India',
    description: 'Expert home & online tutoring for Classes 1-12, IIT JEE, NEET, CBSE, ICSE. 10+ years experience. Book FREE demo today!',
    images: ['https://delhitutors.com/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  other: {
    'msvalidate.01': 'your-bing-verification-code',
  },
  category: 'Education',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://delhitutors.com" />
        <link rel="alternate" href="https://delhitutors.in" hrefLang="en-IN" />
        <link rel="icon" href="/favicon.svg" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#8B4513" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="geo.region" content="IN-DL" />
        <meta name="geo.placename" content="New Delhi" />
        <meta name="geo.position" content="28.6139;77.2090" />
        <meta name="ICBM" content="28.6139, 77.2090" />

        {/* Enhanced Schema.org Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "EducationalOrganization",
                  "@id": "https://delhitutors.com/#organization",
                  "name": "DelhiTutors.com",
                  "alternateName": "Delhi Tutors",
                  "url": "https://delhitutors.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://delhitutors.com/logo.png",
                    "width": 250,
                    "height": 60
                  },
                  "description": "Leading home and online tutoring services in Delhi NCR and across India. Expert tutors for Classes 1-12, IIT JEE, NEET, CBSE, ICSE, and competitive exams.",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Rectangle One, DLF Avenue South Gate, Saket",
                    "addressLocality": "New Delhi",
                    "addressRegion": "Delhi",
                    "postalCode": "110017",
                    "addressCountry": "IN"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": "28.6139",
                    "longitude": "77.2090"
                  },
                  "contactPoint": [
                    {
                      "@type": "ContactPoint",
                      "telephone": "+91-9810120514",
                      "contactType": "customer service",
                      "areaServed": "IN",
                      "availableLanguage": ["English", "Hindi"]
                    }
                  ],
                  "sameAs": [
                    "https://wa.me/919810120514",
                    "https://delhitutors.in"
                  ],
                  "priceRange": "₹₹",
                  "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.9",
                    "reviewCount": "434",
                    "bestRating": "5",
                    "worstRating": "1"
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://delhitutors.com/#website",
                  "url": "https://delhitutors.com",
                  "name": "DelhiTutors.com - Best Home & Online Tutors",
                  "description": "Find expert home tutors in Delhi and online tutors across India",
                  "publisher": {
                    "@id": "https://delhitutors.com/#organization"
                  },
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": "https://delhitutors.com/search?q={search_term_string}",
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "Service",
                  "@id": "https://delhitutors.com/#service",
                  "serviceType": "Home Tutoring Services",
                  "provider": {
                    "@id": "https://delhitutors.com/#organization"
                  },
                  "areaServed": {
                    "@type": "City",
                    "name": "Delhi"
                  },
                  "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Tutoring Services",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Home Tuition for Classes 1-12"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "Online Tutoring"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "IIT JEE Coaching"
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Service",
                          "name": "NEET Preparation"
                        }
                      }
                    ]
                  }
                },
                {
                  "@type": "BreadcrumbList",
                  "@id": "https://delhitutors.com/#breadcrumb",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "Home",
                      "item": "https://delhitutors.com"
                    }
                  ]
                }
              ]
            })
          }}
        />

        {/* Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "DelhiTutors.com",
              "image": "https://delhitutors.com/logo.png",
              "@id": "https://delhitutors.com",
              "url": "https://delhitutors.com",
              "telephone": "+91-9810120514",
              "priceRange": "₹₹",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Rectangle One, DLF Avenue South Gate, Saket",
                "addressLocality": "New Delhi",
                "postalCode": "110017",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 28.6139,
                "longitude": 77.2090
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "09:00",
                "closes": "21:00"
              }
            })
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <Footer />
        <WhatsAppFloat />
        <LeadPopup />
      </body>
    </html>
  )
}