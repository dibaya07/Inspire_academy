export interface Branch {
  id: string;
  name: string;
  shortName: string;
  address: string;
  city: string;
  landmark: string;
  phone: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
}


export interface Faculty {
  id: string;
  name: string;
  title: string;
  qualification: string;
  experience: string;
  subjects: string[];
  assignedBranch: string;
  homeTuitionAvailable: boolean;
  photo: string;
  quote: string;
  specialization: string;
}

export interface SiteData {
  institute: {
    name: string;
    shortName: string;
    tagline: string;
    subTagline: string;
    estYear: number;
    badge: string;
    logoUrl: string;
    accreditationText: string;
  };
  founder: {
    name: string;
    title: string;
    experience: string;
    photoUrl: string;
    badgeText: string;
    bioShort: string;
    teachingPhilosophy: string;
    journeyStory: string;
    mission: string;
    vision: string;
    coreGoals: string[];
    personalMessage: string;
  };
  contact: {
    primaryPhone: string;
    secondaryPhone: string;
    phoneCallable: string;
    whatsappNumber: string;
    whatsappGroupUrl: string;
    whatsappChannelUrl: string;
    whatsappDirectUrl: string;
    addressSummary: string;
  };
  branches: Branch[];
  statistics: {
    yearsExperience: { value: number; label: string; suffix: string };
    estYearCount: { value: number; label: string; suffix: string };
    studentsTaught: { value: number; label: string; suffix: string };
    successRate: { value: number; label: string; suffix: string };
  };

  faculty: Faculty[];
 
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    ogImage: string;
    twitterCard: string;
  };
}

