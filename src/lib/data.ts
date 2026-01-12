import type { Department, Role, Application } from './types';
import { 
  CookingPot, 
  HardHat, 
  Ship, 
  Stethoscope, 
  Cpu, 
  Warehouse, 
  Truck, 
  BookOpen 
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
  { id: 'hotel-receptionist', name: 'Hotel Receptionist', departmentId: 'hospitality',
    description: "As a Hotel Receptionist, you will be the first point of contact for our guests. You'll provide a warm welcome, handle check-ins and check-outs, and answer inquiries about hotel services.",
    responsibilities: ["Greet and welcome guests upon arrival.", "Manage online and phone reservations.", "Provide information about our hotel, available rooms, rates and amenities.", "Respond to clients’ complaints in a timely and professional manner."],
    requirements: ["Proven experience as a Hotel Front Desk Agent, Receptionist or similar role.", "Experience with hotel reservations software.", "Understanding of how travel planning websites operate, like Booking and TripAdvisor.", "Excellent communication and organizational skills."]
  },
  { id: 'chef-cook', name: 'Chef / Cook', departmentId: 'hospitality',
    description: "We are looking for a skilled Chef to prepare delicious meals according to menu. You will be responsible for creating new dishes, ensuring food quality and freshness, and monitoring ordering and stocking.",
    responsibilities: ["Set up the kitchen with cooking utensils and equipment, like knives, pans and kitchen scales.", "Study each recipe and gather all necessary ingredients.", "Cook food in a timely manner.", "Ensure appealing plate presentation."],
    requirements: ["Proven experience as a Chef or Cook.", "Hands-on experience with various kitchen equipment.", "Advanced knowledge of culinary, baking and pastry techniques.", "Ability to remain calm and undertake various tasks."]
  },
  // Construction
  { id: 'construction-worker', name: 'Construction Worker', departmentId: 'construction',
    description: "Join our construction team to work on various building projects. You will be responsible for operating and maintaining various machines, setting up and taking down scaffolds, and following instructions from supervisors.",
    responsibilities: ["Assisting with various plumbing and electrical duties.", "Moving, securing, installing, building, loading, or unloading materials.", "Effectively using heavy and light equipment, depending on the jobsite/assignment.", "Moving items from place to place, according to direction from the site supervisor."],
    requirements: ["Experience in a construction setting.", "Willingness to undertake training if necessary.", "Be mild-tempered and a team player.", "Be healthy and strong."]
  },
  { id: 'electrician', name: 'Electrician', departmentId: 'construction',
    description: "We are hiring an experienced Electrician to install and maintain electrical systems. You will be responsible for installing new electrical components, repairing electrical problems, and ensuring safety standards are met.",
    responsibilities: ["Execute plans of electrical wiring for well-functioning lighting, intercom and other electrical systems.", "Install electrical apparatus, fixtures and equipment for alarm and other systems.", "Install safety and distribution components (e.g. switches, resistors, circuit-breaker panels etc.).", "Connect wiring in electrical circuits and networks ensuring compatibility of components."],
    requirements: ["Proven experience as an electrician.", "Experience in industrial and/or commercial electrical systems.", "Demonstrable ability to use electrical and hand tools (e.g. wire strippers, voltmeter etc.) and electrical drawings and blueprints.", "Thorough knowledge of safety procedures and legal regulations and guidelines."]
  },
  // Maritime
  { id: 'deckhand', name: 'Deckhand', departmentId: 'maritime',
    description: "As a Deckhand, you will be responsible for the maintenance and operation of the deck area. Your duties will include handling lines, mooring, and assisting with loading and unloading of cargo.",
    responsibilities: ["Handling mooring lines.", "Assisting with the loading and unloading of cargo.", "Performing routine maintenance and cleaning of the deck.", "Participating in safety drills and emergency procedures."],
    requirements: ["Previous experience as a Deckhand or in a similar role is preferred.", "Basic safety and first aid training.", "Physical fitness and ability to work in various weather conditions.", "Good teamwork and communication skills."]
  },
  // Healthcare
  { id: 'nurse', name: 'Nurse', departmentId: 'healthcare',
    description: "We are seeking a compassionate and skilled Nurse to provide outstanding patient care. You'll be responsible for monitoring patient conditions, administering medications, and educating patients and their families.",
    responsibilities: ["Monitor patient’s condition and assess their needs to provide the best possible care.", "Observe and interpret patient’s symptoms and communicate them to physicians.", "Collaborate with physicians and nurses to devise individualized care plans for patients.", "Perform routine procedures (blood pressure measurements, administering injections etc.) and fill in patients’ charts."],
    requirements: ["Proven experience as a registered nurse.", "Excellent knowledge of nursing care methods and procedures.", "In-depth knowledge of health and safety guidelines and procedures.", "A team player with excellent communication and interpersonal skills."]
  },
  // IT
  { id: 'software-developer', name: 'Software Developer', departmentId: 'it',
    description: "We are looking for a passionate Software Developer to design, develop, and install software solutions. The successful candidate will be able to build high-quality, innovative, and fully performing software in compliance with coding standards and technical design.",
    responsibilities: ["Execute full lifecycle software development.", "Write well-designed, testable, efficient code.", "Produce specifications and determine operational feasibility.", "Integrate software components into a fully functional software system."],
    requirements: ["Proven work experience as a Software Engineer or Software Developer.", "Ability to develop software in C, C++, C#, Java or other selected languages.", "Excellent knowledge of relational databases, SQL and ORM technologies.", "Experience in developing web applications using at least one popular web framework."]
  },
  // General Labor
  { id: 'warehouse-assistant', name: 'Warehouse Assistant', departmentId: 'general-labor',
    description: "As a Warehouse Assistant, you will be responsible for ensuring the efficient management and control of the warehouse's inventory. Your duties will include receiving and storing materials, picking and packing orders, and performing inventory counts.",
    responsibilities: ["Receive and process warehouse stock products (pick, unload, label, store).", "Perform inventory controls and keep quality standards high for audits.", "Keep a clean and safe working environment and optimise space utilisation.", "Report any discrepancies."],
    requirements: ["Proven working experience as a warehouse worker.", "Proficiency in inventory software, databases and systems.", "Familiarity with modern warehousing practices and methods.", "Good organisational and time management skills."]
  },
  // Transportation
  { id: 'truck-driver', name: 'Truck Driver', departmentId: 'transportation',
    description: "We are looking for a reliable Truck Driver who will be responsible for the safe and timely delivery of goods and other articles of trade to our customers. You will be tasked with driving and maintaining the truck that will be assigned to you, as well as working closely with our team of dispatchers.",
    responsibilities: ["Drive long distances to deliver goods to customers.", "Load and unload cargo.", "Record cargo deliveries.", "Refuel and clean vehicle."],
    requirements: ["Proven work experience as a truck driver.", "Hands on experience with electronic equipment and software (GPS, AVL units, CB etc).", "Ability to drive long hours and travel regularly.", "Extensive knowledge of applicable truck driving rules and regulations."]
  },
  // Education
  { id: 'esl-teacher', name: 'ESL Teacher', departmentId: 'education',
    description: "We are seeking an enthusiastic ESL Teacher to join our team. You will be responsible for planning and delivering lessons to teach English to students of different ages and levels.",
    responsibilities: ["Plan, prepare and deliver lessons to a range of classes and age groups.", "Prepare and set tests, examination papers, and exercises.", "Mark and provide appropriate feedback on oral and written work.", "Organize and get involved in social and cultural activities such as sports competitions, school parties, dinners and excursions."],
    requirements: ["A bachelor's degree.", "A TEFL/TESOL/CELTA certificate.", "Excellent communication and interpersonal skills.", "Patient, enthusiastic and responsible."]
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
