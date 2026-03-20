'use client'

import { ArrowRight, BookOpen, Briefcase, Calculator, ChevronDown, ChevronUp, Code, GraduationCap, Heart, Languages, Trophy } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function SubjectsSection() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId)
  }

  const courseCategories = [
    {
      id: 'school',
      title: '🏫 School-Level Tuition',
      subtitle: 'CBSE | ICSE  | State Boards | IB (PYP, MYP, DP) | Cambridge (CAIE/CIE) | UK Board (IGCSE, AS & A Levels) | AP ',
      icon: GraduationCap,
      color: 'blue',
      sections: [
        {
          title: 'Classes 1–5',
          subjects: ['English', 'Hindi', 'Maths', 'EVS']
        },
        {
          title: 'Classes 6–8',
          subjects: ['Maths', 'Science', 'English', 'SST', 'Hindi', 'Sanskrit']
        },
       {
  title: '📚 Subjects Offered (Grades 9–10)',
  sections: [
    {
      title: 'Core Academic Subjects',
      subjects: [
        'English',
        'Hindi / Regional Language',
        'Mathematics (Standard & Basic)',
        'Science (Physics, Chemistry, Biology)',
        'Social Science (History, Geography, Political Science, Economics)',
        'Computer Science / Information Technology'
      ]
    },
    {
      title: 'Additional & Skill-Based Subjects',
      subjects: [
        'Artificial Intelligence (AI)',
        'Coding & Programming Basics',
        'Environmental Education'
      ]
    }
  ]
}
,
        {
          title: 'Classes 11–12',
          sections: [
            {
              title: '🔬 Science Stream',
              subjects: [
                'English',
                'Physics',
                'Chemistry',
                'Mathematics',
                'Biology',
                'Computer Science / Informatics Practices',
                'Physical Education'
              ]
            },
            {
              title: '📊 Commerce Stream',
              subjects: [
                'English',
                'Accountancy',
                'Business Studies',
                'Economics',
                'Mathematics',
                'Applied Mathematics',
                'Entrepreneurship',
                'Informatics Practices'
              ]
            },
            {
              title: '🧠 Humanities / Arts Stream',
              subjects: [
                'English',
                'History',
                'Geography',
                'Political Science',
                'Economics',
                'Psychology',
                'Sociology',
                'Philosophy',
                'Home Science'
              ]
            },
            {
              title: '💻 Skill-Based / Optional Subjects',
              subjects: [
                'Computer Science',
                'Artificial Intelligence (AI)',
                'Data Science',
                'Legal Studies',
                'Fashion Studies',
                'Fine Arts',
                'Music',
                'Physical Education',
                'Entrepreneurship'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'competitive',
      title: '🎯 Competitive Exams (After Class 10, 12 & Graduation)',
      subtitle: 'Engineering, Medical, Law, MBA, Government & More',
      icon: Trophy,
      color: 'green',
      sections: [
        {
          title: 'After Class 10 & 12',
          subjects: [
            'NTSE',
            'KVPY',
            'Olympiads (Science, Maths, English, Cyber, Astronomy)',
            'CUET (UG)',
            'JEE Main & Advanced',
            'NEET UG',
            'NDA',
            'CLAT',
            'AILET',
            'NIFT, NID, UCEED',
            'SAT, ACT'
          ]
        },
        {
          title: 'MBA & Postgraduate Entrances',
          subjects: [
            'CAT',
            'XAT, MAT, CMAT, SNAP, NMAT',
            'IIFT',
            'TISSNET',
            'GATE',
            'GRE, GMAT',
            'CUET PG',
            'ICAR AIEEA PG'
          ]
        },
        {
          title: 'Government Job Exams',
          subjects: [
            'UPSC CSE (IAS, IPS, IFS, IRS)',
            'UPSC IES, CMS, CAPF, IFoS',
            'SSC CGL, CHSL, MTS, JE, CPO',
            'IBPS PO, Clerk, RRB, SO',
            'SBI PO, Clerk',
            'RRB NTPC, Group D, JE, ALP',
            'State PSCs (BPSC, MPPSC, UPPSC, TNPSC)',
            'FCI, LIC, ESIC, EPFO'
          ]
        },
        {
          title: 'Defence & Armed Forces',
          subjects: [
            'CDS',
            'AFCAT',
            'Indian Coast Guard (Navik, Yantrik)',
            'SSB Interview'
          ]
        },
        {
          title: 'Medical PG & Allied Health',
          subjects: [
            'NEET PG',
            'AIIMS PG',
            'JIPMER PG',
            'INI CET',
            'PGIMER',
            'FMGE',
            'DNB CET'
          ]
        },
        {
          title: 'Teaching & Education',
          subjects: [
            'CTET',
            'TET (State)',
            'UGC NET',
            'CSIR NET',
            'BEd Entrance Exams'
          ]
        },
        {
          title: 'Professional & Other Exams',
          subjects: [
            'ICAI CA',
            'CMA',
            'CS',
            'NIELIT / DOEACC',
            'IGNOU / NIOS',
            'Hotel Management Entrances',
            'Tourism',
            'Agriculture',
            'Veterinary Entrances'
          ]
        }
      ]
    },
    {
      id: 'graduation',
      title: '🎓 Graduation Subjects',
      subtitle: 'Bachelor\'s Level in India',
      icon: BookOpen,
      color: 'orange',
      sections: [
        {
          title: 'Arts & Humanities (BA)',
          subjects: [
            'English Literature',
            'Hindi, Sanskrit, Urdu & Regional Languages',
            'History',
            'Political Science',
            'Sociology',
            'Psychology',
            'Philosophy',
            'Geography',
            'Economics',
            'Public Administration',
            'Anthropology',
            'Journalism & Mass Communication',
            'Fine Arts',
            'Music, Dance & Theatre'
          ]
        },
        {
          title: 'Commerce & Management (BCom / BBA)',
          subjects: [
            'Accountancy',
            'Business Studies',
            'Economics',
            'Finance',
            'Marketing',
            'Human Resource Management',
            'Taxation',
            'Banking & Insurance',
            'E-Commerce',
            'Entrepreneurship',
            'International Business',
            'Business Law'
          ]
        },
        {
          title: 'Science (BSc)',
          subjects: [
            'Physics',
            'Chemistry',
            'Biology',
            'Mathematics',
            'Botany',
            'Zoology',
            'Statistics',
            'Environmental Science',
            'Microbiology',
            'Biotechnology',
            'Computer Science',
            'Electronics',
            'Geology',
            'Home Science'
          ]
        },
        {
          title: 'Technology & Engineering (BTech / BE)',
          subjects: [
            'Computer Science & Engineering',
            'Information Technology',
            'Mechanical Engineering',
            'Civil Engineering',
            'Electrical Engineering',
            'Electronics & Communication',
            'Chemical Engineering',
            'Aerospace Engineering',
            'Biomedical Engineering',
            'Artificial Intelligence & Data Science'
          ]
        },
        {
          title: 'Medical & Allied Sciences',
          subjects: [
            'MBBS',
            'BDS',
            'BAMS',
            'BHMS',
            'BPT (Physiotherapy)',
            'BSc Nursing',
            'BPharma',
            'BMLT (Medical Lab Technology)',
            'Radiology',
            'Nutrition & Dietetics'
          ]
        },
        {
          title: 'Design, Media & Creative Arts',
          subjects: [
            'Bachelor of Design (BDes)',
            'Bachelor of Fine Arts (BFA)',
            'Fashion Design',
            'Interior Design',
            'Animation & Multimedia',
            'Graphic Design',
            'Film & Television Studies'
          ]
        },
        {
          title: 'Computer & IT Courses',
          subjects: [
            'BCA',
            'BSc IT',
            'Cybersecurity',
            'Data Science',
            'Cloud Computing'
          ]
        },
        {
          title: 'Law & Legal Studies',
          subjects: [
            'BA LLB / BBA LLB (Integrated Law)',
            'LLB (Bachelor of Laws)'
          ]
        },
        {
          title: 'Other Specialized Courses',
          subjects: [
            'Agriculture',
            'Forestry',
            'Veterinary Science',
            'Hotel Management',
            'Tourism Studies',
            'Education (BEd)',
            'Physical Education (BPEd)',
            'Library Science'
          ]
        }
      ]
    },
    {
      id: 'cat-sat',
      title: '📚 CAT & SAT Preparation',
      subtitle: 'Section-wise Coaching for MBA & International Admissions',
      icon: Calculator,
      color: 'red',
      sections: [
        {
          title: '🧠 CAT (Common Admission Test – India)',
          subjects: [
            'Verbal Ability & Reading Comprehension (VARC)',
            'Reading Comprehension Passages',
            'Grammar & Sentence Correction',
            'Para Jumbles',
            'Summary Writing',
            'Data Interpretation & Logical Reasoning (DILR)',
            'Bar Graphs, Pie Charts, Tables',
            'Seating Arrangements',
            'Logical Puzzles',
            'Blood Relations, Directions',
            'Quantitative Aptitude (QA)',
            'Arithmetic (Percentages, Profit & Loss, Time-Speed-Distance)',
            'Algebra',
            'Geometry & Mensuration',
            'Number System',
            'Modern Math (Probability, Set Theory)'
          ]
        },
        {
          title: '🌍 SAT (Scholastic Assessment Test – USA)',
          subjects: [
            'Reading Comprehension (Literature, History, Science)',
            'Vocabulary in Context',
            'Evidence-Based Questions',
            'Writing & Language',
            'Grammar & Usage',
            'Sentence Structure',
            'Punctuation',
            'Style & Tone',
            'Mathematics',
            'Algebra',
            'Problem-Solving & Data Analysis',
            'Geometry',
            'Basic Trigonometry',
            'Calculator & Non-Calculator Sections'
          ]
        }
      ]
    },
    {
      id: 'postgrad',
      title: '🎯 Competitive Exams After Graduation',
      subtitle: 'MBA, Government Jobs & More',
      icon: Briefcase,
      color: 'teal',
      sections: [
        {
          title: 'MBA & Management',
          subjects: [
            'CAT (Common Admission Test)',
            'XAT, MAT, CMAT, SNAP, NMAT',
            'IIFT, TISSNET',
            'SNAP', 'NMAT'
          ]
        },
        {
          title: 'Engineering & International',
          subjects: [
            'GATE (Graduate Aptitude Test)',
            'GRE, GMAT',
            'CUET PG, ICAR AIEEA PG'
          ]
        },
        {
          title: 'Government Services',
          subjects: [
            'UPSC CSE (IAS, IPS, IFS, IRS)',
            'UPSC IES, CMS, CAPF, IFoS',
            'SSC CGL, CHSL, MTS, JE, CPO',
            'IBPS PO, Clerk, RRB, SO',
            'SBI PO, Clerk',
            'RRB NTPC, Group D, JE, ALP',
            'State PSCs (BPSC, MPPSC, UPPSC, etc.)',
            'FCI, LIC, ESIC, EPFO'
          ]
        },
        {
          title: 'Defence & Armed Forces',
          subjects: [
            'CDS (Combined Defence Services)',
            'AFCAT (Air Force)',
            'Indian Coast Guard',
            'SSB Interview'
          ]
        },
        {
          title: 'Medical & Teaching',
          subjects: [
            'NEET PG, AIIMS PG, JIPMER PG',
            'INI CET, PGIMER, FMGE, DNB CET',
            'CTET, TET (Teacher Eligibility)',
            'UGC NET, CSIR NET'
          ]
        },
        {
          title: 'Professional Certifications',
          subjects: [
            'ICAI CA, CMA, CS',
            'NIELIT, DOEACC',
            'Hotel Management, Tourism',
            'Agriculture, Veterinary Entrances'
          ]
        }
      ]
    },
   {
  id: 'languages',
  title: '🌐 Language Courses',
  subtitle: 'Spoken & Academic',
  icon: Languages,
  color: 'purple',
  sections: [
    {
      title: ' 🇮🇳 Indian Languages',
      subjects: [
        'Hindi',
        'English',
        'Bengali',
        'Marathi',
        'Tamil',
        'Telugu',
        'Kannada',
        'Malayalam',
        'Gujarati',
        'Punjabi',
        'Urdu',
        'Assamese',
        'Odia',
        'Sanskrit',
        'Konkani',
        'Nepali',
        'Kashmiri',
        'Sindhi',
        'Manipuri (Meitei)',
        'Bodo',
        'Dogri',
        'Maithili',
        'Santali'
      ]
    },
    {
      title: '🌍 International / Foreign Languages',
      subjects: [
        'English (Spoken & Academic)',
        'French',
        'German',
        'Spanish',
        'Italian',
        'Portuguese',
        'Russian',
        'Chinese (Mandarin)',
        'Japanese',
        'Korean',
        'Arabic',
        'Hebrew',
        'Turkish',
        'Persian (Farsi)',
        'Thai',
        'Vietnamese',
        'Indonesian',
        'Dutch',
        'Swedish',
        'Norwegian',
        'Danish',
        'Greek',
        'Latin'
      ]
    }
  ]
}
,
  {
  id: 'specialized',
  title: '🧘 Specialized Learning Support',
  subtitle: 'Personalized Attention',
  icon: Heart,
  color: 'pink',
  sections: [
    {
      title: '🧠 Core Foundations',
      subjects: [
        'Introduction to Special Education',
        'Human Growth & Development',
        'Psychology of Learners with Special Needs',
        'Inclusive Education & Policies (RPwD Act, NEP, IEP, IFSP)'
      ]
    },
    {
      title: '♿ Disability-Specific Studies',
      subjects: [
        'Intellectual Disability',
        'Learning Disabilities (Dyslexia, Dysgraphia, Dyscalculia)',
        'Autism Spectrum Disorder (ASD)',
        'Attention Deficit Hyperactivity Disorder (ADHD)',
        'Hearing Impairment',
        'Visual Impairment',
        'Speech & Language Disorders',
        'Multiple Disabilities',
        'Cerebral Palsy'
      ]
    },
    {
      title: '📋 Assessment & Identification',
      subjects: [
        'Educational & Psychological Assessment',
        'Screening, Diagnosis & Functional Assessment',
        'Behavioural Assessment',
        'Curriculum-Based Assessment'
      ]
    },
    {
      title: '📘 Teaching–Learning Strategies',
      subjects: [
        'Pedagogy for Special Children',
        'Individualized Education Programme (IEP)',
        'Curriculum Adaptation & Modification',
        'Remedial Teaching Techniques',
        'Life Skills & Vocational Training'
      ]
    },
    {
      title: '🩺 Therapeutic & Support Areas',
      subjects: [
        'Behaviour Management & Modification',
        'Guidance & Counselling',
        'Speech, Occupational & Physiotherapy (Basics)',
        'Assistive & Augmentative Communication (AAC)'
      ]
    },
    {
      title: '💻 Technology & Aids',
      subjects: [
        'Assistive Technology',
        'ICT in Special Education',
        'Teaching–Learning Materials & Aids'
      ]
    },
    {
      title: '👨‍👩‍👧 Family, Community & Management',
      subjects: [
        'Parent Counselling & Family Support',
        'Community-Based Rehabilitation (CBR)',
        'School & Classroom Management',
        'Collaboration with Therapists & Professionals'
      ]
    },
    {
      title: '🎓 Practical & Internship',
      subjects: [
        'Case Studies',
        'Teaching Practice',
        'Internship / Field Work'
      ]
    }
  ]
}
,
   {
  id: 'coding',
  title: '👨‍💻 Coding & Tech Courses',
  subtitle: 'From Basics to Advanced',
  icon: Code,
  color: 'indigo',
  sections: [
    {
      title: '🧩 Programming Languages',
      subjects: [
        'Scratch (for Kids)',
        'Basic Coding for Kids (Scratch, Blockly)',
        'Python',
        'Java',
        'C',
        'C++',
        'JavaScript',
        'Kotlin',
        'Swift',
        'Go'
      ]
    },
    {
      title: '🌐 Web Development',
      subjects: [
        'HTML, CSS',
        'JavaScript (ES6+)',
        'React.js',
        'Angular',
        'Vue.js',
        'Node.js',
        'Express.js',
        'Full Stack Development'
      ]
    },
    {
      title: '📱 App Development',
      subjects: [
        'Android App Development',
        'iOS App Development',
        'Flutter',
        'React Native'
      ]
    },
    {
      title: '📊 Data & AI',
      subjects: [
        'Data Science',
        'Data Analytics',
        'Machine Learning',
        'Artificial Intelligence',
        'Deep Learning',
        'Natural Language Processing (NLP)'
      ]
    },
    {
      title: '☁️ Cloud & DevOps',
      subjects: [
        'Cloud Computing (AWS / Azure / GCP)',
        'DevOps Fundamentals',
        'Docker & Kubernetes',
        'CI/CD Pipelines'
      ]
    },
    {
      title: '🔐 Cybersecurity & Networking',
      subjects: [
        'Cyber Security',
        'Ethical Hacking',
        'Network Security',
        'Cloud Security'
      ]
    },
    {
      title: '🗄️ Databases',
      subjects: [
        'SQL',
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'Firebase'
      ]
    },
    {
      title: '🚀 Emerging Technologies',
      subjects: [
        'Internet of Things (IoT)',
        'Blockchain Technology',
        'Web3 Development',
        'AR / VR Development',
        'AI & Robotics (Introductory)'
      ]
    },
    {
      title: '🖥️ Computer Fundamentals',
      subjects: [
        'Computer Basics',
        'Operating Systems',
        'Data Structures & Algorithms (DSA)',
        'Computer Networks'
      ]
    },
    {
      title: '🛠️ Tools & Productivity',
      subjects: [
        'Git & GitHub',
        'Linux',
        'UI/UX Design (Figma, Adobe XD)',
        'Software Testing & Automation'
      ]
    }
  ]
}

  ]

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      green: 'bg-green-50 border-green-200 text-green-700',
      indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700',
      purple: 'bg-purple-50 border-purple-200 text-purple-700',
      pink: 'bg-pink-50 border-pink-200 text-pink-700',
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      teal: 'bg-teal-50 border-teal-200 text-teal-700',
      red: 'bg-red-50 border-red-200 text-red-700'
    }
    return colors[color] || colors.blue
  }

  const getIconBgClasses = (color: string) => {
    const colors: { [key: string]: string } = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      purple: 'bg-purple-100 text-purple-600',
      pink: 'bg-pink-100 text-pink-600',
      orange: 'bg-orange-100 text-orange-600',
      teal: 'bg-teal-100 text-teal-600',
      red: 'bg-red-100 text-red-600'
    }
    return colors[color] || colors.blue
  }

  return (
    <section className="py-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-2">
          <h2 className="text-2xl md:text-2xl font-bold text-gray-900 mb-4">
            Courses & Subjects We Offer
          </h2>
        </div>

        <div className="space-y-3">
          {courseCategories.map((category) => {
            const IconComponent = category.icon
            const isExpanded = expandedSection === category.id

            return (
              <div
                key={category.id}
                className={`border-2 rounded-lg overflow-hidden transition-all duration-300 ${getColorClasses(category.color)}`}
              >
                <button
                  onClick={() => toggleSection(category.id)}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${getIconBgClasses(category.color)}`}>
                      <IconComponent size={20} />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg font-bold text-gray-800">
                        {category.title}
                      </h3>
                      <p className="text-xs text-gray-600">{category.subtitle}</p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="text-gray-600" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-600" size={20} />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 bg-white">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {category.sections.map((section, idx) => (
                        <div key={idx} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <h4 className="font-bold text-gray-800 mb-2 text-sm">
                            {section.title}
                          </h4>

                          {/* Handle nested sections (like Classes 11-12 with streams) */}
                          {section.sections ? (
                            <div className="space-y-3">
                              {section.sections.map((nestedSection, nestedIdx) => (
                                <div key={nestedIdx} className="bg-white rounded-md p-2 border border-gray-300">
                                  <h5 className="font-semibold text-gray-700 mb-1 text-xs">
                                    {nestedSection.title}
                                  </h5>
                                  <ul className="space-y-1">
                                    {nestedSection.subjects?.map((subject, subIdx) => (
                                      <li key={subIdx} className="flex items-start gap-1 text-gray-600">
                                        <span className="text-primary-600 mt-1 text-xs">•</span>
                                        <span className="text-xs leading-tight">{subject}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          ) : (
                            /* Handle regular sections with direct subjects */
                            <ul className="space-y-1">
                              {section.subjects?.map((subject, subIdx) => (
                                <li key={subIdx} className="flex items-start gap-1 font-bold text-gray-700">
                                  <span className="text-primary-600 mt-1 text-xs">•</span>
                                  <span className="text-xs leading-tight">{subject}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-6 px-4">
          <div className="max-w-2xl mx-auto text-center bg-gradient-to-r from-primary-50 to-brown-50 rounded-lg p-4 border border-primary-200 shadow-md">
            <h5 className="text-base font-semibold text-gray-900 mb-2">
              📞 Don't See Your Subject?
            </h5>
            <p className="text-sm text-gray-700 mb-3 leading-relaxed">
              We cover many more subjects and courses. Contact us and we'll create a plan tailored to you.
            </p>
            <Link
              href="/contact"
              className="btn-primary inline-flex items-center gap-2 text-sm px-4 py-2"
            >
              <span>Contact Us</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}