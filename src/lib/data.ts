import type { Department, Role, Application } from './types';
import { 
  CookingPot, 
  HardHat, 
  Ship, 
  Stethoscope, 
  Cpu, 
  Warehouse, 
  Truck, 
  BookOpen,
  Wrench,
  User,
  ConciergeBell,
  Utensils,
  GlassWater,
  Building,
  Plug,
  Waves,
  ShipWheel,
  Anchor,
  HeartPulse,
  Syringe,
  Ambulance,
  Laptop,
  Network,
  Video,
  Boxes,
  Trash2,
  Package,
  Sprout,
  Train,
  PersonStanding,
  GraduationCap,
  Clipboard,
  School
} from 'lucide-react';

export const departments: Department[] = [
  { id: 'hospitality', name: 'Hospitality & Tourism', icon: CookingPot, description: 'Join the vibrant world of hospitality and create memorable experiences for guests worldwide.' },
  { id: 'construction', name: 'Construction', icon: HardHat, description: 'Build the future with a career in construction, from skyscrapers to infrastructure.' },
  { id: 'maritime', name: 'Maritime', icon: Ship, description: 'Embark on a journey with a career at sea, connecting continents and economies.' },
  { id: 'healthcare', name: 'Healthcare', icon: Stethoscope, description: 'Make a difference in people\'s lives through various roles in the healthcare sector.' },
  { id: 'it', name: 'Information Technology', icon: Cpu, description: 'Drive innovation and digital transformation in the fast-paced world of IT.' },
  { id: 'general-labor', name: 'General Labor & Logistics', icon: Warehouse, description: 'Be the backbone of global supply chains with roles in labor and logistics.' },
  { id: 'transportation', name: 'Transportation', icon: Truck, description: 'Keep the world moving in a dynamic career in road, rail, or air transport.' },
  { id: 'education', name: 'Education', icon: BookOpen, description: 'Shape the minds of tomorrow by joining the diverse field of education.' },
];

