import {
  Bot,
  CircuitBoard,
  Gauge,
  Microchip,
  PlugZap,
  Router,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Md. Arafat Rahman",
  shortName: "Arafat Rahman",
  initials: "AR",
  title: "Diploma Engineer in Electronics Technology",
  discipline: "Industrial Automation | Embedded Systems | IoT Developer",
  heroIntro:
    "I am a detail-oriented Diploma Engineer in Electronics Technology with hands-on experience in industrial automation, electrical systems, embedded technologies, and IoT-based projects. I enjoy solving technical problems, troubleshooting hardware systems, and developing practical engineering solutions.",
  availability: "Technical Support Intern @ Asquare Solution",
  phone: "+880 1568291730",
  phoneHref: "tel:+8801568291730",
  email: "arafatrahman0119@email.com",
  location: "Bogura, Bangladesh",
  cvHref: "/cv/arafat-rahman-cv.pdf",
  about:
    "Md. Arafat Rahman is a Diploma Engineer in Electronics Technology with practical experience in industrial automation, electrical installation, hardware troubleshooting, and embedded IoT systems. His technical interests include VFD configuration, PLC fundamentals, servo drive troubleshooting, microcontroller-based projects, and smart automation solutions.",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const aboutHighlights = [
  {
    title: "Industrial Automation",
    description:
      "Hands-on work with VFD parameter setup, servo drives, and PLC-based industrial systems.",
    icon: Gauge,
  },
  {
    title: "Embedded Systems & IoT",
    description:
      "Building practical solutions with ESP32, ESP8266, Arduino, sensors, relays, and cloud IoT platforms.",
    icon: Microchip,
  },
  {
    title: "Electrical Troubleshooting",
    description:
      "Diagnosing short circuits, earthing faults, and load issues across single-phase and three-phase systems.",
    icon: Zap,
  },
] satisfies { title: string; description: string; icon: LucideIcon }[];

export const experiences = [
  {
    role: "Technical Support Intern",
    company: "Asquare Solution",
    type: "Full-time",
    period: "September 2026 – Present",
    location: "On-site & Remote",
    responsibilities: [
      "Diagnose faults and configure industrial Variable Frequency Drives (VFDs).",
      "Work with ABB ACS510 and JAROL VFD systems.",
      "Assist in troubleshooting servo drives and Delta PLC systems.",
      "Support PC interfacing software for industrial automation clients.",
      "Provide on-site and remote technical support.",
      "Help minimize machine downtime through troubleshooting and technical assistance.",
    ],
  },
  {
    role: "Assistant Electrical Technician",
    company: "Residential & Commercial Electrical Projects",
    type: "Part-Time / Project-Based",
    period: "2018 – 2022",
    location: "4+ Years",
    responsibilities: [
      "Performed residential and commercial electrical wiring.",
      "Set up distribution boards (DB).",
      "Installed circuit breakers.",
      "Performed electrical load balancing.",
      "Diagnosed short circuits and earthing faults.",
      "Worked with single-phase and three-phase power distribution systems.",
    ],
  },
] as const;

export const skillCategories = [
  {
    title: "Industrial Automation",
    icon: Gauge,
    skills: [
      "VFD Parameter Setup",
      "VFD Troubleshooting",
      "ABB ACS510",
      "JAROL",
      "Emotron",
      "TECO",
      "Toshiba",
      "Servo Drives",
      "Delta PLC Basics",
    ],
  },
  {
    title: "Embedded Systems & IoT",
    icon: Microchip,
    skills: [
      "ESP32",
      "ESP8266",
      "Arduino Uno",
      "Blynk IoT",
      "Sinric Pro",
      "Sensor Interfacing",
      "Relay Interfacing",
      "L298N Motor Driver",
    ],
  },
  {
    title: "Programming & Software",
    icon: CircuitBoard,
    skills: [
      "C",
      "C++",
      "Arduino IDE",
      "Code::Blocks",
      "Proteus Circuit Simulation",
      "Microsoft Word",
      "Microsoft Excel",
    ],
  },
  {
    title: "Electrical & Hardware",
    icon: PlugZap,
    skills: [
      "Residential Electrical Wiring",
      "Commercial Electrical Wiring",
      "Circuit Troubleshooting",
      "Soldering",
      "Multimeter Testing",
      "Clamp Meter Testing",
    ],
  },
] satisfies { title: string; icon: LucideIcon; skills: string[] }[];

export const projects = [
  {
    id: "smart-home-automation",
    title: "Smart Home Automation System",
    image: "/images/projects/smart-home.webp",
    imageAlt:
      "Technical illustration of a smart home automation system with ESP32 and relay modules",
    technologies: ["ESP32", "Blynk IoT", "Sinric Pro", "Relay Modules"],
    description:
      "Designed a multi-Wi-Fi home appliance control system using ESP32 DevKit V1, relay modules, and transistor switching circuits, with mobile application and voice assistant integration.",
    details: [
      "Built around the ESP32 DevKit V1 for reliable multi-Wi-Fi connectivity across the home network.",
      "Relay modules paired with transistor switching circuits control household appliances safely.",
      "Controlled from a mobile application via Blynk IoT and integrated with voice assistants through Sinric Pro.",
    ],
  },
  {
    id: "fire-fighting-robot",
    title: "Autonomous Fire-Fighting Robot",
    image: "/images/projects/fire-robot.webp",
    imageAlt:
      "Technical illustration of an autonomous fire-fighting robot with flame sensors and water nozzle",
    technologies: [
      "Arduino Uno R3",
      "Flame Sensors",
      "L298N",
      "Servo Motor",
      "Relay Module",
    ],
    description:
      "Developed a team robotics project featuring triple analog flame sensors, an L298N motor driver, a servo-actuated water nozzle, and a relay-controlled pump for automated fire detection and extinguishing.",
    details: [
      "Triple analog flame sensors detect fire direction and intensity for autonomous navigation.",
      "An L298N motor driver drives the chassis motors while a servo aims the water nozzle precisely.",
      "A relay-controlled pump delivers water automatically once a flame is confirmed.",
      "Developed as a collaborative team robotics project on the Arduino Uno R3 platform.",
    ],
  },
  {
    id: "wifi-rc-car",
    title: "Wi-Fi Controlled RC Car",
    image: "/images/projects/rc-car.webp",
    imageAlt:
      "Technical illustration of a Wi-Fi controlled RC car with ESP8266 and servo steering",
    technologies: ["ESP8266", "Blynk", "L298N", "Servo Motor"],
    description:
      "Engineered a wireless remote-controlled vehicle integrating ESP8266, L298N motor driver, servo steering mechanism, LED headlights, and a buzzer.",
    details: [
      "The ESP8266 connects to Wi-Fi so the car can be driven remotely from a smartphone via Blynk.",
      "An L298N motor driver handles drive motors while a servo mechanism provides smooth steering.",
      "LED headlights and an onboard buzzer add functional lighting and audio feedback.",
    ],
  },
] as const;

export const education = [
  {
    degree: "Diploma in Engineering",
    icon: "graduation",
    fields: [
      { label: "Technology", value: "Electronics Technology" },
      { label: "Institution", value: "Sirajganj Government Polytechnic Institute" },
      { label: "Board", value: "BTEB / Dhaka" },
      { label: "Session", value: "2022–2023" },
      { label: "Result", value: "CGPA 3.20 / 4.00 (Up to 7th Semester)" },
    ],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    icon: "school",
    fields: [
      { label: "Group", value: "Science" },
      { label: "Institution", value: "Daridaha ML High School" },
      { label: "Board", value: "Rajshahi" },
      { label: "Session", value: "2021–2022" },
      { label: "Result", value: "GPA 4.94 / 5.00" },
    ],
  },
] as const;

export const professionalHighlights = [
  {
    title: "Industrial VFD Configuration",
    description: "Parameter setup and fault diagnosis on industrial drives.",
    icon: Gauge,
  },
  {
    title: "Electrical Installation",
    description: "Residential and commercial wiring, DB and breaker setup.",
    icon: PlugZap,
  },
  {
    title: "PLC Fundamentals",
    description: "Practical exposure to Delta PLC systems and control logic.",
    icon: CircuitBoard,
  },
  {
    title: "Embedded IoT Development",
    description: "ESP32/ESP8266 solutions with sensors, relays and cloud apps.",
    icon: Router,
  },
  {
    title: "Hardware Troubleshooting",
    description: "Fault finding across drives, motors and control circuits.",
    icon: Wrench,
  },
  {
    title: "Robotics Projects",
    description: "Sensor-driven autonomous and remote-controlled robots.",
    icon: Bot,
  },
] satisfies { title: string; description: string; icon: LucideIcon }[];

export const footerDescription =
  "Diploma Engineer in Electronics Technology focused on industrial automation, electrical systems, and embedded IoT solutions.";
