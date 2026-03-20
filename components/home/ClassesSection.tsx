import { GraduationCap, Target, Trophy } from 'lucide-react'

export default function ClassesSection() {
  const classCategories = [
    {
      title: "1st to 12th",
      description: "Complete school curriculum coverage",
      icon: GraduationCap,
      color: "blue"
    },
    {
      title: "IIT JEE, NEET, B.Tech, B.Com",
      description: "Engineering & Medical entrance preparation",
      icon: Target,
      color: "green"
    },
    {
      title: "BBA, MBA, CAT, SAT etc.",
      description: "Management & International exam prep",
      icon: Trophy,
      color: "purple"
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            WE Offer Tutoring Service For Classes
          </h2>
          <div className="w-32 h-1 bg-red-600 mx-auto mb-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {classCategories.map((category, index) => {
            const IconComponent = category.icon
            const colorClasses = {
              blue: "from-blue-500 to-blue-600 bg-blue-100 text-blue-600",
              green: "from-green-500 to-green-600 bg-green-100 text-green-600", 
              purple: "from-purple-500 to-purple-600 bg-purple-100 text-purple-600"
            }

            return (
              <div key={index} className="relative group">
                {/* Check mark */}
                <div className="absolute -top-2 -left-2 bg-green-500 text-white rounded-full p-2 z-10">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 h-full hover:border-primary-300 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                  <div className="text-center">
                    <div className={`inline-flex p-4 rounded-full mb-6 ${colorClasses[category.color as keyof typeof colorClasses].split(' ').slice(2).join(' ')}`}>
                      <IconComponent size={32} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      {category.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="bg-blue-300 text-black rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Learning Journey?
            </h3>
            <p className="text-black mb-6">
              Join thousands of successful students who achieved their goals with our expert tutors
            </p>
            <button className="bg-white text-black font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}