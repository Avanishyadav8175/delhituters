import { ArrowRight, Award, CheckCircle, Mail, Phone, Star, Users } from 'lucide-react'
import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="">
      {/* Background Pattern */}
      {/* <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white rounded-full blur-3xl opacity-5"></div>
      </div> */}

      {/* <div className="container-custom relative">
        <div className="max-w-5xl mx-auto">
          {/* Main CTA Content */}
          {/* <div className="text-center text-white space-y-8 mb-16">
            {/* Trust Badge */}
            {/* <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
              <CheckCircle size={16} />
              <span>Join 500+ Successful Students</span>
            </div> */}

            {/* <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              Ready to Transform Your
              <span className="block text-primary-200">Learning Journey?</span>
            </h2> */}

            {/* <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Book your FREE demo class today and experience the difference our expert tutors can make!
            </p> */}

            {/* CTA Buttons */}
            {/* <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/contact"
                className="bg-white text-primary-600 hover:bg-primary-50 font-bold py-5 px-10 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl hover:shadow-3xl hover:scale-105 group min-w-[280px]"
              >
                <span className="text-lg">Book FREE Demo Class</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
              </Link>

              <a
                href="tel:+919876543210"
                className="bg-transparent border-3 border-white text-white hover:bg-white hover:text-primary-600 font-bold py-5 px-10 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105 min-w-[280px]"
              >
                <Phone size={24} />
                <span className="text-lg">Call Now: +91 98765 43210</span>
              </a>
            </div> */}

            {/* Trust Indicators */}
            {/* <div className="flex flex-wrap justify-center items-center gap-8 pt-8">
              <div className="flex items-center gap-2 text-primary-100">
                <Star className="text-yellow-400 fill-current" size={20} />
                <span className="font-medium">5-Star Rated Service</span>
              </div>
              <div className="flex items-center gap-2 text-primary-100">
                <CheckCircle size={20} />
                <span className="font-medium">100% Satisfaction Guaranteed</span>
              </div>
              <div className="flex items-center gap-2 text-primary-100">
                <Users size={20} />
                <span className="font-medium">Expert Verified Tutors</span>
              </div>
            </div> */}
          {/* </div> */} 

          {/* Stats Section */}
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { number: "500+", label: "Happy Students", icon: Users, description: "Across India & Abroad" },
              { number: "98%", label: "Success Rate", icon: Award, description: "Proven Track Record" },
              { number: "50+", label: "Expert Tutors", icon: Star, description: "From Top Institutions" }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="inline-flex p-4 bg-white/20 rounded-full mb-4">
                  <stat.icon className="text-white" size={32} />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-xl font-semibold text-primary-100 mb-1">{stat.label}</div>
                <div className="text-sm text-primary-200">{stat.description}</div>
              </div>
            ))}
          </div> */}

          {/* Contact Information */}
          {/* <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Have Questions? We're Here to Help!</h3>
              <p className="text-primary-100">Get in touch with our education consultants</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="mailto:info@delhitutors.com"
                className="flex items-center gap-3 text-white hover:text-primary-200 transition-colors bg-white/10 px-6 py-3 rounded-xl hover:bg-white/20"
              >
                <Mail size={24} />
                <div className="text-left">
                  <div className="font-semibold">Email Us</div>
                  <div className="text-sm text-primary-200">info@delhitutors.com</div>
                </div>
              </a>

              <div className="hidden sm:block w-px h-12 bg-white/30"></div>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-white hover:text-primary-200 transition-colors bg-white/10 px-6 py-3 rounded-xl hover:bg-white/20"
              >
                <Phone size={24} />
                <div className="text-left">
                  <div className="font-semibold">Call Us</div>
                  <div className="text-sm text-primary-200">+91 98765 43210</div>
                </div>
              </a>
            </div>
          </div> */}

          {/* Final Message */}
          {/* <div className="text-center mt-12 pt-8 border-t border-white/20">
            <p className="text-primary-100 text-lg">
              🎯 <span className="font-semibold">Limited Time:</span> Get your first demo class absolutely FREE!
              <span className="block mt-2 text-sm">No hidden charges • No commitments • Just quality education</span>
            </p>
          </div> */}
        {/* </div> */}
      {/* </div> */} 
    </section>
  )
}