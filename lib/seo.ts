// SEO Utility Functions for DelhiTutors.com

export interface SEOConfig {
  title: string
  description: string
  keywords?: string
  canonical?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
}

export const defaultSEO = {
  siteName: 'DelhiTutors.com',
  siteUrl: 'https://delhitutors.com',
  twitterHandle: '@delhitutors',
  defaultImage: 'https://delhitutors.com/og-image.jpg',
  locale: 'en_IN',
  phone: '+91-9810120514',
  email: 'info@delhitutors.com',
  address: 'Rectangle One, DLF Avenue South Gate, Saket, New Delhi-110017',
}

// Generate FAQ Schema
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

// Generate Breadcrumb Schema
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

// Generate Course Schema
export function generateCourseSchema(course: {
  name: string
  description: string
  provider: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: course.provider,
      sameAs: defaultSEO.siteUrl,
    },
    url: course.url,
  }
}

// Generate Review Schema
export function generateReviewSchema(reviews: Array<{
  author: string
  rating: number
  reviewBody: string
  datePublished: string
}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'DelhiTutors Tutoring Services',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: reviews.length.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    review: reviews.map((review) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author,
      },
      datePublished: review.datePublished,
      reviewBody: review.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating.toString(),
        bestRating: '5',
        worstRating: '1',
      },
    })),
  }
}

// Generate Article Schema for Blog Posts
export function generateArticleSchema(article: {
  title: string
  description: string
  image: string
  datePublished: string
  dateModified: string
  author: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: defaultSEO.siteName,
      logo: {
        '@type': 'ImageObject',
        url: `${defaultSEO.siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': article.url,
    },
  }
}

// Generate keywords from content
export function generateKeywords(baseKeywords: string[], additionalTerms: string[]): string {
  const allKeywords = [...baseKeywords, ...additionalTerms]
  return allKeywords.join(', ')
}

// Common Delhi locations for local SEO
export const delhiLocations = [
  'South Delhi',
  'North Delhi',
  'East Delhi',
  'West Delhi',
  'Central Delhi',
  'Saket',
  'Hauz Khas',
  'Greater Kailash',
  'Defence Colony',
  'Vasant Vihar',
  'Dwarka',
  'Rohini',
  'Pitampura',
  'Janakpuri',
  'Lajpat Nagar',
  'Nehru Place',
  'Connaught Place',
  'Karol Bagh',
  'Punjabi Bagh',
  'Mayur Vihar',
  'Noida',
  'Gurgaon',
  'Faridabad',
  'Ghaziabad',
]

// Common subjects for SEO
export const subjects = [
  'Mathematics',
  'Science',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Hindi',
  'Social Studies',
  'History',
  'Geography',
  'Economics',
  'Accountancy',
  'Business Studies',
  'Computer Science',
  'Information Technology',
]

// Common exam keywords
export const examKeywords = [
  'IIT JEE',
  'NEET',
  'CBSE',
  'ICSE',
  'ISC',
  'IGCSE',
  'CAT',
  'CLAT',
  'NDA',
  'Board Exams',
  'Competitive Exams',
]
