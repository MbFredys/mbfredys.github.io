
export type Language = 'en' | 'es';

export const OB_EMAIL = 'bWIuZnJlZGR5c0BnbWFpbC5jb20=';

export const secureAtob = (str: string) => {
  if (typeof window === 'undefined') return '';
  try {
    return window.atob(str);
  } catch (e) {
    return '';
  }
};

export interface Translation {
  common: {
    hireMe: string;
    contactMe: string;
    downloadCv: string;
    viewAnalysis: string;
    getStarted: string;
    orderNow: string;
    selectPlan: string;
    engineeringReality: string;
    allRightsReserved: string;
  };
  nav: {
    services: string;
    about: string;
    work: string;
    contact: string;
    portfolio: string;
    home: string;
  };
  hero: {
    getReview: string;
    viewSamples: string;
    greeting: string;
    role: string;
    subtitle: string;
    yearsExp: string;
    projectsComplete: string;
    mfgFailures: string;
    specialist: string;
  };
  about: {
    badge: string;
    title: string;
    titleAccent: string;
    description: string;
    specialization: string;
    specializationValue: string;
    keyTools: string;
    keyToolsValue: string;
    expertise: string;
    expertiseValue: string;
    focus: string;
    focusDesc: string;
  };
  skillset: {
    tabs: {
      about: string;
      skillset: string;
      education: string;
      experience: string;
    };
    focus: string;
    focusDesc: string;
    expertise: string[];
    roles: { role: string; label: string; desc: string }[];
    eduDesc: string;
    expDesc: string;
    educationList: { title: string; institution: string; period: string; desc: string }[];
    experienceList: { title: string; company: string; period: string; location: string; details: string[] }[];
  };
  problem: {
    badge: string;
    title: string;
    titleAccent: string;
    consequences: { title: string; desc: string; image: string; type: 'noise' | 'power' | 'mfg' }[];
    footer: string;
    cta: string;
  };
  services: {
    badge: string;
    title: string;
    titleAccent: string;
    description: string;
    list: { name: string; desc: string }[];
    cards: { name: string; desc: string; image: string }[];
  };
  whatYouGet: {
    badge: string;
    title: string;
    items: { title: string; desc: string; icon: 'search' | 'zap' | 'shield' | 'file-text' | 'check-circle' | 'settings'; image: string }[];
  };
  pricing: {
    badge: string;
    title: string;
    featuredBadge: string;
    footer: string;
    plans: {
      name: string;
      subtitle: string;
      description: string;
      price: string;
      unit: string;
      items: string[];
      cta: string;
      featured?: boolean;
    }[];
  };
  portfolio: {
    badge: string;
    title: string;
    technicalWork: {
      title: string;
      items: { 
        id: string;
        tag: string; 
        title: string;
        problem: string;
        result: string;
        image: string;
      }[];
    };
    selectedProjects: {
      title: string;
      items: {
        id: string;
        title: string;
        description: string;
        problem: string;
        result: string;
        image: string;
        tags: string[];
        status: string;
        fullCaseStudy?: string;
        story?: {
          overview: string;
          context?: string;
          motivation?: string;
          quote?: string;
          features?: { title: string; items: string[] }[];
          conclusion?: string;
        };
      }[];
    };
  };
  contact: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    visitLabel: string;
    visitValue: string;
    form: {
      name: string;
      email: string;
      projectType: string;
      shortDescription: string;
      boardLayers: {
        label: string;
        options: string[];
      };
      timeline: {
        label: string;
        options: string[];
      };
      consent: string;
      submit: string;
    };
  };
  process: {
    badge: string;
    title: string;
    steps: { title: string; desc: string }[];
  };
  footer: {
    navTitle: string;
    contactTitle: string;
    addressTitle: string;
    desc: string;
  };
  whatsapp: {
    generic: string;
    hero: string;
    about: string;
    problem: string;
    pricing: string;
    portfolio: string;
    contactEmail: string;
    footerMeeting: string;
    footerLinkedin: string;
    footerInstagram: string;
  };
}

