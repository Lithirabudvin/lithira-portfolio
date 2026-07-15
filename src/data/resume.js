export const profile = {
  name: "Lithira Budvin",
  photo: "/images/profile.jpg",
  role: "Firmware & Embedded Systems Engineer",
  tagline:
    "Passionate about building intelligent embedded systems that combine firmware, electronics, cloud computing, and AI to solve real-world engineering problems.",
  location: "Colombo, Sri Lanka",
  email: "lithirabudvin@gmail.com",
  phone: "+94 77 842 1750",
  github: "https://github.com/Lithirabudvin",
  githubLabel: "github.com/lithirabudvin",
  linkedin: "https://www.linkedin.com/in/lithira-budvin-1a78782ab",
  linkedinLabel: "linkedin.com/in/lithirabudvin",
    resume: "/resume/Lithira-Budvin-CV.pdf",
};




export const summary = {
  designator: "U1",
  label: "CORE",
  text: "I'm an Electronic and Telecommunication Engineering undergraduate at the University of Moratuwa with a passion for firmware engineering and intelligent embedded systems. My work focuses on designing reliable embedded software for ESP32 and STM32 platforms, integrating sensors and communication protocols, and building connected IoT solutions from firmware to cloud applications. Through industrial training and award-winning engineering projects, I've gained hands-on experience in OTA firmware, real-time embedded systems, machine learning, and mobile application development. I enjoy transforming engineering ideas into practical products that make a real-world impact.",
  interests: [
    "Firmware Development",
    "Embedded Systems",
    "Internet of Things",
    "Embedded C/C++",
    "Real-Time Systems",
    "Electronic Product Development",
    "Wireless Communication",
    "Software Development",
  ],
};

export const education = [
  {
    school: "University of Moratuwa",
    location: "Moratuwa, Sri Lanka",
    detail: "B.Sc. Engineering (Hons.) in Electronic and Telecommunication Engineering — GPA 3.53 / 4.0",
    period: "Jan 2023 – Present",
  },
  {
    school: "Bandaranayake Central College",
    location: "Veyangoda, Sri Lanka",
    detail: "GCE Advanced Level, Physical Science Stream — Z-score 2.1868",
    period: "Mar 2019 – Jan 2022",
  },
];

export const experience = [
  {
    company: "Magicbits (Pvt) Ltd",
    location: "Colombo, Sri Lanka",
    role: "Industrial Trainee — IoT and Embedded Systems",
    period: "Dec 2025 – May 2026",
    points: [
      "Engineered a custom Over-The-Air (OTA) firmware update system in C for ESP32-C5, including MQTT-based version checks and partition management.",
      "Built and deployed a multi-sensor air quality monitoring system integrating UART/I²C sensors, installed at the University of Moratuwa.",
      "Designed mobile-responsive dashboards using custom JavaScript widgets for ThingsBoard SCADA platforms.",
      "Maintained and published Flutter-based mobile applications to the Google Play Store, resolving build and deployment issues.",
    ],
  },
];

export const skills = [
  { label: "Fields", value: "Firmware Development, Embedded Systems, IoT, Machine Learning, Edge AI, Cloud Computing, Mobile Apps, Wireless Comms" },
  { label: "Programming", value: "Embedded C, C++, Dart, MATLAB, Python, JavaScript, MicroPython" },
  { label: "Frameworks", value: "STM32 HAL/LL, FreeRTOS, ESP-IDF, Arduino, Node-RED, Firebase, Flutter, Docker, Google Cloud" },
  { label: "Software", value: "STM32CubeIDE, Altium Designer, SolidWorks, MATLAB, OMNeT++, Cisco Packet Tracer, Wireshark, LTspice" },
  { label: "Languages", value: "English (Professional), Sinhala (Native)" },
];

