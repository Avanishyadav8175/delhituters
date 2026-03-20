export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  publishedAt: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: 'effective-study-techniques-for-better-grades',
    title: '10 Effective Study Techniques for Better Grades: Science-Backed Methods',
    excerpt: 'Discover proven study techniques backed by research that can help students improve their grades and retain information more effectively.',
    category: 'Study Tips',
    publishedAt: '2023-12-22',
    readTime: '16 min read',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `Studying harder doesn't always mean studying smarter. Research has identified specific techniques that significantly improve learning outcomes.
    
    ## 1. Active Recall
    Instead of passive reading, actively test yourself. Close your book and write down everything you remember.
    
    ## 2. Spaced Repetition
    Review material at increasing intervals (1 day, 3 days, 1 week, 1 month) to combat the forgetting curve.
    
    ## 3. The Pomodoro Technique
    Study in focused 25-minute intervals followed by a 5-minute break to maintain concentration.
    
    ## 4. The Feynman Technique
    Explain a concept in simple terms as if you were teaching it to a child. If you can't, you don't understand it well enough.`,
    metaTitle: '10 Effective Study Techniques for Better Grades | Science-Backed Methods',
    metaDescription: 'Discover 10 proven study techniques backed by research to improve grades and learning.',
    keywords: 'effective study techniques, better grades, study methods, learning strategies',
  },
  {
    slug: 'how-to-find-best-tutor-in-delhi',
    title: 'How to Find the Best Home Tutor in Delhi: Complete Guide 2024',
    excerpt: 'Discover proven strategies to find qualified, experienced home tutors in Delhi. Learn about screening processes, interview questions, and red flags.',
    category: 'Tutoring Tips',
    publishedAt: '2023-12-20',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `Finding the right tutor can make or break a student's academic progress. In a city as large as Delhi, the options can be overwhelming.
    
    ## Define Your Requirements
    Before searching, clarify the subjects, board (CBSE/ICSE), and specific goals you want to achieve.
    
    ## Check Qualifications
    Ensure the tutor has relevant academic background and teaching experience in the specific subjects.`,
    metaTitle: 'How to Find the Best Home Tutor in Delhi | Complete Guide 2024',
    metaDescription: 'Complete guide to finding the most qualified home tutors in Delhi for your child.',
    keywords: 'home tutor delhi, find tutors, delhi tutors, private coaching',
  },
  {
    slug: 'online-vs-offline-tutoring-which-is-better',
    title: 'Online vs Offline Tutoring: Which is Better for Your Child?',
    excerpt: 'Compare the pros and cons of online and offline tutoring to make the best choice for your child\'s learning needs and preferences.',
    category: 'Education Trends',
    publishedAt: '2023-12-15',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `The education landscape has changed dramatically. Both online and offline tutoring have unique benefits.
    
    ## Benefits of Online Tutoring
    - Convenience and flexibility
    - Access to global experts
    - Recorded sessions for review
    
    ## Benefits of Offline Tutoring
    - Personalized attention
    - Hands-on learning
    - Fewer distractions`,
    metaTitle: 'Online vs Offline Tutoring | Comparison Guide',
    metaDescription: 'Helpful comparison between online and offline tutoring methods to find the best fit.',
    keywords: 'online vs offline tutoring, home tuition vs online classes, education methods',
  },
  {
    slug: 'benefits-of-personalized-learning',
    title: 'The Unmatched Benefits of Personalized Learning for Students',
    excerpt: 'Learn how one-on-one attention can transform a student\'s academic performance and confidence levels.',
    category: 'Tutoring Tips',
    publishedAt: '2023-12-10',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `Every student learns at a different pace. Personalized learning addresses individual strengths and weaknesses.`,
    metaTitle: 'Benefits of Personalized Learning | DelhiTutors.com',
    metaDescription: 'Explore how personalized one-on-one tutoring helps students excel.',
    keywords: 'personalized learning, one-on-one tutoring, student success',
  },
  {
    slug: 'class-10-board-exam-preparation-tips',
    title: 'Class 10 Board Exam Preparation Tips: Score 95% and Above',
    excerpt: 'Detailed strategy for CBSE Class 10 board exams. From time management to subject-wise preparation tips.',
    category: 'Exam Prep',
    publishedAt: '2023-12-05',
    readTime: '15 min read',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `Class 10 boards are the first major milestone. Proper planning is the key to success.`,
    metaTitle: 'Class 10 Board Exam Preparation Tips | Score High',
    metaDescription: 'Expert tips and strategies to score above 95% in Class 10 board exams.',
    keywords: 'class 10 board exams, cbse prep tips, board exam strategy',
  },
  {
    slug: 'iit-jee-preparation-tips-2024',
    title: 'IIT JEE Preparation Tips 2024: Strategy for Success',
    excerpt: 'Master IIT JEE preparation with expert tips, study schedules, and proven strategies from successful candidates.',
    category: 'Competitive Exams',
    publishedAt: '2023-12-01',
    readTime: '20 min read',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `IIT JEE requires consistent effort and a clear strategy for Physics, Chemistry, and Mathematics.`,
    metaTitle: 'IIT JEE Preparation Tips 2024 | Success Strategy',
    metaDescription: 'Comprehensive guide to cracking IIT JEE with expert preparation tips.',
    keywords: 'iit jee prep, jee mains strategy, jee advanced tips',
  },
  {
    slug: 'neet-biology-preparation-guide',
    title: 'NEET Biology Preparation Guide: Target 360/360',
    excerpt: 'A comprehensive guide to mastering Biology for NEET. Important chapters, diagrams, and memorization tips.',
    category: 'Competitive Exams',
    publishedAt: '2023-11-25',
    readTime: '14 min read',
    image: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `Biology is the scoring subject in NEET. NCERT is your bible for this section.`,
    metaTitle: 'NEET Biology Preparation Guide | Score 360',
    metaDescription: 'Tips and tricks to score full marks in NEET Biology section.',
    keywords: 'neet biology, neet preparation, medical entrance exam',
  },
  {
    slug: 'importance-of-regular-practice-in-mathematics',
    title: 'Why Regular Practice is Crucial for Success in Mathematics',
    excerpt: 'Understand why math is not a spectator sport and how daily practice builds problem-solving skills.',
    category: 'Study Tips',
    publishedAt: '2023-11-20',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4822edb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `Mathematics is about logic and patterns. The more you solve, the more intuitive it becomes.`,
    metaTitle: 'Importance of Math Practice | Academic Success',
    metaDescription: 'Learn why daily math practice is essential for mastering the subject.',
    keywords: 'math practice, mathematics success, problem solving',
  },
  {
    slug: 'choosing-right-stream-after-class-10',
    title: 'Choosing the Right Stream After Class 10: A Decision Guide',
    excerpt: 'Science, Commerce, or Humanities? A guide to help students pick the best stream based on their interests and career goals.',
    category: 'Career Guidance',
    publishedAt: '2023-11-15',
    readTime: '11 min read',
    image: 'https://images.unsplash.com/photo-1517245386807-9b33a2882ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `This is a pivotal moment in any student\'s life. Don\'t choose based on peer pressure.`,
    metaTitle: 'Choosing Stream After Class 10 | Career Guide',
    metaDescription: 'How to choose between Science, Commerce, and Humanities after 10th standard.',
    keywords: 'stream selection, career guidance, after class 10',
  },
  {
    slug: 'parent-guide-supporting-child-education',
    title: 'Parent\'s Guide: How to Effectively Support Your Child\'s Education',
    excerpt: 'Tips for parents to create a positive learning environment at home and support their child\'s academic journey.',
    category: 'Parenting',
    publishedAt: '2023-11-10',
    readTime: '13 min read',
    image: 'https://images.unsplash.com/photo-1491843351663-7c1161d719b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    content: `Parental involvement is one of the biggest predictors of student success.`,
    metaTitle: 'Parent Guide to Education | DelhiTutors.com',
    metaDescription: 'Practical tips for parents to help their children succeed academically.',
    keywords: 'parental involvement, supporting education, home learning environment',
  },
];

export function getBlogPosts() {
  return blogPosts;
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getLatestBlogPosts(count: number) {
  return [...blogPosts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, count);
}