export const translations: Record<Language, Translation> = {
  en: {
    common: {
      hireMe: 'Hire Me',
      contactMe: 'Contact Me',
      downloadCv: 'Download CV',
      viewAnalysis: 'View Analysis',
      getStarted: 'Get Started',
      orderNow: 'Order Now',
      selectPlan: 'Select Plan',
      engineeringReality: 'Engineered for Reality',
      allRightsReserved: 'All Rights Reserved.',
    },
    nav: {
      services: 'Services',
      about: 'About',
      work: 'Samples',
      portfolio: 'Portfolio',
      contact: 'Contact',
      home: 'Home',
    },
    hero: {
      getReview: 'Get PCB Review',
      viewSamples: 'View Sample Work',
      greeting: 'Prevent PCB Failures',
      role: 'Before Manufacturing',
      subtitle: 'PCB Design Review & Reliability Analysis for engineers and hardware teams who want fewer mistakes, lower risk and more reliable products',
      yearsExp: 'Years Experience',
      projectsComplete: 'Projects Completed',
      mfgFailures: 'MFG Failures',
      specialist: 'PCB Specialist',
    },
    about: {
      badge: 'About Me',
      title: 'Hardware Engineer Focused on',
      titleAccent: 'Reliability',
      description: 'Automation & Control Engineer specialized in PCB design and embedded systems. I focus on practical hardware that works in the real world, avoiding the common pitfalls of academic-only designs.',
      specialization: 'Specialization',
      specializationValue: 'IoT & Industrial Sys',
      keyTools: 'Key Tools',
      keyToolsValue: 'Altium, KiCad, EasyEDA & LTspice',
      expertise: 'Expertise',
      expertiseValue: 'ESP32 / STM32',
      focus: 'Focus',
      focusDesc: 'Practical engineering for real products, not academic theory',
    },
    skillset: {
      tabs: {
        about: 'About Me',
        skillset: 'Technical Expertise',
        education: 'Education',
        experience: 'Experience',
      },
      focus: 'Precision Engineering',
      focusDesc: 'Focused on high-reliability systems and complex PCB architectures.',
      expertise: [
        'ESP32 Systems',
        'Embedded Hardware',
        'Low Power Design',
        'PCB Layout',
        'Signal Integrity',
        'Power Electronics',
        'Sensor Integration',
        'Manufacturing Ready Design'
      ],
      roles: [
        { role: 'PCB Audit Expert', label: 'Senior Specialist', desc: 'Comprehensive review of your design to identify and mitigate risks before production.' },
        { role: 'Hardware Architect', label: 'Embedded Focus', desc: 'Design of robust and scalable hardware architectures tailored to your specific requirements.' },
        { role: 'Manufacturing Documentation', label: 'Design Handoff', desc: 'Preparation of BOMs, fabrication files, assembly information, and documented design decisions.' },
      ],
      eduDesc: 'Hardware and PCB Design Engineer with extensive experience combining electronic design, embedded systems and validation in real operating environments.',
      expDesc: 'Specialized in PCB design for low consumption systems, automation and electronics. Proven track record in industrial IoT and high-reliability systems.',
      educationList: [
        {
          title: 'Automatic Engineering',
          institution: 'Technological University of Havana - Cuba',
          period: '2012-2017',
          desc: 'Focused on hardware integration and high-reliability systems. Education centered on real-world industrial control and electronics.'
        }
      ],
      experienceList: [
        {
          title: 'Hardware Engineer',
          company: 'InGnia Technology',
          period: '2025-2026',
          location: 'Remote, Havana, Cuba',
          details: [
            'Gathered technical requirements and translated them into functional specifications and hardware architectures.',
            'Designed and reviewed schematics and PCB layouts integrating microcontrollers, sensors, power-management circuits, and communication interfaces.',
            'Selected components and prepared BOMs, manufacturing files, and technical documentation.',
            'Coordinated technical tasks and participated in design reviews with a small remote team.'
          ]
        },
        {
          title: 'Hardware Engineer',
          company: 'Circe Smart Navigation Solutions',
          period: '2025',
          location: 'Remote, Barcelona, Spain',
          details: [
            'Translated high-level product requirements into the electronic design of a compact wearable tracking device.',
            'Completed schematic capture and multilayer PCB layout in Altium Designer under tight mechanical constraints.',
            'Integrated an ESP32-S3, u-blox M10 GNSS, IMU, temperature sensing, and Sub-GHz communication.',
            'Designed the power-management and charging architecture, including hardware-level power control for low-power operation.',
            'Added programming, debugging, status, tamper, and bracelet-detachment interfaces and documented the design for team review.'
          ]
        },
        {
          title: 'Electronics Hardware & Automation Engineer',
          company: 'Soluciones Electro-Automáticas SEA SRL',
          period: '2022-2025',
          location: 'Hybrid, Havana, Cuba',
          details: [
            'Installed, commissioned, maintained, and improved electronic automation systems, primarily automatic water-pump controllers.',
            'Diagnosed hardware, firmware, wiring, and installation faults under real operating conditions.',
            'Contributed to schematic and PCB-layout improvements in coordination with the lead engineer.',
            'Improved portions of PIC microcontroller firmware and prepared technical proposals and documentation.'
          ]
        },
        {
          title: 'Electronic Security Systems Project Engineer',
          company: 'Almacenes Universales S.A.',
          period: '2019-2022',
          location: 'Hybrid, Havana, Cuba',
          details: [
            'Designed CCTV, access-control, intrusion-alarm, and fire-detection systems from site assessment through installation handover.',
            'Created AutoCAD floor plans, coverage drawings, single-line diagrams, wiring diagrams, and structured-cabling plans.',
            'Prepared technical specifications, bills of materials, cost estimates, schedules, and final engineering documentation.',
            'Coordinated directly with installation teams and adapted documentation when site conditions required changes.'
          ]
        },
        {
          title: 'Research Collaborator | Robotics for Smart Warehousing',
          company: 'Technological University of Havana',
          period: '2019-2021',
          location: 'Hybrid, Havana, Cuba',
          details: [
            'Analyzed warehouse workflows and defined requirements for an autonomous order-fulfillment robot.',
            'Developed a conceptual architecture covering navigation, product identification, manipulation, and order management.',
            'Compared applicable mobile-robotics and automated-storage technologies.',
            'Produced a documented conceptual prototype and engineering proposal under faculty supervision; no physical robot was fabricated.'
          ]
        }
      ]
    },
    problem: {
      badge: 'Critical Warning',
      title: 'A PCB error is',
      titleAccent: 'never just a small error',
      consequences: [
        {
          title: 'Electrical Noise & Signal Issues',
          desc: 'Poor grounding, noisy power rails or routing mistakes can lead to unstable readings, communication failures and unpredictable behavior.',
          image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=600',
          type: 'noise'
        },
        {
          title: 'Power Instability & Random Resets',
          desc: 'Weak power integrity and poor decoupling often cause voltage drops, boot failures and random system resets.',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600',
          type: 'power'
        },
        {
          title: 'Costly Manufacturing Iterations',
          desc: 'One design mistake can mean failed prototypes, production delays and expensive rework after fabrication.',
          image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=600',
          type: 'mfg'
        }
      ],
      footer: 'These failures are invisible in CAD; they only appear when it’s too expensive to fix.',
      cta: 'Secure My Design Before Fabricating',
    },
    services: {
      badge: 'Expertise',
      title: 'What I',
      titleAccent: 'Review',
      description: 'I analyze hidden risks before fabrication. From power integrity to signal decoupling, I ensure your board is ready for the real world.',
      list: [
        { name: 'PCB Engineering Audit', desc: 'Comprehensive risk and fault report' },
        { name: 'Custom Hardware Design', desc: 'From architecture to manufacturing files' },
      ],
      cards: [
        { name: 'Power Integrity', desc: 'Analysis of PDN, decoupling capacitors, and voltage drops.', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600' },
        { name: 'Signal Integrity', desc: 'Impedance matching, crosstalk, and diff pair routing.', image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=600' },
        { name: 'Grounding', desc: 'GND planes and return path optimization.', image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=600' },
        { name: 'EMI Risk', desc: 'Radiation mitigation and noise reduction.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600' },
        { name: 'Routing Quality', desc: 'Trace width, clearance, and layout precision.', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600' },
        { name: 'MFG Readiness', desc: 'DFM/DFT audit for high-yield assembly.', image: 'https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?auto=format&fit=crop&q=80&w=600' },
      ],
    },
    whatYouGet: {
      badge: 'Trust',
      title: 'What You Receive',
      items: [
        { 
          title: 'Detailed PCB Review Report', 
          desc: 'Comprehensive technical audit covering schematics, layout, and power distribution network.',
          icon: 'file-text',
          image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Critical Issues Identified', 
          desc: 'Detection of hidden electrical faults and layout bottlenecks before they reach fabrication.',
          icon: 'search',
          image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Actionable Fixes', 
          desc: 'Real engineering feedback with direct steps to correct identified problems in your board.',
          icon: 'zap',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Reliability Improvements', 
          desc: 'Optimization for signal integrity and thermal performance to ensure long-term stability.',
          icon: 'shield',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Manufacturing Readiness Feedback', 
          desc: 'Full DFM analysis ensuring your design is ready for high-yield automated assembly.',
          icon: 'check-circle',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Reduced Prototype Risk', 
          desc: 'Avoid expensive re-spins. Get your hardware working correctly on the first revision.',
          icon: 'settings',
          image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600'
        }
      ],
    },
    pricing: {
      badge: 'Investment',
      title: 'I Give You The Best',
      featuredBadge: 'Best Starting Point',
      footer: 'Price depends on complexity and project risk.',
      plans: [
        {
          name: 'PCB Risk Review',
          subtitle: 'Avoid expensive PCB mistakes before fabrication.',
          description: 'I review your schematic and layout to detect critical electrical, routing and reliability issues before manufacturing.',
          price: 'From 80€',
          unit: '/ task',
          items: [
            'Schematic & layout review',
            'Power, grounding & routing checks',
            'Clear technical feedback'
          ],
          cta: 'Get PCB Review',
          featured: true,
        },
        {
          name: 'PCB Design',
          subtitle: 'Custom PCB design focused on reliability and manufacturability.',
          description: 'From concept to production-ready hardware for embedded systems and electronics.',
          price: 'Starting at 300€',
          unit: '/ project',
          items: [
            'Schematic + PCB layout',
            'Component selection',
            'Manufacturing-ready files'
          ],
          cta: 'Discuss Your Project',
        },
      ],
    },
    portfolio: {
      badge: 'Portfolio',
      title: 'Selected Works',
      technicalWork: {
        title: 'Sample Technical Work',
        items: [
          { 
            id: 'voltage-drop-analysis',
            tag: 'Power Integrity', 
            title: 'Voltage Drop Analysis',
            problem: 'Thermal instability in a 5V/10A regulator circuit due to poor copper density.',
            result: 'Optimized polygon pours and via stitching. Rail ripple reduced by 60% and temperature dropped by 15°C.',
            image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=600'
          },
          { 
            id: 'ddr3-impedance-match',
            tag: 'Signal Integrity', 
            title: 'DDR3 Impedance Match',
            problem: 'Intermittent bit errors during high-speed memory access at 800MHz.',
            result: 'Matched trace lengths within 5ps and tuned differential impedance to 90Ω. Rock-solid system stability achieved.',
            image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=600'
          },
          { 
            id: 'radiated-noise-fix',
            tag: 'EMI/EMC', 
            title: 'Radiated Noise Fix',
            problem: 'Failed FCC Class B emissions testing due to switching power supply harmonics.',
            result: 'Implemented snubber circuits and improved return path routing. Passed compliance with 10dB margin.',
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600'
          },
        ],
      },
      selectedProjects: {
        title: 'Selected Hardware Projects',
        items: [
          {
            id: 'mini-environmental-sensor',
            title: 'PCB Mini Environmental Sensor',
            description: 'Compact battery-powered board for temperature, humidity, pressure, and VOC-based air-quality sensing.',
            problem: 'Explore a compact environmental-sensing node with local battery power, USB-C charging, and wireless connectivity.',
            result: 'Completed the hardware architecture, component selection, schematic, PCB layout, and manufacturing documentation around an ESP32-C3, BME280, and SGP40.',
            image: 'https://raw.githubusercontent.com/MbFredys/PCB-Mini-Environmental-Sensor/33d14922e9a7ea6b7b3b5bc8500e66088f4456ac/Release/3d-pro.png',
            tags: ['IoT', 'ESP32-C3', 'Sensors'],
            status: 'Design and documentation completed · Not fabricated or physically validated',
            story: {
              overview: "A compact environmental-sensing PCB concept built around an ESP32-C3-WROOM-02, a BME280 for temperature, humidity, and pressure, and an SGP40 for VOC-based air-quality measurements. The design includes battery operation and USB-C charging.",
              context: "The main engineering challenge was to combine sensing, charging, regulation, wireless connectivity, and programming access within a small board while keeping the power architecture and sensor placement clear and maintainable.",
              motivation: "The project was used to practice low-power architecture, mixed-signal sensor integration, component selection, and compact PCB layout.",
              quote: "A compact sensing platform designed as a complete hardware exercise.",
              features: [
                {
                  title: "Hardware Architecture",
                  items: ["Battery and USB-C power inputs", "TPS62203 power regulation", "BME280 and SGP40 sensor integration"]
                },
                {
                  title: "Design Deliverables",
                  items: ["System architecture and schematic", "PCB layout and component selection", "BOM and manufacturing files"]
                }
              ],
              conclusion: "The design documents the intended architecture and implementation decisions. Battery life, sensor performance, EMC behavior, and thermal performance remain to be verified on a physical prototype."
            }
          },
          {
            id: 'energy-monitoring-pcb',
            title: 'Energy Monitoring PCB',
            description: 'Hardware design for three-phase energy measurement with ESP32-S3, Ethernet, and PoE, intended for future BMS integration.',
            problem: 'Define an open hardware architecture capable of acquiring three-phase electrical measurements and exposing them through a networked embedded platform.',
            result: 'Completed the hardware architecture, schematic, PCB layout, component selection, and manufacturing documentation using ATM90E32AS, ESP32-S3, LAN8720A, and TPS2378.',
            image: 'https://raw.githubusercontent.com/MbFredys/PCB-3-Phase-Energy-Monitor/7c473650a7b17593c4647db25b2fef2a7ba0667c/Release/3D_HIGH_QUALITY.png',
            tags: ['Industrial', 'PoE', 'Energy'],
            status: 'Design and documentation completed · Not fabricated, calibrated, or compliance-tested',
            story: {
              overview: "A three-phase energy-monitoring hardware design based on the ATM90E32AS metering IC and an ESP32-S3. The architecture includes Ethernet and PoE to support future networked monitoring and BMS integration.",
              context: "Most commercial power meters are expensive, closed, and hard to integrate. They often lack native PoE connectivity and open data access, making them difficult to incorporate into modern energy-aware automation systems.",
              motivation: "To explore metering front ends, isolation boundaries, Ethernet RMII, PoE power delivery, and the documentation required for a complex mixed-signal PCB.",
              quote: "A documented hardware architecture for connected three-phase metering.",
              features: [
                {
                  title: "Metering Architecture",
                  items: ["ATM90E32AS for 3P4W measurement", "Voltage and current sensing front ends", "Defined isolation boundaries between measurement and digital domains"]
                },
                {
                  title: "Industrial Connectivity",
                  items: ["TPS2378 PoE interface", "LAN8720A Ethernet PHY", "ESP32-S3-MINI-1 host controller"]
                }
              ],
              conclusion: "The result is a complete design package for a future prototype. Measurement accuracy, calibration, safety distances, isolation performance, Ethernet operation, and regulatory compliance still require physical verification."
            }
          },
          {
            id: 'universal-modular-hub',
            title: 'Universal Smart-Home Modular Hub',
            description: 'Modular embedded-hardware architecture with interchangeable radio modules for Zigbee/Thread and proprietary RF experimentation.',
            problem: 'Traditional hubs are locked to one brand, difficult to expand, and depend on cloud services with closed hardware.',
            result: 'Completed the main-board and module architecture, schematics, PCB layouts, connector definition, module identification strategy, and manufacturing documentation.',
            image: 'https://raw.githubusercontent.com/MbFredys/PCB-Modular-Multi-Protocol-Hub/781fff015d91ebc9022690dee40ad0e1659068a4/Release/HUB-3D.png',
            tags: ['Smart Home', 'Modular', 'Zigbee/Thread'],
            status: 'Design and documentation completed · Not fabricated or firmware-validated',
            story: {
              overview: "A modular embedded-hardware concept based on an ESP32-S3 host board and interchangeable radio modules. The documented modules explore EFR32MG24-based Zigbee/Thread connectivity and proprietary RF expansion.",
              context: "Smart home ecosystems are often fragmented. Most hubs are proprietary, cloud-dependent, and lack hardware repairability or extensibility. We needed a device that could evolve with the industry.",
              motivation: "To study how modularity can isolate radio-specific decisions, simplify platform variants, and keep the main control board reusable.",
              quote: "Modularity used as an engineering strategy, not a marketing feature.",
              features: [
                {
                  title: "Core Architecture",
                  items: ["ESP32-S3 Host with Native Wi-Fi + BLE", "Ethernet PHY and local battery backup", "Universal expansion bus for radio modules"]
                },
                {
                  title: "Modular Innovation",
                  items: ["EFR32MG24 module for Zigbee/Thread", "Module identification via I2C EEPROM", "Defined power, communication, and programming interfaces"]
                }
              ],
              conclusion: "The project documents the modular architecture and PCB implementation. RF performance, protocol operation, module interoperability, and firmware behavior remain to be validated with fabricated hardware."
            }
          },
        ],
      },
    },
    contact: {
      badge: 'Contact Now',
      title: 'Get in touch',
      titleAccent: 'now',
      subtitle: 'Every PCB mistake becomes expensive after fabrication. Fix it before it happens.',
      emailLabel: 'Write Email',
      phoneLabel: 'Have Question?',
      visitLabel: 'Visit Now',
      visitValue: 'Available Remote Worldwide',
      form: {
        name: 'Your Name',
        email: 'Email Address',
        projectType: 'Project Type (e.g. IoT, Industrial)',
        shortDescription: 'Project Description',
        boardLayers: {
          label: 'Estimated Board Layers',
          options: ['1-2 Layers', '4 Layers', '6 Layers', '8 Layers', '10+ Layers / Complex']
        },
        timeline: {
          label: 'Timeline / Urgency',
          options: ['ASAP / Critical', '1-2 Weeks', '1 Month', 'Flexible / Just Quote']
        },
        consent: 'I agree that this information will be used to contact me',
        submit: 'Send Request',
      },
    },
    process: {
      badge: 'Workflow',
      title: 'How It Works',
      steps: [
        { title: 'Project Submission', desc: 'Securely upload your schematics and layout files (Altium, KiCad, or Gerbers).' },
        { title: 'Structured Analysis', desc: 'The review covers electrical logic, power distribution, grounding, interfaces, and manufacturability.' },
        { title: 'Actionable Report', desc: 'You receive a detailed PDF with detected faults and the exact steps to fix them.' },
      ],
    },
    footer: {
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      addressTitle: 'Address',
      desc: 'Hardware, PCB design, embedded systems, and automation documented through practical engineering work.',
    },
    whatsapp: {
      generic: "Hi Fredys, I saw your portfolio and would like to contact you for a job proposal.",
      hero: "Hi Fredys, I saw your portfolio and would like to talk about my hardware projects.",
      about: "Hi Fredys, I would like to hire your services as a Hardware Engineer for my next project.",
      problem: "Hi Fredys, I have seen the critical errors section and would like to secure my design before manufacturing.",
      pricing: "Hi Fredys, I am interested in the service of",
      portfolio: "Hi Fredys, I would like to know more about the project:",
      contactEmail: "Hi Fredys, I am writing to you from your portfolio to make a technical inquiry.",
      footerMeeting: "Hi Fredys, I would like to schedule a meeting to talk about my PCB designs.",
      footerLinkedin: "Hi Fredys, I am contacting you from LinkedIn to talk about a project.",
      footerInstagram: "Hi Fredys, I follow you on Instagram and would like to consult you about hardware.",
    },
  },
  es: {
    common: {
      hireMe: 'Contrátame',
      contactMe: 'Contáctame',
      downloadCv: 'Descargar CV',
      viewAnalysis: 'Ver Análisis',
      getStarted: 'Empezar',
      orderNow: 'Pedir Ahora',
      selectPlan: 'Seleccionar Plan',
      engineeringReality: 'Diseñado para la Realidad',
      allRightsReserved: 'Todos los derechos reservados.',
    },
    nav: {
      services: 'Servicios',
      about: 'Sobre mí',
      work: 'Ejemplos',
      portfolio: 'Portafolio',
      contact: 'Contacto',
      home: 'Inicio',
    },
    hero: {
      getReview: 'Obtener Revisión PCB',
      viewSamples: 'Ver Trabajos de Ejemplo',
      greeting: 'Evita Fallos en tu PCB',
      role: 'Antes de Fabricar',
      subtitle: 'Revisión de Diseño de PCB y Análisis de Fiabilidad para ingenieros y equipos de hardware que buscan menos errores, menor riesgo y productos más confiables.',
      yearsExp: 'Años de Experiencia',
      projectsComplete: 'Proyectos Completados',
      mfgFailures: 'Fallos de Fab.',
      specialist: 'Especialista en PCB',
    },
    about: {
      badge: 'Sobre mí',
      title: 'Ingeniero de Hardware Enfocado en la',
      titleAccent: 'Fiabilidad',
      description: 'Ingeniero de Automatización y Control especializado en diseño de PCB y sistemas embebidos. Me enfoco en hardware práctico que funciona en el mundo real, evitando los errores comunes de los diseños puramente académicos.',
      specialization: 'Especialización',
      specializationValue: 'IoT y Sist. Industriales',
      keyTools: 'Herramientas Clave',
      keyToolsValue: 'Altium, KiCad, EasyEDA y LTspice',
      expertise: 'Experiencia',
      expertiseValue: 'ESP32 / STM32',
      focus: 'Enfoque',
      focusDesc: 'Ingeniería práctica para productos reales, no teoría académica',
    },
    skillset: {
      tabs: {
        about: 'Sobre mí',
        skillset: 'Especialidad Técnica',
        education: 'Educación',
        experience: 'Experiencia',
      },
      focus: 'Ingeniería de Precisión',
      focusDesc: 'Enfocado en sistemas de alta fiabilidad y arquitecturas de PCB complejas.',
      expertise: [
        'Sistemas ESP32',
        'Hardware Embebido',
        'Diseño de Bajo Consumo',
        'Layout de PCB',
        'Integridad de Señal',
        'Electrónica de Potencia',
        'Integración de Sensores',
        'Diseño para Fabricación (DFM)'
      ],
      roles: [
        { role: 'Auditor de PCB', label: 'Especialista Senior', desc: 'Revisión exhaustiva de su diseño para identificar y mitigar riesgos antes de la producción.' },
        { role: 'Arquitecto de Hardware', label: 'Foco en Embebidos', desc: 'Diseño de arquitecturas de hardware robustas y escalables adaptadas a sus requisitos específicos.' },
        { role: 'Documentación de Fabricación', label: 'Transferencia del Diseño', desc: 'Preparación de BOM, archivos de fabricación, información de ensamblaje y decisiones de diseño documentadas.' },
      ],
      eduDesc: 'Ingeniero de Hardware y Diseño de PCB con amplia experiencia combinando diseño electrónico, sistemas embebidos y validación en entornos reales de operación.',
      expDesc: 'Especializado en diseño de PCB para sistemas de bajo consumo, automatización y electrónica. Amplia trayectoria en IoT industrial y sistemas de alta fiabilidad.',
      educationList: [
        {
          title: 'Ingeniería Automática',
          institution: 'Universidad Tecnológica de La Habana - Cuba',
          period: '2012-2017',
          desc: 'Especializado en integración de hardware y sistemas de alta fiabilidad. Educación enfocada en control industrial y electrónica real.'
        }
      ],
      experienceList: [
        {
          title: 'Ingeniero de Hardware',
          company: 'InGnia Technology',
          period: '2025-2026',
          location: 'Remoto, La Habana, Cuba',
          details: [
            'Recopilé requisitos técnicos y los transformé en especificaciones funcionales y arquitecturas de hardware.',
            'Diseñé y revisé esquemáticos y layouts PCB con microcontroladores, sensores, circuitos de alimentación e interfaces de comunicación.',
            'Seleccioné componentes y preparé BOM, archivos de fabricación y documentación técnica.',
            'Coordiné tareas técnicas y participé en revisiones de diseño con un pequeño equipo remoto.'
          ]
        },
        {
          title: 'Ingeniero de Hardware',
          company: 'Circe Smart Navigation Solutions',
          period: '2025',
          location: 'Remoto, Barcelona, España',
          details: [
            'Transformé requisitos de producto en el diseño electrónico de un dispositivo wearable compacto de seguimiento.',
            'Completé el esquemático y el layout PCB multicapa en Altium Designer bajo restricciones mecánicas exigentes.',
            'Integré ESP32-S3, GNSS u-blox M10, IMU, sensor de temperatura y comunicación Sub-GHz.',
            'Diseñé la arquitectura de alimentación y carga, incluyendo control de energía por hardware para bajo consumo.',
            'Añadí interfaces de programación, depuración, estado, manipulación y detección de apertura de la pulsera, documentando el diseño para su revisión.'
          ]
        },
        {
          title: 'Ingeniero de Hardware Electrónico y Automatización',
          company: 'Soluciones Electro-Automáticas SEA SRL',
          period: '2022-2025',
          location: 'Híbrido, La Habana, Cuba',
          details: [
            'Instalé, puse en marcha, mantuve y mejoré sistemas electrónicos de automatización, principalmente controladores automáticos para bombas de agua.',
            'Diagnostiqué fallos de hardware, firmware, cableado e instalación en condiciones reales de operación.',
            'Participé en mejoras de esquemáticos y layouts PCB en coordinación con el ingeniero responsable.',
            'Optimicé partes del firmware para microcontroladores PIC y preparé propuestas y documentación técnica.'
          ]
        },
        {
          title: 'Ingeniero de Proyectos de Sistemas de Seguridad Electrónica',
          company: 'Almacenes Universales S.A.',
          period: '2019-2022',
          location: 'Híbrido, La Habana, Cuba',
          details: [
            'Diseñé sistemas de CCTV, control de acceso, alarma contra intrusión y detección de incendios desde el levantamiento hasta la transferencia a instalación.',
            'Elaboré en AutoCAD planos de planta, cobertura, esquemas monolineales, diagramas de conexión y cableado estructurado.',
            'Preparé especificaciones, listas de materiales, presupuestos, cronogramas y documentación final de ingeniería.',
            'Coordiné directamente con los equipos de instalación y adapté la documentación cuando las condiciones reales requerían cambios.'
          ]
        },
        {
          title: 'Colaborador de Investigación | Robótica para Almacenes',
          company: 'Universidad Tecnológica de La Habana',
          period: '2019-2021',
          location: 'Híbrido, La Habana, Cuba',
          details: [
            'Analicé flujos de almacén y definí requisitos para un robot autónomo de preparación de pedidos.',
            'Desarrollé una arquitectura conceptual que incluía navegación, identificación de productos, manipulación y gestión de pedidos.',
            'Comparé tecnologías aplicables de robótica móvil y almacenamiento automatizado.',
            'Produje un prototipo conceptual documentado y una propuesta de ingeniería bajo supervisión académica; no se fabricó un robot físico.'
          ]
        }
      ]
    },
    problem: {
      badge: 'Advertencia Crítica',
      title: 'Un error de PCB',
      titleAccent: 'nunca es solo un error pequeño',
      consequences: [
        {
          title: 'Ruido Eléctrico y Señal',
          desc: 'Tierra deficiente, planos ruidosos o errores de ruteo causan lecturas inestables y comportamientos impredecibles.',
          image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=600',
          type: 'noise'
        },
        {
          title: 'Potencia y Reinicios Aleatorios',
          desc: 'La mala integridad de potencia y desacoplo deficiente causan caídas de voltaje y fallos aleatorios del sistema.',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600',
          type: 'power'
        },
        {
          title: 'Iteraciones de Fabricación Costosas',
          desc: 'Un error de diseño puede significar prototipos fallidos, retrasos y re-trabajos costosos tras la fabricación.',
          image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=600',
          type: 'mfg'
        }
      ],
      footer: 'Estos fallos son invisibles en CAD; solo aparecen cuando corregirlos ya es demasiado caro.',
      cta: 'Asegura tu Diseño Antes de Fabricar',
    },
    services: {
      badge: 'Experiencia',
      title: 'Qué',
      titleAccent: 'Reviso',
      description: 'Analizo riesgos ocultos antes de fabricar. Desde integridad de potencia hasta desacoplo de señal, aseguro que tu placa esté lista para el mundo real.',
      list: [
        { name: 'Auditoría Técnica de PCB', desc: 'Reporte completo de riesgos y fallos' },
        { name: 'Diseño de Hardware a Medida', desc: 'Del concepto a los archivos de fabricación' },
      ],
      cards: [
        { name: 'Integridad de Potencia', desc: 'Análisis de PDN, capacitores de desacoplo y caídas de voltaje.', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600' },
        { name: 'Integridad de Señal', desc: 'Impedancia, diafonía (crosstalk) y ruteado diferencial.', image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=600' },
        { name: 'Planos de Tierra', desc: 'Optimización de planos GND y rutas de retorno.', image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=600' },
        { name: 'Riesgo de EMI', desc: 'Mitigación de radiación y reducción de ruido.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600' },
        { name: 'Calidad de Ruteado', desc: 'Ancho de pistas, aislamientos y precisión de layout.', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600' },
        { name: 'Preparación Fab.', desc: 'Auditoría DFM/DFT para ensamblaje de alto rendimiento.', image: 'https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?auto=format&fit=crop&q=80&w=600' },
      ],
    },
    whatYouGet: {
      badge: 'Confianza',
      title: 'Lo Que Recibes',
      items: [
        { 
          title: 'Reporte de Revisión de PCB Detallado', 
          desc: 'Auditoría técnica exhaustiva que cubre esquemáticos, layout y red de distribución de potencia.',
          icon: 'file-text',
          image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Identificación de Errores Críticos', 
          desc: 'Detección de fallos eléctricos ocultos y cuellos de botella antes de llegar a fabricación.',
          icon: 'search',
          image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Soluciones Técnicas Accionables', 
          desc: 'Feedback de ingeniería real con pasos directos para corregir problemas identificados en tu placa.',
          icon: 'zap',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Mejoras de Fiabilidad', 
          desc: 'Optimización de integridad de señal y rendimiento térmico para asegurar estabilidad a largo plazo.',
          icon: 'shield',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Feedback de Preparación para Fábrica', 
          desc: 'Análisis DFM completo asegurando que tu diseño esté listo para montaje automatizado de alto rendimiento.',
          icon: 'check-circle',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600'
        },
        { 
          title: 'Reducción de Riesgo en Prototipos', 
          desc: 'Evita costosos re-diseños. Logra que tu hardware funcione correctamente desde la primera revisión.',
          icon: 'settings',
          image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600'
        }
      ],
    },
    pricing: {
      badge: 'Inversión',
      title: 'Te Ofrezco Lo Mejor',
      featuredBadge: 'Mejor Punto de Partida',
      footer: 'El precio depende de la complejidad y riesgo del proyecto.',
      plans: [
        {
          name: 'Revisión de Riesgos PCB',
          subtitle: 'Evita errores costosos antes de la fabricación.',
          description: 'Reviso tu esquema y layout para detectar problemas críticos de electricidad, ruteado y fiabilidad antes de fabricar.',
          price: 'Desde 80€',
          unit: '/ tarea',
          items: [
            'Revisión de esquema y layout',
            'Chequeos de potencia, tierra y ruteado',
            'Feedback técnico detallado'
          ],
          cta: 'Obtener Revisión PCB',
          featured: true,
        },
        {
          name: 'Diseño PCB',
          subtitle: 'Diseño a medida enfocado en fiabilidad y fabricabilidad.',
          description: 'Del concepto a hardware listo para producción para sistemas embebidos y electrónica.',
          price: 'Desde 300€',
          unit: '/ proyecto',
          items: [
            'Esquemático + Layout PCB',
            'Selección de componentes',
            'Archivos listos para fabricación'
          ],
          cta: 'Hablar de mi Proyecto',
        },
      ],
    },
    portfolio: {
      badge: 'Portafolio',
      title: 'Trabajos Seleccionados',
      technicalWork: {
        title: 'Ejemplos de Trabajo Técnico',
        items: [
          { 
            id: 'voltage-drop-analysis',
            tag: 'Integridad de Potencia', 
            title: 'Análisis de Caída de Tensión',
            problem: 'Inestabilidad térmica en un circuito regulador de 5V/10A debido a baja densidad de cobre.',
            result: 'Optimización de planos de cobre y vías térmicas. Rizado de línea reducido en un 60% y temperatura bajó 15°C.',
            image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=600'
          },
          { 
            id: 'ddr3-impedance-match',
            tag: 'Integridad de Señal', 
            title: 'Ajuste de Impedancia DDR3',
            problem: 'Errores de bits intermitentes durante el acceso a memoria de alta velocidad a 800MHz.',
            result: 'Ajuste de longitudes de pista a 5ps y sintonización de impedancia diferencial a 90Ω. Estabilidad total del sistema.',
            image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=600'
          },
          { 
            id: 'radiated-noise-fix',
            tag: 'EMI/EMC', 
            title: 'Corrección de Ruido Radiado',
            problem: 'Fallo en pruebas de emisiones FCC Clase B debido a armónicos de fuente conmutada.',
            result: 'Implementación de circuitos snubber y mejora de rutas de retorno. Superó cumplimiento con margen de 10dB.',
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600'
          },
        ],
      },
      selectedProjects: {
        title: 'Proyectos de Hardware Seleccionados',
        items: [
          {
            id: 'mini-environmental-sensor',
            title: 'PCB Mini Sensor Ambiental',
            description: 'Placa compacta alimentada por batería para medir temperatura, humedad, presión y calidad del aire basada en VOC.',
            problem: 'Explorar un nodo ambiental compacto con batería local, carga USB-C y conectividad inalámbrica.',
            result: 'Completé la arquitectura, selección de componentes, esquemático, layout PCB y documentación de fabricación alrededor de ESP32-C3, BME280 y SGP40.',
            image: 'https://raw.githubusercontent.com/MbFredys/PCB-Mini-Environmental-Sensor/33d14922e9a7ea6b7b3b5bc8500e66088f4456ac/Release/3d-pro.png',
            tags: ['IoT', 'ESP32-C3', 'Sensores'],
            status: 'Diseño y documentación completados · No fabricado ni validado físicamente',
            story: {
              overview: "Concepto de PCB para sensado ambiental basado en ESP32-C3-WROOM-02, BME280 para temperatura, humedad y presión, y SGP40 para medición de calidad del aire basada en VOC. El diseño incluye funcionamiento con batería y carga USB-C.",
              context: "El principal reto de ingeniería fue integrar sensado, carga, regulación, conectividad inalámbrica y acceso de programación en una placa compacta, manteniendo clara y mantenible la arquitectura de alimentación y la ubicación de los sensores.",
              motivation: "El proyecto se utilizó para practicar arquitectura de bajo consumo, integración de sensores de señal mixta, selección de componentes y layout PCB compacto.",
              quote: "Una plataforma compacta de sensado desarrollada como ejercicio completo de hardware.",
              features: [
                {
                  title: "Arquitectura de Hardware",
                  items: ["Entradas de alimentación por batería y USB-C", "Regulación mediante TPS62203", "Integración de sensores BME280 y SGP40"]
                },
                {
                  title: "Entregables de Diseño",
                  items: ["Arquitectura y esquemático", "Layout PCB y selección de componentes", "BOM y archivos de fabricación"]
                }
              ],
              conclusion: "El diseño documenta la arquitectura prevista y sus decisiones de implementación. La autonomía, el desempeño de los sensores, el comportamiento EMC y el rendimiento térmico todavía deben verificarse mediante un prototipo físico."
            }
          },
          {
            id: 'energy-monitoring-pcb',
            title: 'PCB de Monitoreo de Energía',
            description: 'Diseño de hardware para medición trifásica con ESP32-S3, Ethernet y PoE, orientado a una futura integración BMS.',
            problem: 'Definir una arquitectura abierta capaz de adquirir mediciones eléctricas trifásicas y exponerlas mediante una plataforma embebida conectada.',
            result: 'Completé la arquitectura, esquemático, layout PCB, selección de componentes y documentación de fabricación usando ATM90E32AS, ESP32-S3, LAN8720A y TPS2378.',
            image: 'https://raw.githubusercontent.com/MbFredys/PCB-3-Phase-Energy-Monitor/7c473650a7b17593c4647db25b2fef2a7ba0667c/Release/3D_HIGH_QUALITY.png',
            tags: ['Industrial', 'PoE', 'Energía'],
            status: 'Diseño y documentación completados · No fabricado, calibrado ni ensayado normativamente',
            story: {
              overview: "Diseño de hardware para monitoreo energético trifásico basado en ATM90E32AS y ESP32-S3. La arquitectura incorpora Ethernet y PoE para una futura monitorización en red e integración con BMS.",
              context: "La mayoría de los medidores de potencia comerciales son cerrados y difíciles de integrar. A menudo carecen de conectividad PoE nativa y acceso abierto a datos, lo que dificulta su incorporación en sistemas de automatización modernos.",
              motivation: "Explorar front ends de medición, límites de aislamiento, Ethernet RMII, alimentación PoE y la documentación necesaria para una PCB compleja de señal mixta.",
              quote: "Una arquitectura de hardware documentada para medición trifásica conectada.",
              features: [
                {
                  title: "Arquitectura de Medición",
                  items: ["ATM90E32AS para medición 3P4W", "Front ends de sensado de tensión y corriente", "Límites de aislamiento definidos entre medición y dominios digitales"]
                },
                {
                  title: "Conectividad Industrial",
                  items: ["Interfaz PoE con TPS2378", "PHY Ethernet LAN8720A", "Controlador ESP32-S3-MINI-1"]
                }
              ],
              conclusion: "El resultado es un paquete de diseño completo para un futuro prototipo. La precisión, calibración, distancias de seguridad, aislamiento, operación Ethernet y cumplimiento normativo todavía requieren validación física."
            }
          },
          {
            id: 'universal-modular-hub',
            title: 'Hub Modular Universal de Hogar Inteligente',
            description: 'Arquitectura de hardware embebido modular con módulos de radio intercambiables para experimentar con Zigbee/Thread y RF propietaria.',
            problem: 'Los hubs tradicionales están bloqueados a una marca, son difíciles de expandir y dependen de la nube.',
            result: 'Completé la arquitectura de la placa principal y los módulos, esquemáticos, layouts PCB, definición de conectores, estrategia de identificación y documentación de fabricación.',
            image: 'https://raw.githubusercontent.com/MbFredys/PCB-Modular-Multi-Protocol-Hub/781fff015d91ebc9022690dee40ad0e1659068a4/Release/HUB-3D.png',
            tags: ['Smart Home', 'Modular', 'Zigbee/Thread'],
            status: 'Diseño y documentación completados · No fabricado ni validado mediante firmware',
            story: {
              overview: "Concepto de hardware embebido modular basado en una placa host con ESP32-S3 y módulos de radio intercambiables. Los módulos documentados exploran conectividad Zigbee/Thread con EFR32MG24 y expansión RF propietaria.",
              context: "Los ecosistemas de hogar inteligente suelen estar fragmentados. La mayoría de los hubs son propietarios, dependen de la nube y carecen de extensibilidad de hardware.",
              motivation: "Estudiar cómo la modularidad puede aislar decisiones específicas de radio, simplificar variantes y mantener reutilizable la placa principal.",
              quote: "La modularidad utilizada como estrategia de ingeniería, no como reclamo comercial.",
              features: [
                {
                  title: "Arquitectura Central",
                  items: ["Host ESP32-S3 con Wi-Fi Nativo + BLE", "Ethernet PHY y respaldo de batería local", "Bus de expansión universal para módulos de radio"]
                },
                {
                  title: "Innovación Modular",
                  items: ["Módulo EFR32MG24 para Zigbee/Thread", "Identificación de módulos mediante EEPROM I2C", "Interfaces definidas de alimentación, comunicación y programación"]
                }
              ],
              conclusion: "El proyecto documenta la arquitectura modular y su implementación PCB. El rendimiento RF, los protocolos, la interoperabilidad entre módulos y el firmware todavía deben validarse con hardware fabricado."
            }
          },
        ],
      },
    },
    contact: {
      badge: 'Contactar Ahora',
      title: 'Ponte en contacto',
      titleAccent: 'ahora',
      subtitle: 'Cada error de PCB sale caro tras la fabricación. Corrígelo antes de que pase.',
      emailLabel: 'Escribir Email',
      phoneLabel: '¿Tienes Preguntas?',
      visitLabel: 'Visítanos',
      visitValue: 'Disponible Remoto Worldwide',
      form: {
        name: 'Tu Nombre',
        email: 'Correo Electrónico',
        projectType: 'Tipo de Proyecto (ej. IoT, Industrial)',
        shortDescription: 'Descripción del Proyecto',
        boardLayers: {
          label: 'Capas estimadas de la placa',
          options: ['1-2 Capas', '4 Capas', '6 Capas', '8 Capas', '10+ Capas / Compleja']
        },
        timeline: {
          label: 'Plazo / Urgencia',
          options: ['Lo antes posible / Crítico', '1-2 Semanas', '1 Mes', 'Flexible / Solo presupuesto']
        },
        consent: 'Acepto que esta información sea utilizada para contactarme',
        submit: 'Enviar Solicitud',
      },
    },
    process: {
      badge: 'Flujo de Trabajo',
      title: 'Cómo Funciona',
      steps: [
        { title: 'Envío del Proyecto', desc: 'Envía tus esquemáticos y archivos de layout de forma segura (Altium, KiCad o Gerbers).' },
        { title: 'Análisis Estructurado', desc: 'La revisión cubre lógica eléctrica, distribución de potencia, tierras, interfaces y fabricabilidad.' },
        { title: 'Informe de Acción', desc: 'Recibes un PDF detallado con los fallos detectados y los pasos exactos para corregirlos.' },
      ],
    },
    footer: {
      navTitle: 'Navegación',
      contactTitle: 'Contacto',
      addressTitle: 'Dirección',
      desc: 'Hardware, diseño de PCB, sistemas embebidos y automatización documentados mediante experiencia práctica de ingeniería.',
    },
    whatsapp: {
      generic: "Hola Fredys, vi tu portfolio y me gustaría contactar contigo para una propuesta de trabajo.",
      hero: "Hola Fredys, vi tu portfolio y me gustaría hablar sobre mis proyectos de hardware.",
      about: "Hola Fredys, me gustaría contratar tus servicios como Ingeniero de Hardware para mi próximo proyecto.",
      problem: "Hola Fredys, he visto la sección de errores críticos y me gustaría asegurar mi diseño antes de fabricar.",
      pricing: "Hola Fredys, me interesa el servicio de",
      portfolio: "Hola Fredys, me gustaría saber más sobre el proyecto:",
      contactEmail: "Hola Fredys, te escribo desde tu portfolio para realizar una consulta técnica.",
      footerMeeting: "Hola Fredys, me gustaría agendar una reunión para hablar sobre mis diseños de PCB.",
      footerLinkedin: "Hola Fredys, te contacto desde LinkedIn para hablar sobre un proyecto.",
      footerInstagram: "Hola Fredys, te sigo en Instagram y me gustaría consultarte sobre hardware.",
    },
  },
};
