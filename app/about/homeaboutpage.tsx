'use client'

import { Heart } from 'lucide-react'
import { useState } from 'react'

export default function Abouthome() {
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
        `🏫 *School:* ${formData.subject || 'N/A'}\n` +
        `📚 *Subject:* ${formData.subject || 'N/A'}\n` +
        `💻 *Mode:* ${formData.mode || 'N/A'}\n` +
        `💬 *Message:* ${formData.message || 'N/A'}\n\n` +
        `📅 *Time:* ${new Date().toLocaleString()}\n` +
        `🌐 *Source:* About Page`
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
        `🌐 *Source:* About Page`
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

      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxR5thdjogwgSiQ_8K8QgWS9Sn44EAz6PDqNmI3aAWNLHg1O6yasNIRmxwpsVHVUmFdAg/exec'

      const params = new URLSearchParams({
        type: 'student',
        source: 'about-page',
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

      const img = new Image()
      img.onload = () => console.log('✅ Form submitted successfully')
      img.onerror = () => console.log('✅ Form submitted (expected error)')
      img.src = fullUrl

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
        source: 'about-page',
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

  return (
    <section className="bg-white py-8">
      <div className="w-full px-6">

        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-black px-4 py-2 rounded-full text-lg font-medium">
            <span>About Us</span>
          </div>
        </div>

        {/* About Text */}
        <p className="w-full text-lg md:text-xl text-gray-700 leading-relaxed md:leading-loose border-l-4 border-gray-900 pl-6 mb-12">
          DelhiTutors.com is a leading and trusted name in 1:1 live online tuition across India and abroad and home tuition in South Delhi, specializing in personalized one-on-one learning with qualified, experienced, certified, result-oriented teachers and College / University Professors across subjects such as Mathematics, Science, Commerce, Humanities, English, and foreign languages, offering tutoring for Classes 1st to 12th, competitive exams (IIT-JEE, NEET, CAT, SAT), and professional courses (B.Tech, B.Com Pass/Hons, BBA, MBA), with a strong focus on quality teaching, individual attention, flexible scheduling, and measurable academic results.
        </p>

        {/* DUAL CONTACT FORM */}
        <div className="max-w-2xl mx-auto  p-8 rounded-xl shadow-md">
          {/* Form Type Toggle */}
          <div className="flex  rounded-lg p-1 mb-8">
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

          <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
            {formType === 'student' ? '📚 Book Your FREE Demo Session' : '👨‍🏫 Join Our Teaching Team'}
          </h3>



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
                <Heart className="text-green-600 mr-2" size={20} />
                <p className="text-green-800 font-medium">
                  {formType === 'student'
                    ? 'Your demo request has been submitted successfully! We\'ll contact you within 2 hours.'
                    : 'Your application has been submitted successfully! We\'ll review and contact you within 48 hours.'
                  }
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}
