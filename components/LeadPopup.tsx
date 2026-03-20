'use client'

import { ArrowRight, Award, BookOpen, Calendar, CheckCircle, GraduationCap, Mail, MapPin, MessageCircle, Phone, User, Users, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function LeadPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formType, setFormType] = useState<'student' | 'tutor'>('student')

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
        `📱 *Phone:* ${formData.phoneNumber || 'N/A'}\n` +
        `🎯 *Class:* ${formData.classGrade || 'N/A'}\n` +
        `🏫 *School:* ${formData.schoolName || 'N/A'}\n` +
        `📚 *Subject:* ${formData.subject || 'N/A'}\n` +
        `💻 *Mode:* ${formData.mode || 'N/A'}\n` +
        `💬 *Message:* ${formData.message || 'N/A'}\n\n` +
        `📅 *Time:* ${new Date().toLocaleString()}\n` +
        `🌐 *Source:* Popup Form`
    } else {
      message = `👨‍🏫 *New Tutor Application*\n\n` +
        `👤 *Name:* ${formData.tutorName || 'N/A'}\n` +
        `📱 *Phone:* ${formData.phoneNumber || 'N/A'}\n` +
        `📧 *Email:* ${formData.email || 'N/A'}\n` +
        `🎓 *Qualification:* ${formData.qualification || 'N/A'}\n` +
        `⏰ *Experience:* ${formData.experience || 'N/A'}\n` +
        `📚 *Subjects:* ${formData.subjects || 'N/A'}\n` +
        `📍 *Location:* ${formData.location || 'N/A'}\n` +
        `💻 *Mode:* ${formData.preferredMode || 'N/A'}\n\n` +
        `📅 *Time:* ${new Date().toLocaleString()}\n` +
        `🌐 *Source:* Popup Form`
    }

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank')
  }
  const [studentFormData, setStudentFormData] = useState({
    parentName: '',
    studentName: '',
    email: '',
    phoneNumber: '',
    classGrade: '',
    schoolName: '',
    subject: '',
    mode: '',
    message: ''
  })
  const [tutorFormData, setTutorFormData] = useState({
    tutorName: '',
    phoneNumber: '',
    email: '',
    qualification: '',
    experience: '',
    subjects: '',
    location: '',
    preferredMode: ''
  })

  useEffect(() => {
    // Check if popup has been shown before
    const hasShownPopup = localStorage.getItem('leadPopupShown')

    if (!hasShownPopup) {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 10000) // Show after 10 seconds

      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    localStorage.setItem('leadPopupShown', 'true')
  }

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

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Basic validation
    if (!studentFormData.parentName || !studentFormData.studentName || !studentFormData.phoneNumber || !studentFormData.email) {
      alert('Please fill in all required fields')
      return
    }

    try {
      console.log('🚀 Submitting student form data:', studentFormData)

      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxR5thdjogwgSiQ_8K8QgWS9Sn44EAz6PDqNmI3aAWNLHg1O6yasNIRmxwpsVHVUmFdAg/exec'

      const params = new URLSearchParams({
        type: 'student',
        source: 'popup',
        studentName: studentFormData.studentName || '',
        parentName: studentFormData.parentName || '',
        email: studentFormData.email || '',
        phone: studentFormData.phoneNumber || '',
        class: studentFormData.classGrade || '',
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

      setIsSubmitted(true)

      // Send WhatsApp message after successful submission (Student)
      setTimeout(() => {
        sendWhatsAppMessage(studentFormData, 'student')
      }, 1000)

      setTimeout(() => {
        handleClose()
      }, 3000)

    } catch (error) {
      console.error('❌ Error submitting form:', error)
      setIsSubmitted(true)
      setTimeout(() => {
        handleClose()
      }, 3000)
    }
  }

  const handleTutorSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Basic validation
    if (!tutorFormData.tutorName || !tutorFormData.phoneNumber || !tutorFormData.email) {
      alert('Please fill in all required fields')
      return
    }

    try {
      console.log('🚀 Submitting tutor form data:', tutorFormData)

      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxR5thdjogwgSiQ_8K8QgWS9Sn44EAz6PDqNmI3aAWNLHg1O6yasNIRmxwpsVHVUmFdAg/exec'

      const params = new URLSearchParams({
        type: 'tutor',
        source: 'popup',
        tutorName: tutorFormData.tutorName || '',
        phoneNumber: tutorFormData.phoneNumber || '',
        email: tutorFormData.email || '',
        qualification: tutorFormData.qualification || '',
        experience: tutorFormData.experience || '',
        subjects: tutorFormData.subjects || '',
        location: tutorFormData.location || '',
        preferredMode: tutorFormData.preferredMode || '',
        timestamp: new Date().toISOString()
      })

      const fullUrl = `${GOOGLE_SCRIPT_URL}?${params.toString()}`
      console.log('📤 Sending GET request to:', fullUrl)

      const img = new Image()
      img.onload = () => console.log('✅ Form submitted successfully')
      img.onerror = () => console.log('✅ Form submitted (expected error)')
      img.src = fullUrl

      setIsSubmitted(true)

      // Send WhatsApp message after successful submission (Tutor)
      setTimeout(() => {
        sendWhatsAppMessage(tutorFormData, 'tutor')
      }, 1000)

      setTimeout(() => {
        handleClose()
      }, 3000)

    } catch (error) {
      console.error('Error submitting tutor form:', error)
      setIsSubmitted(true)
      setTimeout(() => {
        handleClose()
      }, 3000)
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 animate-in zoom-in-95 fade-in duration-300 slide-in-from-bottom-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200 z-10"
        >
          <X size={20} />
        </button>

        {!isSubmitted ? (
          <>
            {/* Header */}
            <div className="text-center pt-8 pb-6 px-6">
              {/* <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <GraduationCap size={16} />
                <span>Join Our Community</span>
              </div> */}

              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                {formType === 'student' ? 'Book a Free Demo Class 🎓' : 'Join as a Tutor 👨‍🏫'}
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
                {formType === 'student'
                  ? 'Enter your details and our expert tutor will contact you shortly to schedule your personalized demo session.'
                  : 'Join our team of expert tutors and help students achieve their academic goals while earning great income.'
                }
              </p>

              {/* Form Type Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
                <button
                  onClick={() => setFormType('student')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${formType === 'student'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                    }`}
                >
                  I'm a Student / Parents
                </button>
                <button
                  onClick={() => setFormType('tutor')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${formType === 'tutor'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                    }`}
                >
                  I'm a Tutor
                </button>
              </div>
            </div>

            {/* Student Form */}
            {formType === 'student' && (
              <form onSubmit={handleStudentSubmit} className="px-6 pb-8 space-y-4">
                {/* Parent Name */}
                <div>
                  <label htmlFor="parentName" className="block text-sm font-medium text-gray-700 mb-2">
                    Parents Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      id="parentName"
                      name="parentName"
                      value={studentFormData.parentName}
                      onChange={handleStudentInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Enter parent's full name"
                    />
                  </div>
                </div>

                {/* Student Name */}
                <div>
                  <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-2">
                    Student Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      id="studentName"
                      name="studentName"
                      value={studentFormData.studentName}
                      onChange={handleStudentInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Enter student's full name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={studentFormData.email}
                      onChange={handleStudentInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={studentFormData.phoneNumber}
                      onChange={handleStudentInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                {/* Class/Grade */}
                <div>
                  <label htmlFor="classGrade" className="block text-sm font-medium text-gray-700 mb-2">
                    Class / Grade
                  </label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <select
                      id="classGrade"
                      name="classGrade"
                      value={studentFormData.classGrade}
                      onChange={handleStudentInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none bg-white"
                    >
                      <option value="">Select Class/Grade</option>
                      <option value="1-5">Classes 1-5</option>
                      <option value="6-8">Classes 6-8</option>
                      <option value="9-10">Classes 9-10</option>
                      <option value="11-12">Classes 11-12</option>
                      <option value="graduation">Graduation</option>
                      <option value="competitive">Competitive Exams</option>
                    </select>
                  </div>
                </div>

                {/* School Name */}
                <div>
                  <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700 mb-2">
                    Name of School & Board / College / University *
                  </label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      id="schoolName"
                      name="schoolName"
                      value={studentFormData.schoolName}
                      onChange={handleStudentInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Name of School & Board / College / University"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject(s) for Which Tuition Is Required
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <select
                      id="subject"
                      name="subject"
                      value={studentFormData.subject}
                      onChange={handleStudentInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none bg-white"
                    >
                      <option value="">Select Subject</option>
                      <option value="mathematics">Mathematics</option>
                      <option value="science">Science</option>
                      <option value="physics">Physics</option>
                      <option value="chemistry">Chemistry</option>
                      <option value="biology">Biology</option>
                      <option value="english">English</option>
                      <option value="hindi">Hindi</option>
                      <option value="social-science">Social Science</option>
                      <option value="accounts">Accounts</option>
                      <option value="economics">Economics</option>
                      <option value="computer-science">Computer Science</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Mode */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mode of Tuition (Online / Offline) *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <label className="flex items-center space-x-3 border-2 border-gray-200 rounded-lg p-1 cursor-pointer hover:border-primary-500 transition-colors">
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
                    <label className="flex items-center space-x-3 border-2 border-gray-200 rounded-lg p-1 cursor-pointer hover:border-primary-500 transition-colors">
                      <input
                        type="radio"
                        name="mode"
                        value="online"
                        checked={studentFormData.mode === 'online'}
                        onChange={handleStudentInputChange}
                        required
                        className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-gray-700">1:1Live online tuition</span>
                    </label>
                    <label className="flex items-center space-x-3 border-2 border-gray-200 rounded-lg p-1 cursor-pointer hover:border-primary-500 transition-colors">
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
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Information (Optional)
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-3 top-3 text-gray-400" size={18} />
                    <textarea
                      id="message"
                      name="message"
                      value={studentFormData.message}
                      onChange={handleStudentInputChange}
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                      placeholder="Tell us about your learning goals, preferred schedule, or any specific..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-orange-600 hover:from-primary-700 hover:to-orange-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 group mt-6"
                >
                  <span>Schedule Free Session</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </button>

                {/* Trust Indicators */}
                <div className="flex items-center justify-center gap-6 pt-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span>100% Free</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span>No Commitment</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span>Expert Tutors</span>
                  </div>
                </div>
              </form>
            )}

            {/* Tutor Form */}
            {formType === 'tutor' && (
              <form onSubmit={handleTutorSubmit} className="px-6 pb-8 space-y-4">
                {/* Tutor Name */}
                <div>
                  <label htmlFor="tutorName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      id="tutorName"
                      name="tutorName"
                      value={tutorFormData.tutorName}
                      onChange={handleTutorInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="tutorPhone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="tel"
                      id="tutorPhone"
                      name="phoneNumber"
                      value={tutorFormData.phoneNumber}
                      onChange={handleTutorInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={tutorFormData.email}
                      onChange={handleTutorInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                {/* Qualification */}
                <div>
                  <label htmlFor="qualification" className="block text-sm font-medium text-gray-700 mb-2">
                    Highest Qualification
                  </label>
                  <div className="relative">
                    <Award className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <select
                      id="qualification"
                      name="qualification"
                      value={tutorFormData.qualification}
                      onChange={handleTutorInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none bg-white"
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
                </div>

                {/* Experience */}
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                    Teaching Experience
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <select
                      id="experience"
                      name="experience"
                      value={tutorFormData.experience}
                      onChange={handleTutorInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none bg-white"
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
                  <label htmlFor="subjects" className="block text-sm font-medium text-gray-700 mb-2">
                    Which class(es) and subject(s) can you teach?
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-3 text-gray-400" size={18} />
                    <textarea
                      id="subjects"
                      name="subjects"
                      value={tutorFormData.subjects}
                      onChange={handleTutorInputChange}
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                      placeholder="e.g., Mathematics, Physics, Chemistry (Classes 9-12)"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Location (for Home Tuition)
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={tutorFormData.location}
                      onChange={handleTutorInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="e.g., South Delhi, Gurgaon"
                    />
                  </div>
                </div>

                {/* Preferred Mode */}
                <div>
                  <label htmlFor="preferredMode" className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Teaching Mode
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <select
                      id="preferredMode"
                      name="preferredMode"
                      value={tutorFormData.preferredMode}
                      onChange={handleTutorInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none bg-white"
                    >
                      <option value="">Select Mode</option>
                      <option value="online">Online Only</option>
                      <option value="home">Home Tuition Only</option>
                      <option value="both">Both Online & Home</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 group mt-6"
                >
                  <span>Join Our Team</span>
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </button>

                {/* Trust Indicators */}
                <div className="flex items-center justify-center gap-6 pt-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span>Flexible Hours</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span>Good Income</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span>Support Provided</span>
                  </div>
                </div>
              </form>
            )}
          </>
        ) : (
          /* Success Message */
          <div className="text-center py-12 px-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <CheckCircle className="text-green-600" size={32} />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Thank You! 🎉
            </h3>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {formType === 'student'
                ? 'Your request has been submitted successfully. Our expert tutor will contact you within 24 hours to schedule your free demo class.'
                : 'Your application has been submitted successfully. Our team will review your profile and contact you within 48 hours.'
              }
            </p>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 text-sm font-medium">
                📞 Expect a call from: +91 98765 43210
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}