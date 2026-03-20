import Header from '@/components/Header'
import { getBlogPosts } from '@/lib/blog'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Educational Blog - Study Tips, Exam Prep & Career Guidance | DelhiTutors',
  description: 'Expert educational blog with study tips, exam preparation strategies, career guidance for students. Read about IIT JEE, NEET, CBSE, ICSE board exams, learning techniques, subject guides, parenting tips. Updated regularly by experienced educators.',
  keywords: 'education blog india, study tips, exam preparation tips, IIT JEE preparation, NEET preparation guide, CBSE exam tips, ICSE study guide, board exam preparation, career guidance students, learning techniques, academic success tips, tutoring advice, student motivation, parenting education, class 10 tips, class 12 tips, competitive exam preparation, study strategies, time management students, effective learning methods',
  alternates: {
    canonical: 'https://delhitutors.com/blog',
  },
  openGraph: {
    title: 'Educational Blog | Expert Study Tips & Exam Preparation',
    description: 'Expert educational content covering study tips, exam preparation strategies, career guidance, and academic success techniques',
    type: 'website',
    url: 'https://delhitutors.com/blog',
    images: [
      {
        url: 'https://delhitutors.com/blog-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DelhiTutors Educational Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Educational Blog | DelhiTutors.com',
    description: 'Expert study tips, exam preparation strategies, and career guidance for students',
    images: ['https://delhitutors.com/blog-og-image.jpg'],
  },
}

export default function BlogPage() {
  const blogPosts = getBlogPosts()

  return (
    <main>
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-brown-50 section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-brown-800 mb-6">
            Educational Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover expert insights, study tips, and educational guidance to help you succeed in your academic journey.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <span className="bg-white px-4 py-2 rounded-full">Study Tips</span>
            <span className="bg-white px-4 py-2 rounded-full">Exam Preparation</span>
            <span className="bg-white px-4 py-2 rounded-full">Career Guidance</span>
            <span className="bg-white px-4 py-2 rounded-full">Tutoring Insights</span>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{new Date(post.publishedAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Stay Updated with Educational Insights
            </h2>
            <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
              Get the latest study tips, exam strategies, and educational guidance delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-300"
              />
              <button className="bg-white text-primary-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}