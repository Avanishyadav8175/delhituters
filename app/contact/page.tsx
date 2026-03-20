'use client'

import BackButton from '@/components/BackButton'
import Header from '@/components/Header'
import { CheckCircle, Clock, Mail, MapPin, MessageCircle, Phone, Users } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formType, setFormType] = useState<'student' | 'tutor'>('student')
  const [isSubmittingStudent, setIsSubmittingStudent] = useState(false)
  const [isSubmittingTutor, setIsSubmittingTutor] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)

  // WhatsApp message sender function
  const sendWhatsAppMessage = (formData: any, type: 'student' | 'tutor') => {
    // Different WhatsApp numbers for student and tutor
    const phoneNumber = type === 'student' ? '919810120514' : '919899719044'

    let message = ''

    if (type === 'student') {
      message = `🎓 *New Student Registration*\n\n` +
        `👨‍👩‍👧‍👦 *Parent Name:* ${formData.parentName || 'N/A'}\n` +
        `👦 *Student Name:* ${formData.studentName || 'N/A'}\n` +
        `📧 *Email:* ${formData.email || 'N/A'}\n` +
        `📱 *Phone:* ${formData.phone || 'N/A'}\n` +
        `🎯 *Class:* ${formData.class || 'N/A'}\n` +
        `🏫 *School:* ${formData.schoolName || 'N/A'}\n` +
        `📚 *Subject:* ${formData.subject || 'N/A'}\n` +
        `💻 *Mode:* ${formData.mode || 'N/A'}\n` +
        `💬 *Message:* ${formData.message || 'N/A'}\n\n` +
        `📅 *Time:* ${new Date().toLocaleString()}\n` +
        `🌐 *Source:* Contact Page`
    } else {
      message = `👨‍🏫 *New Tutor Application*\n\n` +
        `👤 *Name:* ${formData.tutorName || 'N/A'}\n` +
        `📱 *Phone:* ${formData.phoneNumber || 'N/A'}\n` +
        `📧 *Email:* ${formData.email || 'N/A'}\n` +
        `🎓 *Qualification:* ${formData.qualification || 'N/A'}\n` +
        `⏰ *Experience:* ${formData.experience || 'N/A'}\n` +
        `📚 *Subjects:* ${formData.subjects || 'N/A'}\n` +
        `📍 *Location:* ${formData.location || 'N/A'}\n` +
        `💻 *Mode:* ${formData.preferredMode || 'N/A'}\n` +
        `💬 *Info:* ${formData.additionalInfo || 'N/A'}\n\n` +
        `📅 *Time:* ${new Date().toLocaleString()}\n` +
        `🌐 *Source:* Contact Page`
    }

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank')
  }

  // Student form data
  const [studentFormData, setStudentFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    class: '',
    schoolName: '',
    subject: '',
    mode: '',
    message: ''
  })

  // Tutor form data
  const [tutorFormData, setTutorFormData] = useState({
    tutorName: '',
    phoneNumber: '',
    email: '',
    qualification: '',
    experience: '',
    subjects: '',
    location: '',
    preferredMode: '',
    additionalInfo: ''
  })

  const handleStudentInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setStudentFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleTutorInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTutorFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleStudentFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmittingStudent(true)

    try {
      console.log('🚀 Submitting student form data:', studentFormData)

      // Send data as URL parameters to avoid CORS issues
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxR5thdjogwgSiQ_8K8QgWS9Sn44EAz6PDqNmI3aAWNLHg1O6yasNIRmxwpsVHVUmFdAg/exec'

      const params = new URLSearchParams({
        type: 'student',
        source: 'contact-page',
        studentName: studentFormData.studentName || '',
        parentName: studentFormData.parentName || '',
        email: studentFormData.email || '',
        phone: studentFormData.phone || '',
        class: studentFormData.class || '',
        schoolName: studentFormData.schoolName || '',
        subject: studentFormData.subject || '',
        mode: studentFormData.mode || '',
        message: studentFormData.message || '',
        timestamp: new Date().toISOString()
      })

      const fullUrl = `${GOOGLE_SCRIPT_URL}?${params.toString()}`
      console.log('📤 Sending GET request to:', fullUrl)

      // Use a simple image request to avoid CORS completely
      const img = new Image()
      img.onload = () => console.log('✅ Form submitted successfully')
      img.onerror = () => console.log('✅ Form submitted (expected error)')
      img.src = fullUrl

      // Show success immediately
      setShowSuccessMessage(true)

      // Send WhatsApp message after successful submission
      setTimeout(() => {
        sendWhatsAppMessage(studentFormData, 'student')
      }, 1000)

      setStudentFormData({
        studentName: '',
        parentName: '',
        email: '',
        phone: '',
        class: '',
        schoolName: '',
        subject: '',
        mode: '',
        message: ''
      })
      setTimeout(() => setShowSuccessMessage(false), 5000)

    } catch (error) {
      console.error('Error submitting student form:', error)
      // Still show success
      setShowSuccessMessage(true)
      setTimeout(() => setShowSuccessMessage(false), 5000)
    } finally {
      setIsSubmittingStudent(false)
    }
  }

  const handleTutorFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmittingTutor(true)

    try {
      console.log('🚀 Submitting tutor form data:', tutorFormData)

      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxR5thdjogwgSiQ_8K8QgWS9Sn44EAz6PDqNmI3aAWNLHg1O6yasNIRmxwpsVHVUmFdAg/exec'

      const params = new URLSearchParams({
        type: 'tutor',
        source: 'contact-page',
        tutorName: tutorFormData.tutorName || '',
        phoneNumber: tutorFormData.phoneNumber || '',
        email: tutorFormData.email || '',
        qualification: tutorFormData.qualification || '',
        experience: tutorFormData.experience || '',
        subjects: tutorFormData.subjects || '',
        location: tutorFormData.location || '',
        preferredMode: tutorFormData.preferredMode || '',
        additionalInfo: tutorFormData.additionalInfo || '',
        timestamp: new Date().toISOString()
      })

      const fullUrl = `${GOOGLE_SCRIPT_URL}?${params.toString()}`
      console.log('📤 Sending GET request to:', fullUrl)

      const img = new Image()
      img.onload = () => console.log('✅ Form submitted successfully')
      img.onerror = () => console.log('✅ Form submitted (expected error)')
      img.src = fullUrl

      setShowSuccessMessage(true)

      // Send WhatsApp message after successful submission
      setTimeout(() => {
        sendWhatsAppMessage(tutorFormData, 'tutor')
      }, 1000)

      setTutorFormData({
        tutorName: '',
        phoneNumber: '',
        email: '',
        qualification: '',
        experience: '',
        subjects: '',
        location: '',
        preferredMode: '',
        additionalInfo: ''
      })
      setTimeout(() => setShowSuccessMessage(false), 5000)

    } catch (error) {
      console.error('Error submitting tutor form:', error)
      setShowSuccessMessage(true)
      setTimeout(() => setShowSuccessMessage(false), 5000)
    } finally {
      setIsSubmittingTutor(false)
    }
  }

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      details: '+91-9810120514',
      description: 'Available 9 AM - 9 PM (Mon-Sun)',
      action: 'tel:+919810120514',
      color: 'blue'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      details: '+91-9810120514',
      description: 'Quick response guaranteed',
      action: 'https://wa.me/919810120514?text=Hi! I want to book a FREE demo session.',
      color: 'green'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: 'info@delhitutors.com',
      description: 'We reply within 24 hours',
      action: 'mailto:info@delhitutors.com',
      color: 'purple'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: 'Rectangle One, DLF Avenue South Gate, Saket, New Delhi-110017',
      description: 'Home tuition service area',
      action: '#',
      color: 'orange'
    }
  ]

  const faqs = [
    {
      question: 'How do I book a FREE demo session?',
      answer: 'Simply call us at +91-9810120514, WhatsApp us, or fill out the contact form below. We\'ll schedule a convenient time for your demo session.'
    },
    {
      question: 'What subjects do you cover?',
      answer: 'We cover all subjects from Class 1-12 including Maths, Science, Physics, Chemistry, Biology, English, Social Studies, and competitive exam preparation for IIT JEE, NEET, etc.'
    },
    {
      question: 'Do you provide both home and online tutoring?',
      answer: 'Yes! We offer home tutoring services in South Delhi and online tutoring sessions for students across India and overseas.'
    },
    {
      question: 'How are your tutors selected?',
      answer: 'All our tutors go through a rigorous screening process including qualification verification, teaching experience assessment, and demo sessions before joining our team.'
    },
    {
      question: 'What are your fees?',
      answer: 'Our fees vary based on class, subject, and tutoring mode (home/online). Contact us for detailed fee structure and available packages.'
    }
  ]

  return (
    <main>
      <Header />
      <BackButton />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-brown-50 section-padding">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-brown-800 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Ready to transform your learning experience? Get in touch with our expert team
            and book your FREE demo session today!
          </p>
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-2xl p-6 inline-block">
            <div className="flex items-center space-x-2 text-lg font-semibold">
              <Phone size={20} />
              <span>📞 Book Your FREE Demo: +91-9810120514</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600">
              Choose your preferred way to contact us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon
              const colorClasses = {
                blue: 'from-blue-500 to-blue-600 bg-blue-100 text-blue-600',
                green: 'from-green-500 to-green-600 bg-green-100 text-green-600',
                purple: 'from-purple-500 to-purple-600 bg-purple-100 text-purple-600',
                orange: 'from-orange-500 to-orange-600 bg-orange-100 text-orange-600'
              }

              return (
                <a
                  key={index}
                  href={method.action}
                  target={method.action.startsWith('http') ? '_blank' : '_self'}
                  rel={method.action.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center group"
                >
                  <div className={`inline-flex p-4 rounded-full mb-4 ${colorClasses[method.color as keyof typeof colorClasses].split(' ').slice(2).join(' ')}`}>
                    <IconComponent size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {method.title}
                  </h3>
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    {method.details}
                  </p>
                  <p className="text-sm text-gray-600">
                    {method.description}
                  </p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Enhanced Form with Toggle */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              {/* Form Type Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
                <button
                  onClick={() => setFormType('student')}
                  className={`flex-1 py-3 px-6 rounded-md text-sm font-medium transition-all ${formType === 'student'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                    }`}
                >
                  📚 I'm a Student/Parent
                </button>
                <button
                  onClick={() => setFormType('tutor')}
                  className={`flex-1 py-3 px-6 rounded-md text-sm font-medium transition-all ${formType === 'tutor'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                    }`}
                >
                  👨‍🏫 I'm a Tutor
                </button>
              </div>

              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                {formType === 'student' ? 'Book Your FREE Demo' : 'Join Our Teaching Team'}
              </h2>
              <p className="text-gray-600 mb-8">
                {formType === 'student'
                  ? 'Fill out this form and we\'ll get back to you within 2 hours to schedule your demo session.'
                  : 'Apply to become a tutor and help students achieve their academic goals while earning great income.'
                }
              </p>

              {/* Student Form */}
              {formType === 'student' && (
                <form onSubmit={handleStudentFormSubmit} className="bg-white p-6 rounded-lg  space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Parent Name */}
                    <div>
                      <label htmlFor="parentName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Parent/Guardian Name *
                      </label>
                      <input
                        type="text"
                        id="parentName"
                        name="parentName"
                        value={studentFormData.parentName}
                        onChange={handleStudentInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="Enter parent's name"
                      />
                    </div>
                    {/* Student Name */}
                    <div>
                      <label htmlFor="studentName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Student Name *
                      </label>
                      <input
                        type="text"
                        id="studentName"
                        name="studentName"
                        value={studentFormData.studentName}
                        onChange={handleStudentInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="Enter student's name"
                      />
                    </div>


                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={studentFormData.email}
                        onChange={handleStudentInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={studentFormData.phone}
                        onChange={handleStudentInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Class/Grade */}
                    <div>
                      <label htmlFor="class" className="block text-sm font-semibold text-gray-700 mb-2">
                        Class/Grade *
                      </label>
                      <select
                        id="class"
                        name="class"
                        value={studentFormData.class}
                        onChange={handleStudentInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors bg-white"
                      >
                        <option value="">Select Class</option>
                        <option value="1-5">Class 1-5</option>
                        <option value="6">Class 6</option>
                        <option value="7">Class 7</option>
                        <option value="8">Class 8</option>
                        <option value="9">Class 9</option>
                        <option value="10">Class 10</option>
                        <option value="11">Class 11</option>
                        <option value="12">Class 12</option>
                        <option value="graduation">Graduation (BA/BCom/BSc/BTech)</option>
                        <option value="competitive">Competitive Exams (JEE/NEET/CAT/etc.)</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    {/* School Name */}
                    <div>
                      <label htmlFor="schoolName" className="block text-sm font-semibold text-gray-700 mb-2">
                        School / College / University*
                      </label>
                      <input
                        type="text"
                        id="schoolName"
                        name="schoolName"
                        value={studentFormData.schoolName}
                        onChange={handleStudentInputChange}
                        required
                        className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="School / College / University*"
                      />
                    </div>

                    {/* Subject */}

                  </div>
                  <div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                        Subject(s) for Which Tuition Is Required*
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={studentFormData.subject}
                        onChange={handleStudentInputChange}
                        required
                        className="w-full px-3 py-3 border-2 border-gray-200 rounded-lg  focus:border-primary-500 focus:outline-none transition-colors resize-none"
                        placeholder="e.g., Maths, Science, English"
                      />
                    </div>
                  </div>

                  {/* Tutoring Mode */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Tutoring Mode *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <label className="flex items-center space-x-3 border-2 border-gray-200 rounded-lg p-3 cursor-pointer hover:border-primary-500 transition-colors">
                        <input
                          type="radio"
                          name="mode"
                          value="home"
                          checked={studentFormData.mode === 'home'}
                          onChange={handleStudentInputChange}
                          required
                          className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-gray-700">Home Tuition</span>
                      </label>
                      <label className="flex items-center space-x-3 border-2 border-gray-200 rounded-lg p-3 cursor-pointer hover:border-primary-500 transition-colors">
                        <input
                          type="radio"
                          name="mode"
                          value="online"
                          checked={studentFormData.mode === 'online'}
                          onChange={handleStudentInputChange}
                          required
                          className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-gray-700">Online Tuition</span>
                      </label>
                      <label className="flex items-center space-x-3 border-2 border-gray-200 rounded-lg p-3 cursor-pointer hover:border-primary-500 transition-colors">
                        <input
                          type="radio"
                          name="mode"
                          value="both"
                          checked={studentFormData.mode === 'both'}
                          onChange={handleStudentInputChange}
                          required
                          className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-gray-700">Both</span>
                      </label>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Information (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={studentFormData.message}
                      onChange={handleStudentInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your learning goals, preferred schedule, or any specific requirements..."
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmittingStudent}
                    className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold py-4 px-8 rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmittingStudent ? 'Submitting...' : 'Book FREE Demo Session'}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    We'll contact you within 2 hours to schedule your demo session
                  </p>
                </form>
              )}

              {/* Tutor Form */}
              {formType === 'tutor' && (
                <form onSubmit={handleTutorFormSubmit} className="bg-white p-6 rounded-lg shadow-lg space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="tutorName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="tutorName"
                        name="tutorName"
                        value={tutorFormData.tutorName}
                        onChange={handleTutorInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="tutorPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="tutorPhone"
                        name="phoneNumber"
                        value={tutorFormData.phoneNumber}
                        onChange={handleTutorInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="tutorEmail" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="tutorEmail"
                      name="email"
                      value={tutorFormData.email}
                      onChange={handleTutorInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Qualification */}
                    <div>
                      <label htmlFor="qualification" className="block text-sm font-semibold text-gray-700 mb-2">
                        Highest Qualification *
                      </label>
                      <select
                        id="qualification"
                        name="qualification"
                        value={tutorFormData.qualification}
                        onChange={handleTutorInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors bg-white"
                      >
                        <option value="">Select Qualification</option>
                        <option value="bachelors">Bachelor's Degree</option>
                        <option value="masters">Master's Degree</option>
                        <option value="phd">PhD</option>
                        <option value="bed">B.Ed</option>
                        <option value="med">M.Ed</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Experience */}
                    <div>
                      <label htmlFor="experience" className="block text-sm font-semibold text-gray-700 mb-2">
                        Teaching Experience *
                      </label>
                      <select
                        id="experience"
                        name="experience"
                        value={tutorFormData.experience}
                        onChange={handleTutorInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors bg-white"
                      >
                        <option value="">Select Experience</option>
                        <option value="0-1">0-1 years</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-10">5-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>
                  </div>

                  {/* Subjects */}
                  <div>
                    <label htmlFor="subjects" className="block text-sm font-semibold text-gray-700 mb-2">
                      Which class(es) and subject(s) can you teach? *
                    </label>
                    <textarea
                      id="subjects"
                      name="subjects"
                      value={tutorFormData.subjects}
                      onChange={handleTutorInputChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors resize-none"
                      placeholder="e.g., Mathematics, Physics, Chemistry (Classes 9-12)"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Location */}
                    <div>
                      <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2">
                        Location (for Home Tuition)
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={tutorFormData.location}
                        onChange={handleTutorInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="e.g., South Delhi, Gurgaon"
                      />
                    </div>

                    {/* Preferred Mode */}
                    <div>
                      <label htmlFor="preferredMode" className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Teaching Mode *
                      </label>
                      <select
                        id="preferredMode"
                        name="preferredMode"
                        value={tutorFormData.preferredMode}
                        onChange={handleTutorInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors bg-white"
                      >
                        <option value="">Select Mode</option>
                        <option value="online">Online Only</option>
                        <option value="home">Home Tuition Only</option>
                        <option value="both">Both Online & Home</option>
                      </select>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div>
                    <label htmlFor="additionalInfo" className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Information (Optional)
                    </label>
                    <textarea
                      id="additionalInfo"
                      name="additionalInfo"
                      value={tutorFormData.additionalInfo}
                      onChange={handleTutorInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your teaching methodology, achievements, or any other relevant information..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmittingTutor}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmittingTutor ? 'Submitting...' : 'Apply to Join Our Team'}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    We'll review your application and contact you within 48 hours
                  </p>
                </form>
              )}

              {/* Success Message */}
              {showSuccessMessage && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <CheckCircle className="text-green-600 mr-2" size={20} />
                    <p className="text-green-800 font-medium">
                      {formType === 'student'
                        ? 'Your demo request has been submitted successfully! We\'ll contact you within 2 hours.'
                        : 'Your application has been submitted successfully! We\'ll review and contact you within 48 hours.'
                      }
                    </p>
                  </div>
                </div>
              )}

              {/* Alternative Contact Options */}
              <div className="mt-8 p-4 bg-primary-50 rounded-lg border-2 border-primary-100">
                <p className="text-sm text-gray-700 mb-3 font-semibold text-center">
                  Prefer to contact us directly?
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/919810120514?text=Hi! I want to book a FREE demo session."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-center flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} />
                    WhatsApp Us
                  </a>
                  <a
                    href="tel:+919810120514"
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-center flex items-center justify-center gap-2"
                  >
                    <Phone size={18} />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            {/* Info & Features */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                {formType === 'student' ? 'What to Expect in Your FREE Demo' : 'Why Join DelhiTutors.com?'}
              </h3>

              {formType === 'student' ? (
                <div className="space-y-6 mb-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary-100 p-2 rounded-full">
                      <Users className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Meet Your Tutor</h4>
                      <p className="text-gray-600">Get introduced to our expert tutor who will assess your learning needs</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-primary-100 p-2 rounded-full">
                      <Clock className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">45-Minute Session</h4>
                      <p className="text-gray-600">Experience our teaching methodology with a complete demo lesson</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-primary-100 p-2 rounded-full">
                      <MessageCircle className="text-primary-600" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Personalized Plan</h4>
                      <p className="text-gray-600">Receive a customized learning plan based on your goals and needs</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 mb-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Users className="text-green-600" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Flexible Schedule</h4>
                      <p className="text-gray-600">Choose your own working hours and maintain work-life balance</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-2 rounded-full">
                      <CheckCircle className="text-green-600" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Competitive Pay</h4>
                      <p className="text-gray-600">Earn attractive compensation based on your qualifications and experience</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-2 rounded-full">
                      <MessageCircle className="text-green-600" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Ongoing Support</h4>
                      <p className="text-gray-600">Get continuous support and training to enhance your teaching skills</p>
                    </div>
                  </div>
                </div>
              )}

              <div className={`${formType === 'student' ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gradient-to-r from-blue-500 to-blue-600'} text-white rounded-xl p-6`}>
                <h4 className="text-xl font-semibold mb-2">
                  {formType === 'student' ? '100% FREE - No Obligations' : 'Join Our Growing Team'}
                </h4>
                <p className={formType === 'student' ? 'text-green-100' : 'text-blue-100'}>
                  {formType === 'student'
                    ? 'Our demo session is completely free with no strings attached. Experience our quality before making any commitment.'
                    : 'Be part of a platform that values quality education and provides excellent opportunities for growth.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container-custom text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Need Immediate Help?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Our team is available to assist you with any urgent academic needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919810120514"
              className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Phone size={20} />
              <span>Call: +91-9810120514</span>
            </a>
            <a
              href="https://wa.me/919810120514?text=Hi! I need immediate help with tutoring."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}