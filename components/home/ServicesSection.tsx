'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

export default function ServicesSection() {
  const router = useRouter()

  const handleClick = () => {
    router.push('/contact')
  }
  return (
    <section className="bg-gradient-to-b top-10 from-white to-gray-50 py-0">
      <div className="max-w-7xl mx-auto py-2 px-3 ">
        <div className="relative mb-10">
            <div className="absolute -inset-6 bg-gradient-to-r from-orange-200 to-orange-300 rounded-3xl blur-2xl opacity-30"></div>
            <div className="relative bg-white p-2 rounded-2xl shadow-2xl">

              <Image
                src="/one.jpeg"
                alt="Online tutoring session with interactive tools"
                width={600}
                height={400}
                className="rounded-xl object-cover w-full h-full "
              />
              {/* Overlay Elements */}
              <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-700">Live Session</span>
                </div>
              </div>
              <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg">
                <div className="text-sm font-medium text-gray-700">Interactive Whiteboard</div>
              </div>
            </div>
          </div>
        

          {/* ONLINE TUITION SECTION */}
       <div className="w-full bg-white  rounded-2xl p-6 md:p-5 shadow-sm border border-gray-100">
  {/* Heading */}
  <div className="mb-4">
    <h3 className="text-2xl md:text-2xl font-bold text-gray-900 mb-2">
      Why choose 1:1 Live Online Tuition 💻
    </h3>
    <p className="text-gray-600 text-base md:text-lg max-w-2xl">
      Personalized, flexible and result-oriented learning designed for every student.
    </p>
  </div>

  {/* Benefits */}
  <div className="grid sm:grid-cols-2 gap-2 mb-10">
    {[
      {
        title: "Personalized Attention",
        desc: "Every class is customized to the student’s learning pace and needs."
      },
      {
        title: "Flexible Scheduling",
        desc: "Classes planned as per your daily routine and availability."
      },
      {
        title: "Focused Learning",
        desc: "One-to-one sessions ensure complete clarity with zero distractions."
      },
      {
        title: "Expert Teachers",
        desc: "Certified, experienced and result-driven educators."
      },
      {
        title: "Boosts Confidence",
        desc: "Doubt-free learning builds strong subject confidence."
      },
      {
        title: "Better Results",
        desc: "Improved grades, exam readiness and performance."
      },
      {
        title: "Wide Subject Coverage",
        desc: "School subjects, IIT-JEE, NEET, CAT, SAT & more."
      },
      {
        title: "Learn From Anywhere",
        desc: "Access top tutors from India and abroad."
      }
    ].map((item, i) => (
      <div
        key={i}
        className="flex gap-4 p-4 rounded-xl border border-gray-100 hover:shadow-md transition"
      >
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold">
          ✓
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">
            {item.title}
          </h4>
          <p className="text-sm text-gray-600 mt-1">
            {item.desc}
          </p>
        </div>
      </div>
    ))}
  </div>

  {/* CTA */}
  <button
    onClick={handleClick}
    className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
  >
    Start Your Online Journey
    <ArrowRight size={20} />
  </button>
</div>


        {/* HOME TUITION SECTION */}
        {/* <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
        {/* <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-6 bg-gradient-to-r from-green-200 to-green-300 rounded-3xl blur-2xl opacity-30"></div> */}
        {/* <div className="relative bg-white p-2 rounded-2xl shadow-2xl"> */}
        {/* <Image
                  src="/img1.jpeg"
                  alt="Home tutoring session with personal attention"
                  width={600}
                  height={400}
                  className="rounded-xl object-cover w-full h-[400px]"
                /> */}
        {/* Overlay Elements */}
        {/* <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg">
                  <div className="flex items-center gap-2">
                    <Home className="text-green-600" size={16} />
                    <span className="text-sm font-medium text-gray-700">At Your Home</span>
                  </div>
                </div> */}
        {/* <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg">
                  <div className="text-sm font-medium text-gray-700">Premium Experience</div>
                </div> */}
        {/* </div> */}
        {/* </div> */}

        {/* Content */}
        {/* <div className="space-y-8 order-1 lg:order-2"> */}
        {/* <div className="space-y-4"> */}
        {/* <div className="inline-flex items-center gap-2 bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                  <Home size={16} />
                  <span>Premium Service</span>
                </div> */}

        {/* <h3 className="text-4xl lg:text-5xl font-bold text-gray-900">
                  Home Tuition
                </h3> */}
        {/* <p className="text-xl text-gray-600 font-medium">
                  Exclusive to South Delhi
                </p> */}
        {/* <p className="text-lg text-gray-700 leading-relaxed">
                  Experience premium education at your doorstep with our carefully selected elite tutors.
                  Enjoy personalized attention in the comfort of your own home.
                </p> */}
        {/* </div> */}

        {/* Benefits List */}
        {/* <div className="space-y-4">
                {[
                  { icon: Home, text: "Personalized attention in familiar environment", color: "text-green-600" },
                  { icon: MapPin, text: "Verified elite tutors from top institutions", color: "text-blue-600" },
                  { icon: Users, text: "Direct face-to-face interaction", color: "text-purple-600" },
                  { icon: Award, text: "Premium learning experience", color: "text-orange-600" },
                  { icon: Target, text: "Customized learning plans", color: "text-indigo-600" },
                  { icon: Zap, text: "Immediate doubt resolution", color: "text-red-600" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 bg-white p-4 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                    <div className={`p-2 rounded-lg bg-gray-50 ${item.color} flex-shrink-0`}>
                      <item.icon size={18} />
                    </div>
                    <span className="font-medium text-gray-700">{item.text}</span>
                  </div>
                ))}
              </div> */}

        {/* <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group">
                Book Home Session
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div> */}
        {/* </div>  */}
        {/* </div>  */}

        {/* Bottom Stats */}
        {/* <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { number: '500+', label: 'Students Taught', icon: Users, color: 'from-blue-500 to-blue-600' },
            { number: '98%', label: 'Success Rate', icon: Award, color: 'from-green-500 to-green-600' },
            { number: '50+', label: 'Expert Tutors', icon: Star, color: 'from-purple-500 to-purple-600' },
            { number: '24/7', label: 'Support Available', icon: Clock, color: 'from-orange-500 to-orange-600' }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className={`inline-flex p-3 rounded-full bg-gradient-to-r ${stat.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  )
}