export const roles: Role[] = [
  // Hospitality & Tourism
  { 
    id: 'hotel-receptionist', name: 'Hotel Receptionist', departmentId: 'hospitality',
    overview: "Front-desk operations, guest handling, reservations. Be the face of our establishment, ensuring a seamless and welcoming experience for every guest from arrival to departure.",
    responsibilities: [
      "Manage guest check-ins and check-outs efficiently.",
      "Handle online, phone, and in-person reservations.",
      "Provide exceptional customer support, answering inquiries and resolving issues.",
      "Coordinate with other hotel departments to fulfill guest requests."
    ],
    requirements: {
      education: "High School Diploma or equivalent; hospitality certification is a plus.",
      experience: "Previous experience in a customer service or front desk role preferred.",
      skills: ["Excellent communication and interpersonal skills", "Proficiency in hotel management software", "Strong organizational and multitasking abilities"]
    },
    specificDocuments: ["Hospitality certificate (if available)"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Provided", insurance: "Covered", travelSupport: "Provided" }
  },
  { 
    id: 'chef-cook', name: 'Chef / Cook', departmentId: 'hospitality',
    overview: "Prepare high-quality dishes in a fast-paced kitchen environment, contributing to a memorable dining experience through culinary excellence.",
    responsibilities: ["Prepare and cook menu items to standard.", "Ensure kitchen hygiene and food safety.", "Execute menu planning and dish creation.", "Manage kitchen inventory and supplies."],
    requirements: {
      education: "Culinary school diploma or equivalent.",
      experience: "1+ years of experience as a Chef or Cook.",
      skills: ["Knowledge of cooking techniques", "Ability to work under pressure", "Creativity and passion for food"]
    },
    specificDocuments: ["Culinary certificate", "Food safety certificate"],
    employmentDetails: { contractType: "Full-time", workingHours: "40-48 hours/week", overtime: "Available", accommodation: "Provided", insurance: "Covered", travelSupport: "Provided" }
  },
  // Construction
  { 
    id: 'construction-worker', name: 'Construction Worker', departmentId: 'construction',
    overview: "Perform physical tasks on construction sites, supporting skilled trades and contributing to the building of structures and infrastructure.",
    responsibilities: ["Assist with site preparation and cleanup.", "Perform manual labor tasks such as digging, lifting, and moving materials.", "Operate basic hand and power tools.", "Follow safety guidelines and protocols at all times."],
    requirements: {
      education: "High school diploma or equivalent.",
      experience: "No experience required, but previous construction work is an asset.",
      skills: ["Physically fit and able to perform strenuous tasks", "Good teamwork and communication skills", "Willingness to learn and follow instructions"]
    },
    specificDocuments: ["Safety training certificate (optional)"],
    employmentDetails: { contractType: "Project-based", workingHours: "48 hours/week", overtime: "Often available", accommodation: "Provided on-site", insurance: "Covered", travelSupport: "Arranged" }
  },
  { 
    id: 'electrician', name: 'Electrician', departmentId: 'construction',
    overview: "Install, maintain, and repair electrical systems in residential, commercial, and industrial buildings, ensuring safety and functionality.",
    responsibilities: ["Install wiring, fixtures, and electrical apparatus.", "Troubleshoot and repair electrical issues.", "Read blueprints and technical diagrams.", "Adhere to safety codes and regulations."],
    requirements: {
      education: "Trade school certification or apprenticeship.",
      experience: "Proven experience as an electrician.",
      skills: ["In-depth knowledge of electrical systems", "Ability to use electrical tools and equipment", "Strong problem-solving skills"]
    },
    specificDocuments: ["Electrical license", "Trade certificate"],
    employmentDetails: { contractType: "Full-time", workingHours: "40-48 hours/week", overtime: "Available", accommodation: "Provided", insurance: "Covered", travelSupport: "Provided" }
  },
  // Maritime
  { 
    id: 'deckhand', name: 'Deckhand', departmentId: 'maritime',
    overview: "Perform general duties on the deck of a ship, including maintenance, cleaning, and assisting with mooring and cargo operations.",
    responsibilities: ["Maintain the cleanliness and order of the ship's deck.", "Handle mooring lines during docking and undocking.", "Assist with loading and unloading of cargo.", "Participate in safety drills and emergency procedures."],
    requirements: {
      education: "Basic maritime training.",
      experience: "Entry-level position, but experience is a plus.",
      skills: ["Physically fit and comfortable working at sea", "Teamwork and communication skills", "Basic knowledge of ship operations"]
    },
    specificDocuments: ["Seafarer’s book", "Basic safety training certificate"],
    employmentDetails: { contractType: "Contract-based (per voyage)", workingHours: "Variable shifts", overtime: "As required", accommodation: "On-board", insurance: "Covered", travelSupport: "To/from port" }
  },
  // Healthcare
  { 
    id: 'nurse', name: 'Nurse', departmentId: 'healthcare',
    overview: "Provide direct patient care in hospitals, clinics, or other healthcare settings. Monitor patient health, administer medication, and offer compassionate support.",
    responsibilities: ["Assess and monitor patient conditions.", "Administer medications and treatments.", "Maintain accurate medical records.", "Collaborate with doctors and other healthcare professionals."],
    requirements: {
      education: "Diploma or Degree in Nursing.",
      experience: "Registered Nurse with clinical experience.",
      skills: ["Strong clinical skills", "Compassion and empathy", "Excellent communication", "Ability to work in a high-pressure environment"]
    },
    specificDocuments: ["Nursing license", "Academic certificates"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week (shift-based)", overtime: "Available", accommodation: "Allowance provided", insurance: "Comprehensive", travelSupport: "Relocation package" }
  },
  // IT
  { 
    id: 'software-developer', name: 'Software Developer', departmentId: 'it',
    overview: "Design, develop, and maintain software applications to meet business needs. Work in a collaborative team to create high-quality, scalable code.",
    responsibilities: ["Design and implement software solutions.", "Write clean, testable, and efficient code.", "Debug and resolve software defects.", "Participate in code reviews and team meetings."],
    requirements: {
      education: "Diploma or Degree in Computer Science or a related field.",
      experience: "1-3 years of software development experience.",
      skills: ["Proficiency in languages like Java, Python, or JavaScript", "Knowledge of databases and version control (Git)", "Strong problem-solving abilities"]
    },
    specificDocuments: ["Academic certificates", "Portfolio (optional but recommended)"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Relocation assistance", insurance: "Covered", travelSupport: "Provided" }
  },
];


export const applications: Application[] = [
    {
      id: 'app-1',
      roleId: 'software-developer',
      departmentId: 'it',
      roleName: 'Software Developer',
      departmentName: 'Information Technology',
      fullName: 'Jane Doe',
      dateOfBirth: '1995-08-15',
      gender: 'Female',
      nationality: 'American',
      phone: '+1-202-555-0184',
      email: 'jane.doe@example.com',
      address: '123 Tech Avenue, Silicon Valley, CA',
      educationLevel: "Bachelor's Degree in Computer Science",
      yearsOfExperience: 5,
      documents: [
        { name: 'Passport', url: '#' },
        { name: 'CV', url: '#' },
        { name: 'IT qualification', url: '#'},
      ],
      submittedAt: '2024-05-10T14:48:00.000Z',
      status: 'Approved',
      adminNotes: 'Excellent candidate with strong portfolio. Matches all requirements.'
    },
    {
      id: 'app-2',
      roleId: 'nurse',
      departmentId: 'healthcare',
      roleName: 'Nurse',
      departmentName: 'Healthcare',
      fullName: 'John Smith',
      dateOfBirth: '1992-03-22',
      gender: 'Male',
      nationality: 'British',
      phone: '+44-20-7946-0958',
      email: 'john.smith@example.com',
      address: '45 Health Way, London, UK',
      educationLevel: "Bachelor of Science in Nursing",
      yearsOfExperience: 8,
      documents: [
        { name: 'Passport', url: '#' },
        { name: 'National ID', url: '#' },
        { name: 'CV', url: '#' },
        { name: 'Nursing license', url: '#'}
      ],
      submittedAt: '2024-05-12T09:21:00.000Z',
      status: 'Pending',
      adminNotes: 'Awaiting verification of nursing license.'
    },
    {
      id: 'app-3',
      roleId: 'truck-driver',
      departmentId: 'transportation',
      roleName: 'Truck Driver',
      departmentName: 'Transportation',
      fullName: 'Carlos Gomez',
      dateOfBirth: '1985-11-05',
      gender: 'Male',
      nationality: 'Mexican',
      phone: '+52-55-1234-5678',
      email: 'carlos.gomez@example.com',
      address: '789 Logistics Rd, Mexico City, Mexico',
      educationLevel: "High School Diploma",
      yearsOfExperience: 12,
      documents: [
        { name: 'Passport', url: '#' },
        { name: 'Valid driving license (correct class)', url: '#' },
      ],
      submittedAt: '2024-05-09T18:05:00.000Z',
      status: 'Rejected',
      adminNotes: 'Driving license expired. Applicant informed.'
    }
];

// Helper functions to get data
export const getDepartments = () => departments;
export const getDepartmentById = (id: string) => departments.find(d => d.id === id);

export const getRoles = () => roles;
export const getRolesByDepartment = (departmentId: string) => roles.filter(r => r.departmentId === departmentId);
export const getRoleById = (id:string) => roles.find(r => r.id === id);

// In a real app, this would be a database query.
// For this academic project, we'll manage applications in local storage.
export const getApplications = (): Application[] => {
  if (typeof window === 'undefined') {
    return applications; // Return default for SSR
  }
  const storedApps = window.localStorage.getItem('applications');
  return storedApps ? JSON.parse(storedApps) : applications;
};

export const getApplicationById = (id: string): Application | undefined => {
  return getApplications().find(app => app.id === id);
}
