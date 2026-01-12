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
    id: 'hotel-receptionist', name: 'Hotel Receptionist', departmentId: 'hospitality', hourlyRate: 23,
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
    id: 'chef-cook', name: 'Chef / Cook', departmentId: 'hospitality', hourlyRate: 28,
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
  {
    id: 'waiter-waitress', name: 'Waiter / Waitress', departmentId: 'hospitality', hourlyRate: 18,
    overview: "Serving food and beverages while ensuring excellent guest experience.",
    responsibilities: ["Take customer orders and serve food and beverages.", "Provide menu information and recommendations.", "Ensure guest satisfaction and handle complaints gracefully.", "Process payments and manage table turnover."],
    requirements: {
      education: "High school diploma or equivalent.",
      experience: "Experience in a similar role is preferred.",
      skills: ["Strong customer service skills", "Ability to work in a fast-paced environment", "Teamwork and communication"]
    },
    specificDocuments: ["Training certificate (optional)"],
    employmentDetails: { contractType: "Full-time / Part-time", workingHours: "Variable", overtime: "Available", accommodation: "Allowance may be provided", insurance: "Covered for full-time", travelSupport: "Not typically included" }
  },
  {
    id: 'bartender', name: 'Bartender', departmentId: 'hospitality', hourlyRate: 23,
    overview: "Beverage preparation, bar management, and customer interaction.",
    responsibilities: ["Mix and serve alcoholic and non-alcoholic drinks.", "Maintain bar inventory and cleanliness.", "Interact with customers, take orders, and serve snacks and drinks.", "Adhere to all food and beverage regulations."],
    requirements: {
      education: "High school diploma; bartending certification is a plus.",
      experience: "Proven bartending experience.",
      skills: ["Knowledge of drink mixing, garnishing, and serving techniques", "Positive attitude and excellent communication skills", "Ability to keep the bar organized, stocked, and clean"]
    },
    specificDocuments: ["Bartending certificate (if any)"],
    employmentDetails: { contractType: "Full-time / Part-time", workingHours: "Variable, including evenings and weekends", overtime: "Available", accommodation: "Not typically provided", insurance: "Varies by establishment", travelSupport: "Not included" }
  },
  // Construction
  { 
    id: 'construction-worker', name: 'Construction Worker', departmentId: 'construction', hourlyRate: 28,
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
    id: 'electrician', name: 'Electrician', departmentId: 'construction', hourlyRate: 33,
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
  {
    id: 'plumber', name: 'Plumber', departmentId: 'construction', hourlyRate: 33,
    overview: "Installation and repair of water, drainage, and piping systems.",
    responsibilities: ["Install, repair, and maintain pipes, valves, fittings, drainage systems, and fixtures.", "Read blueprints and drawings to understand or plan the layout of plumbing systems.", "Ensure compliance with building codes and safety standards."],
    requirements: {
      education: "Trade school certification or apprenticeship in plumbing.",
      experience: "Proven experience as a plumber.",
      skills: ["Strong understanding of plumbing systems", "Ability to handle plumbing tools and equipment", "Problem-solving and troubleshooting skills"]
    },
    specificDocuments: ["Plumbing trade certificate"],
    employmentDetails: { contractType: "Full-time", workingHours: "40-48 hours/week", overtime: "Available", accommodation: "Provided", insurance: "Covered", travelSupport: "Provided" }
  },
  {
    id: 'heavy-equipment-operator', name: 'Heavy Equipment Operator', departmentId: 'construction', hourlyRate: 37,
    overview: "Operation of cranes, excavators, and other construction machinery.",
    responsibilities: ["Operate heavy machinery in a safe and effective manner.", "Perform daily safety and maintenance checks.", "Coordinate with construction crew and follow site plans."],
    requirements: {
      education: "High school diploma; specialized training or certification.",
      experience: "Experience operating heavy equipment.",
      skills: ["Excellent hand-eye coordination", "Knowledge of safety procedures", "Ability to work long hours"]
    },
    specificDocuments: ["Equipment operation license", "Safety training certificate"],
    employmentDetails: { contractType: "Project-based", workingHours: "48 hours/week", overtime: "Often available", accommodation: "Provided on-site", insurance: "Covered", travelSupport: "Arranged" }
  },
  // Maritime
  { 
    id: 'deckhand', name: 'Deckhand', departmentId: 'maritime', hourlyRate: 26,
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
  {
    id: 'marine-engineer', name: 'Marine Engineer', departmentId: 'maritime', hourlyRate: 42,
    overview: "Maintenance and operation of ship engines and mechanical systems.",
    responsibilities: ["Operate, maintain, and repair all mechanical and electrical equipment on the ship.", "Monitor engine performance and fuel consumption.", "Ensure compliance with maritime safety and environmental regulations."],
    requirements: {
      education: "Degree or diploma in Marine Engineering.",
      experience: "Experience as a marine engineer.",
      skills: ["Strong technical and mechanical skills", "Problem-solving abilities", "Ability to work under pressure in a remote environment"]
    },
    specificDocuments: ["Marine engineering certificate", "Seafarer’s book"],
    employmentDetails: { contractType: "Contract-based (per voyage)", workingHours: "Variable shifts", overtime: "As required", accommodation: "On-board", insurance: "Covered", travelSupport: "To/from port" }
  },
  {
    id: 'ship-cook', name: 'Ship Cook', departmentId: 'maritime', hourlyRate: 28,
    overview: "Meal preparation and food management onboard vessels.",
    responsibilities: ["Plan and prepare meals for the crew.", "Manage galley inventory and supplies.", "Ensure high standards of hygiene and food safety in the galley."],
    requirements: {
      education: "Culinary training, preferably with a maritime focus.",
      experience: "Experience as a cook, maritime experience is a plus.",
      skills: ["Versatile cooking skills", "Ability to plan meals for extended voyages", "Knowledge of food safety at sea"]
    },
    specificDocuments: ["Maritime food handling certificate"],
    employmentDetails: { contractType: "Contract-based (per voyage)", workingHours: "Daily shifts", overtime: "As required", accommodation: "On-board", insurance: "Covered", travelSupport: "To/from port" }
  },
  // Healthcare
  { 
    id: 'nurse', name: 'Nurse', departmentId: 'healthcare', hourlyRate: 37,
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
  {
    id: 'caregiver', name: 'Caregiver', departmentId: 'healthcare', hourlyRate: 30,
    overview: "Personal care assistance and daily support for patients.",
    responsibilities: ["Assist clients with daily activities such as bathing, dressing, and eating.", "Provide companionship and emotional support.", "Administer prescribed medications and monitor health.", "Help with light housekeeping and meal preparation."],
    requirements: {
      education: "High school diploma; caregiving certification is a plus.",
      experience: "Experience in caregiving is preferred.",
      skills: ["Patience and compassion", "Strong interpersonal skills", "Physical stamina"]
    },
    specificDocuments: ["Caregiving certificate", "First aid certificate"],
    employmentDetails: { contractType: "Full-time / Part-time", workingHours: "Variable", overtime: "Available", accommodation: "Live-in or live-out options", insurance: "Varies", travelSupport: "Depends on arrangement" }
  },
  {
    id: 'paramedic', name: 'Paramedic', departmentId: 'healthcare', hourlyRate: 42,
    overview: "Emergency medical response and patient stabilization.",
    responsibilities: ["Respond to emergency calls and provide immediate medical care.", "Assess patient conditions and perform life-saving procedures.", "Transport patients to medical facilities.", "Maintain equipment and medical supplies."],
    requirements: {
      education: "Paramedic certification/license.",
      experience: "Experience in emergency medical services.",
      skills: ["Ability to stay calm under pressure", "Strong decision-making skills", "Excellent medical knowledge"]
    },
    specificDocuments: ["Paramedic license", "Emergency response certificate"],
    employmentDetails: { contractType: "Full-time", workingHours: "Shift-based", overtime: "Common", accommodation: "Allowance may be provided", insurance: "Comprehensive", travelSupport: "Varies" }
  },
  // IT
  { 
    id: 'software-developer', name: 'Software Developer', departmentId: 'it', hourlyRate: 42,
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
  {
    id: 'it-support-technician', name: 'IT Support Technician', departmentId: 'it', hourlyRate: 37,
    overview: "Technical support, troubleshooting, and system maintenance.",
    responsibilities: ["Provide technical assistance to computer users.", "Troubleshoot hardware and software issues.", "Install, configure, and maintain computer systems and networks."],
    requirements: {
      education: "Diploma or certificate in IT or a related field.",
      experience: "Experience in a help desk or IT support role.",
      skills: ["Strong knowledge of computer systems and networks", "Excellent problem-solving and communication skills", "Customer-oriented mindset"]
    },
    specificDocuments: ["IT certification (CompTIA, Cisco, etc.)"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Relocation assistance", insurance: "Covered", travelSupport: "Provided" }
  },
  {
    id: 'av-technician', name: 'Audio-Visual (AV) Technician', departmentId: 'it', hourlyRate: 33,
    overview: "Installation and management of audio and visual systems.",
    responsibilities: ["Set up, operate, and maintain AV equipment for events and meetings.", "Troubleshoot AV systems and provide technical support.", "Manage inventory of AV equipment."],
    requirements: {
      education: "Certification in AV technology or related field.",
      experience: "Experience with professional AV equipment.",
      skills: ["Technical expertise in audio, video, and lighting", "Problem-solving skills", "Attention to detail"]
    },
    specificDocuments: ["AV training certificate"],
    employmentDetails: { contractType: "Full-time or project-based", workingHours: "Variable", overtime: "Available", accommodation: "Varies", insurance: "Varies", travelSupport: "Varies" }
  },
  {
    id: 'network-technician', name: 'Network Technician', departmentId: 'it', hourlyRate: 37,
    overview: "Network setup, monitoring, and security management.",
    responsibilities: ["Install and configure computer networks and systems.", "Monitor network performance and troubleshoot issues.", "Implement and maintain network security measures."],
    requirements: {
      education: "Diploma or degree in a relevant field.",
      experience: "Experience in network administration.",
      skills: ["Understanding of network protocols and security", "Hands-on experience with networking hardware", "Analytical and problem-solving skills"]
    },
    specificDocuments: ["Networking certification (CCNA or equivalent)"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Relocation assistance", insurance: "Covered", travelSupport: "Provided" }
  },
  // General Labor & Logistics
  {
    id: 'warehouse-assistant', name: 'Warehouse Assistant', departmentId: 'general-labor', hourlyRate: 16,
    overview: "Inventory handling, packing, and stock organization.",
    responsibilities: ["Receive, process, and store inventory.", "Pick and pack orders for dispatch.", "Keep warehouse clean and organized."],
    requirements: {
      education: "High school diploma.",
      experience: "No experience required.",
      skills: ["Physically fit", "Good organizational skills", "Ability to follow instructions"]
    },
    specificDocuments: [],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Not usually provided", insurance: "Varies", travelSupport: "Not included" }
  },
  {
    id: 'cleaner-housekeeping', name: 'Cleaner / Housekeeping Staff', departmentId: 'general-labor', hourlyRate: 14,
    overview: "Cleaning, sanitation, and facility maintenance.",
    responsibilities: ["Perform a variety of cleaning activities.", "Ensure all rooms are cared for and inspected according to standards.", "Notify superiors of any damages or deficits."],
    requirements: {
      education: "No formal education required.",
      experience: "Previous cleaning experience is a plus.",
      skills: ["Knowledge of cleaning chemicals and supplies", "Integrity and attention to detail", "Ability to work independently"]
    },
    specificDocuments: [],
    employmentDetails: { contractType: "Full-time / Part-time", workingHours: "Variable", overtime: "Available", accommodation: "Not usually provided", insurance: "Varies", travelSupport: "Not included" }
  },
  {
    id: 'factory-worker', name: 'Factory Worker', departmentId: 'general-labor', hourlyRate: 18,
    overview: "Assembly line operations and production support.",
    responsibilities: ["Operate and maintain machinery in a factory.", "Work on an assembly line and perform quality checks.", "Adhere to health and safety regulations."],
    requirements: {
      education: "High school diploma.",
      experience: "Experience in a factory setting is a plus.",
      skills: ["Stamina and physical strength", "Attention to detail", "Ability to work in a team"]
    },
    specificDocuments: ["Safety induction certificate (optional)"],
    employmentDetails: { contractType: "Full-time", workingHours: "40-48 hours/week", overtime: "Often available", accommodation: "Varies", insurance: "Covered", travelSupport: "Varies" }
  },
  {
    id: 'gardener-landscaper', name: 'Gardener / Landscaper', departmentId: 'general-labor', hourlyRate: 16,
    overview: "Outdoor maintenance, landscaping, and groundskeeping.",
    responsibilities: ["Maintain gardens and lawns, including planting, trimming, and fertilizing.", "Operate and maintain landscaping equipment.", "Design and install new garden features."],
    requirements: {
      education: "No formal education required; horticulture knowledge is a plus.",
      experience: "Experience in gardening or landscaping.",
      skills: ["Knowledge of plants and gardening techniques", "Physical fitness and stamina", "Creativity"]
    },
    specificDocuments: [],
    employmentDetails: { contractType: "Seasonal or Full-time", workingHours: "Variable", overtime: "Available", accommodation: "Not usually provided", insurance: "Varies", travelSupport: "Not included" }
  },
  {
    id: 'packaging-assistant', name: 'Packaging Assistant', departmentId: 'general-labor', hourlyRate: 16,
    overview: "Product packaging, labeling, and quality checks.",
    responsibilities: ["Package products according to specifications.", "Label packages correctly for shipping.", "Perform quality control on finished products."],
    requirements: {
      education: "High school diploma.",
      experience: "No experience required.",
      skills: ["Attention to detail", "Manual dexterity", "Ability to follow instructions"]
    },
    specificDocuments: [],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Not usually provided", insurance: "Varies", travelSupport: "Not included" }
  },
  // Transportation
  {
    id: 'truck-driver', name: 'Truck Driver', departmentId: 'transportation', hourlyRate: 37,
    overview: "Long-distance and regional transportation of goods.",
    responsibilities: ["Transport goods over long distances.", "Plan routes and meet delivery schedules.", "Perform regular vehicle inspections and maintenance."],
    requirements: {
      education: "High school diploma; valid truck driving license.",
      experience: "Proven experience as a truck driver.",
      skills: ["Excellent driving skills", "Knowledge of traffic laws and regulations", "Ability to work long hours"]
    },
    specificDocuments: ["Valid driving license", "Driving experience letter"],
    employmentDetails: { contractType: "Full-time", workingHours: "Variable (regulated)", overtime: "As per regulations", accommodation: "In-truck sleeper", insurance: "Covered", travelSupport: "Not applicable" }
  },
  {
    id: 'forklift-operator', name: 'Forklift Operator', departmentId: 'transportation', hourlyRate: 28,
    overview: "Material handling and warehouse equipment operation.",
    responsibilities: ["Operate forklifts to move materials within a warehouse.", "Load and unload trucks.", "Keep records of inventory and movements."],
    requirements: {
      education: "High school diploma; forklift certification.",
      experience: "Experience as a forklift operator.",
      skills: ["Attention to detail", "Good hand-eye coordination", "Knowledge of safety procedures"]
    },
    specificDocuments: ["Forklift operation license"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Not usually provided", insurance: "Covered", travelSupport: "Not included" }
  },
  {
    id: 'logistics-coordinator', name: 'Logistics Coordinator', departmentId: 'transportation', hourlyRate: 33,
    overview: "Planning, tracking, and coordination of shipments and deliveries.",
    responsibilities: ["Coordinate and monitor supply chain operations.", "Ensure timely delivery of goods.", "Communicate with suppliers, retailers, and customers."],
    requirements: {
      education: "Diploma or degree in business administration, supply chain management, or a related field.",
      experience: "Experience in logistics or a similar role.",
      skills: ["Strong organizational and planning skills", "Excellent communication and interpersonal skills", "Problem-solving abilities"]
    },
    specificDocuments: ["Logistics or supply-chain certificate"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Available", accommodation: "Not usually provided", insurance: "Covered", travelSupport: "Not included" }
  },
  // Education
  {
    id: 'esl-teacher', name: 'ESL Teacher', departmentId: 'education', hourlyRate: 35,
    overview: "Teaching English to non-native speakers.",
    responsibilities: ["Plan and deliver English language lessons.", "Assess student progress and provide feedback.", "Create a supportive and engaging learning environment."],
    requirements: {
      education: "Bachelor's degree; ESL teaching certification (e.g., TESOL, TEFL, CELTA).",
      experience: "Experience teaching English as a second language.",
      skills: ["Excellent command of English", "Strong teaching and communication skills", "Patience and cultural sensitivity"]
    },
    specificDocuments: ["Teaching certificate", "Language proficiency proof"],
    employmentDetails: { contractType: "Full-time", workingHours: "20-25 teaching hours/week", overtime: "Not typical", accommodation: "Often provided or subsidized", insurance: "Covered", travelSupport: "Airfare reimbursement common" }
  },
  {
    id: 'teaching-assistant', name: 'Teaching Assistant', departmentId: 'education', hourlyRate: 26,
    overview: "Classroom support and student assistance.",
    responsibilities: ["Assist lead teachers in planning and delivering lessons.", "Work with students individually or in small groups.", "Help with classroom management and administrative tasks."],
    requirements: {
      education: "Associate's or Bachelor's degree in education or a related field.",
      experience: "Experience working with children or in an educational setting.",
      skills: ["Patience and a love for working with students", "Good communication and interpersonal skills", "Ability to follow instructions"]
    },
    specificDocuments: ["Education certificate"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "Rare", accommodation: "Not usually provided", insurance: "Varies", travelSupport: "Not included" }
  },
  {
    id: 'school-administrator', name: 'School Administrator', departmentId: 'education', hourlyRate: 33,
    overview: "School operations, administration, and academic coordination.",
    responsibilities: ["Manage school operations, including budgets, schedules, and facilities.", "Coordinate with teachers, parents, and students.", "Ensure compliance with educational standards and regulations."],
    requirements: {
      education: "Bachelor's or Master's degree in education administration or a related field.",
      experience: "Experience in an administrative or leadership role in education.",
      skills: ["Strong leadership and organizational skills", "Excellent communication and interpersonal skills", "Knowledge of educational policies and procedures"]
    },
    specificDocuments: ["Administration or education management certificate"],
    employmentDetails: { contractType: "Full-time", workingHours: "40 hours/week", overtime: "As needed", accommodation: "Varies by institution", insurance: "Covered", travelSupport: "Varies" }
  }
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