export const siteData: SiteData = {
  institute: {
    name: "Inspire Academy",
    shortName: "Shiksha",
    tagline: "Empowering Young Minds through Academic Excellence & Personalized Care",
    subTagline: "Premier tuition institute providing conceptual clarity, personal care, and proven board & foundation results for Classes 6th to 12th.",
    estYear: 2019,
    badge: "Government Registered Educational Institute",
    logoUrl: "/images/shiksha_logo.jpg",
    accreditationText: "ISO 9001:2015 Certified Educational Quality Standards",
  },
  founder: {
    name: "Akash singh",
    title: "Founder, Director & Master Educator",
    experience: "14+ Years Dedicated Teaching Experience",
    photoUrl: "/images/aakash_singh_founder.jpg",
    badgeText: "Founded in 2012 by Aakash Singh",
    bioShort: "Aakash Singh founded Inspire Academy with a passionate vision: to make learning intuitive, remove exam anxiety, and build unbreakable conceptual foundations for every student.",
    teachingPhilosophy: "True learning is not about memorizing answers for tomorrow's test. It is about understanding the fundamental 'why' and 'how' behind every formula and concept.",
    journeyStory: "Starting in 2012 with a single batch of 5 curious students, Aakash Sir's commitment to individual care and concept-first pedagogy transformed Inspire Academy into one of the region's top tuition institutions with over 5,200 successful alumni.",
    mission: "To deliver accessible, high-caliber, concept-driven education and structured mentorship that empowers students to reach their highest academic potential.",
    vision: "To be recognized as the premier educational foundation that nurtures critical thinking, instills lifelong learning habits, and consistently produces top academic achievers.",
    coreGoals: [
      "Limit batch sizes to maximum 15-20 students for 100% personal focus",
      "Bridge the gap between school textbooks and competitive foundations",
      "Provide flexible Home Tuition options with verified expert mentors",
      "Maintain active, transparent parent communication and regular progress audits"
    ],
    personalMessage: "Welcome to Inspire Academy. Here, we don't just teach subjects; we build confidence, discipline, and a genuine love for learning. As a teacher, my promise to every parent is simple: your child's success and well-being are our highest priorities."
  },
  contact: {
    primaryPhone: "+91 98765 43210",
    secondaryPhone: "+91 98765 43211",
    phoneCallable: "tel:+919876543210",
    whatsappNumber: "919876543210",
    whatsappGroupUrl: "https://chat.whatsapp.com/L4vK8mXp0Y9876543210",
    whatsappChannelUrl: "https://whatsapp.com/channel/0029VaShikshaFoundation",
    whatsappDirectUrl: "https://wa.me/919876543210?text=Hello%20Aakash%20Sir%20%26%20Shiksha%20Foundation!%20I%20would%20like%20to%20enquire%20about%20admissions%20and%20courses.",
    addressSummary: "Main Campus (Sector 14) & Extension Campus (Model Town), Delhi NCR",
  },
  branches: [
    {
      id: "branch-1",
      name: "Main Campus (Sector 14)",
      shortName: "Sector 14 Branch",
      address: "Plot 42, Knowledge Hub, Opposite City Park, Sector 14",
      city: "Delhi NCR, 110085",
      landmark: "Near Sector 14 Metro Station (Gate 2)",
      phone: "+91 98765 43210",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.11482718301!2d77.2090212!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b02996720!2sDelhi!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      googleMapsUrl: "https://maps.google.com/?q=Sector+14+Delhi",
    },
    {
      id: "branch-2",
      name: "Extension Campus (Model Town)",
      shortName: "Model Town Branch",
      address: "Building 18, Commercial Belt, Model Town Phase 2",
      city: "Delhi NCR, 110009",
      landmark: "Opposite Central Bank of India",
      phone: "+91 98765 43211",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.11482718301!2d77.2090212!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b02996720!2sDelhi!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      googleMapsUrl: "https://maps.google.com/?q=Model+Town+Delhi",
    }
  ],
  statistics: {
    yearsExperience: { value: 14, label: "Years Teaching Experience", suffix: "+" },
    estYearCount: { value: 12, label: "Years of Excellence", suffix: "+" },
    studentsTaught: { value: 5200, label: "Students Guided", suffix: "+" },
    successRate: { value: 98.6, label: "Overall Success Rate", suffix: "%" },
  },
  
  faculty: [
    {
      id: "fac-aakash",
      name: "Aakash Singh",
      title: "Founder, Director & Physics Head",
      qualification: "M.Sc. Physics (Gold Medalist), B.Ed.",
      experience: "14+ Years",
      subjects: ["Physics (Class 11 & 12)", "Class 10 Science", "Competitive Foundation"],
      assignedBranch: "Sector 14 Main Campus & Model Town",
      homeTuitionAvailable: true,
      photo: "/sir.jpeg",
      quote: "When Physics concepts are visualized through real-life phenomena, equations stop being scary and start making complete sense.",
      specialization: "Electromagnetism, Mechanics, Board Exam Scoring Strategy"
    },
    {
      id: "fac-sunita",
      name: "Dr. Sunita Sharma",
      title: "Head of Chemistry",
      qualification: "Ph.D. in Organic Chemistry, M.Sc. (DU)",
      experience: "12+ Years",
      subjects: ["Chemistry (Class 11 & 12)", "Class 9 & 10 Science"],
      assignedBranch: "Sector 14 Main Campus",
      homeTuitionAvailable: true,
      photo: "/sir2.jpeg",
      quote: "Organic chemistry is like a story. Once you master the reaction mechanisms, you can predict any reaction with confidence.",
      specialization: "Organic Mechanisms, Physical Chemistry Numericals"
    },
    {
      id: "fac-rajesh",
      name: "Er. Rajesh Verma",
      title: "Mathematics Faculty Lead",
      qualification: "M.Tech (IIT Delhi Alumnus), B.Tech",
      experience: "10+ Years",
      subjects: ["Mathematics (Class 9th to 12th)", "Olympiad Foundation"],
      assignedBranch: "Model Town Extension Campus",
      homeTuitionAvailable: true,
      photo: "/sir3.jpeg",
      quote: "Maths is not about memorizing steps. It's about developing a step-by-step problem-solving mindset.",
      specialization: "Calculus, Trigonometry & Geometry Tricks"
    },
    // {
    //   id: "fac-ananya",
    //   name: "Mrs. Ananya Mukherji",
    //   title: "Biology & Junior Science Lead",
    //   qualification: "M.Sc. Zoology, B.Ed.",
    //   experience: "8+ Years",
    //   subjects: ["Biology (Class 11 & 12)", "Science (Class 6th to 8th)"],
    //   assignedBranch: "Sector 14 Main Campus",
    //   homeTuitionAvailable: false,
    //   photo: "/images/aakash_singh_founder.jpg",
    //   quote: "Diagrams and neat structured answers are the key to unlocking 100/100 in Biology exams.",
    //   specialization: "Human Physiology, Genetics, Diagrammatic Mastery"
    // },
    // {
    //   id: "fac-vikram",
    //   name: "Mr. Vikram Malhotra",
    //   title: "Commerce & Accountancy Expert",
    //   qualification: "M.Com, Chartered Accountant (Inter), B.Ed.",
    //   experience: "11+ Years",
    //   subjects: ["Accountancy", "Economics", "Business Studies"],
    //   assignedBranch: "Sector 14 Main Campus",
    //   homeTuitionAvailable: true,
    //   photo: "/images/aakash_singh_founder.jpg",
    //   quote: "Accountancy requires logical balance sheet understanding. Once your fundamentals match, balance sheets match automatically.",
    //   specialization: "Partnership Accounts, Corporate Accounting, Microeconomics"
    // }
  ],
  
  seo: {
    title: "Inspire Academy | Best Tuition Institute & Home Tuition by Aakash Singh",
    description: "Inspire Academy is a premier educational tuition institute founded by Aakash Singh. Offering top-quality coaching for Class 6th to 12th, board exam preparation, and verified 1-on-1 home tuition in Delhi NCR.",
    keywords: [
      "Inspire Academy",
      "Akash singh Inspire Academy",
      "best tuition institute nearby",
      "coaching for class 10 boards",
      "class 12 physics tuition Aakash Singh",
      "home tuition near me",
      "CBSE board coaching",
      "best maths and science tuition",
      "Sector 14 coaching institute",
      "Model Town tuition classes"
    ],
    siteUrl: "https://shikshafoundation.edu.in",
    ogImage: "/images/shiksha_logo.jpg",
    twitterCard: "summary_large_image"
  }
};