export const projects = [
  {
    name: "AI-Enabled Smart Aquaculture Monitoring System",
    image: "/images/projects/smart-aquaculture.jpg",
    tag: "Award-Winning",
    period: "2026 – Present",
    link: "https://github.com/Lithirabudvin/Eluvis_ShrimpSenseAI",
    points: [
      "Engineered an IoT-based shrimp farming monitoring system using ESP32 firmware, multi-sensor integration, and cloud connectivity.",
      "Implemented hydrophone-based acoustic data collection with machine learning for shrimp behavior analysis.",
      "Built a Flutter mobile app for real-time monitoring, data visualization, and remote farm management.",
      "Integrated embedded hardware, firmware, cloud services, and AI analytics into one complete platform.",
    ],
  },
  {
    name: "BSFix Smart Compost System",
    image: "/images/projects/bsfix-compost.png",
    tag: "Award-Winning",
    period: "Apr 2025",
    link: "https://github.com/Lithirabudvin/BSFix-Smart-Compost-System",
    points: [
      "Engineered an end-to-end IoT smart composting system using ESP32 firmware and a Flutter mobile app.",
      "Implemented embedded firmware for sensor acquisition, actuator control, and real-time sync with Firebase Realtime Database.",
      "Designed a mobile app for remote monitoring, device management, and cloud-based control of composting units.",
    ],
  },
  {
    name: "Autonomous Mobile Robot (AMR) Controller",
    image: "/images/projects/amr-controller.jpg",
    tag: "Robotics",
    period: "Jul 2025",
    link: "https://github.com/AMR-Platform",
    points: [
      "Engineered a cost-effective autonomous mobile robot platform for indoor warehouse, factory, and hospital environments.",
      "Designed a PCB-based buffer circuit to isolate encoder signals, improving signal integrity and noise immunity.",
      "Integrated motors, encoders, sensors, and control hardware into a modular robotic platform.",
      "Developed a Qt/PyQt monitoring interface for real-time visualization of robot status, sensor data, and path planning.",
    ],
  },
  {
    name: "Machine Learning for IoT",
    image: "/images/projects/ml-for-iot.png",
    tag: "Completed",
    period: "Aug 2025",
    link: "https://github.com/Lithirabudvin/MLIoT",
    points: [
      "Built an IoT system with ESP32 and HiveMQ to control room fans based on sensor data and time, using a Random Forest model.",
      "Deployed the model on Google Cloud with Docker for real-time fan-setting predictions.",
      "Simulated sensor data acquisition and real-time fan state control via ESP32 microcontroller.",
    ],
  },
  {
    name: "Routing Protocol Design",
    image: "/images/projects/routing-protocol.png",
    tag: "Networking",
    period: "Jul 2025",
    link: "https://github.com/Lithirabudvin/Routing-Protocol-Design",
    points: [
      "Designed a custom traffic-aware routing protocol using OMNeT++.",
      "Evaluated OSPF limitations related to scalability, convergence, fault tolerance, and security.",
      "Implemented a routing algorithm combining shortest-path computation with dynamic congestion-aware path selection.",
    ],
  },
  {
    name: "Analog Synthesizer",
    image: "/images/projects/analog-synth.jpg",
    tag: "Analog Design",
    period: "Sep 2024",
    link: "https://github.com/Lithirabudvin/Analog-Synthesizer",
    points: [
      "Designed and prototyped an analog synthesizer using voltage-controlled oscillators, filters, and amplifiers.",
      "Implemented an ADSR envelope generator for dynamic control of sound characteristics.",
      "Integrated VCO, VCF, ADSR, and VCA modules into a fully functional synthesizer architecture.",
    ],
  },
  {
    name: "IoT-Enabled Smart Multi-Socket",
    image: "/images/projects/smart-multi-socket.png",
    tag: "IoT",
    period: "Jul 2024",
    link: "https://github.com/Lithirabudvin/EN1190-EngineeringDesignProject",
    points: [
      "Built an ESP32-based smart multi-socket that monitors the power consumption of four connected devices.",
      "Implemented Firebase-based remote switching through a mobile app.",
      "Visualized daily and weekly energy consumption on interactive mobile dashboards.",
    ],
  },
];

export const awards = [
  {
    title: "Champions — SLIoT Competition 2026",
    subtitle: "Sri Lanka's Premier National IoT Competition",
    detail: "Developed a platform to monitor and analyze shrimp in aquaculture.",
    period: "Apr 2026",
    image: "/images/awards/sliot-2026.jpg",
  },
  {
    title: "Champions — SPARK Competition 2025",
    subtitle: "Startup & Innovation Competition",
    detail: "IoT-integrated smart compost unit for accelerated compost production.",
    period: "Aug 2025",
    image: "/images/awards/spark-2025.jpg",
  },
  {
    title: "Champions — SLIoT Competition 2025",
    subtitle: "Sri Lanka's Premier National IoT Competition",
    detail: "Developed a smart compost unit for accelerated compost production.",
    period: "Apr 2025",
    image: "/images/awards/sliot-2025.jpg",
  },
  {
    title: "1st Runners-Up — FINNC 2025",
    subtitle: "Innovation Competition",
    detail: "Enhanced the smart compost bin system.",
    period: "Apr 2025",
    image: "/images/awards/finnc-2025.jpg",
  },
];

export const activities = [
  {
    org: "SLRC Organizing Committee — University of Moratuwa",
    role: "Committee Member",
    period: "Aug 2024 – Present",
    detail: "Contribute to team management and successful event organization.",
    image: "/images/activities/slrc-committee.jpg",
  },
  {
    org: "Classical Music Society — University of Moratuwa",
    role: "Member",
    period: "Oct 2023 – Present",
    detail: "Collaborate with fellow musicians, building cultural and teamwork experience.",
    image: "/images/activities/classical-music-society.jpg",
  },
  {
    org: "Championship — ShuttleFest 2025, University of Moratuwa",
    role: "1st Place — Inter-Department Badminton",
    period: "Sep 2025",
    detail: "Achieved 1st place in the inter-department badminton competition.",
    image: "/images/activities/shuttlefest-2025.jpg",
  },
  {
    org: "Abhina 2025 — Drama & Musical Event",
    role: "Contributor — Music",
    period: "2025",
    detail: "Supported the musical side of Abhina 2025, a university drama and musical production.",
    image: "/images/activities/abhina-2025.jpg",
  },
  {
    org: "Tronic Padura — Musical Event",
    role: "Contributor — Music",
    period: "2025",
    detail: "Contributed music support for Tronic Padura, a musical event held by the ENTC department.",
    image: "/images/activities/tronic-padura.jpg",
  },
];

export const references = [
  {
    name: "Dr. Sampath Perera",
    credentials: "B.Sc. Eng. (Moratuwa), M.E.Sc (Western, Canada), Ph.D. (RUB, Germany), MIEEE",
    org: "Faculty of Engineering, University of Moratuwa",
    email: "sampathk@uom.lk",
  },
  {
    name: "Dr. Samiru Gayan",
    credentials: "B.Sc. Eng. Hons. (Moratuwa), M.Phil. (Moratuwa), Ph.D. (Melbourne), MIEEE",
    org: "Faculty of Engineering, University of Moratuwa",
    email: "samirug@uom.lk",
  },
];
