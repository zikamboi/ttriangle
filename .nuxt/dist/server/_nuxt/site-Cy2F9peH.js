const contact = {
  email: "info@ttriangleltd.com",
  ng: { address: "32 Modupe Young Street, Thomas, Ajah, Lekki-Epe Expressway, Lagos, Nigeria", phone: "+234 906 818 6433" },
  na: { address: "147 Sam Nujoma Avenue, Walvis Bay, Namibia", phone: "+264 81 844 1704" }
};
const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services", children: true },
  { label: "Specialised OEM Services", to: "/oem" },
  { label: "Projects", to: "/projects" },
  { label: "Insights", to: "/insights" },
  { label: "Contact Us", to: "/contact" }
];
const services = [
  {
    slug: "valve-optimisation-solutions",
    name: "Valve Optimisation Solutions",
    image: "/images/valve2.webp",
    detailImages: ["/images/service-photos/valve1.webp", "/images/service-photos/valve3.webp"],
    short: "Valve procurement and technical services for industrial operations.",
    headline: "Valve Optimisation Solutions",
    intro: "Valves control flow, isolate process lines and keep plants running safely. When a valve is wrongly specified, poorly maintained or slow to respond, the result is leakage, unplanned downtime and avoidable risk to people and equipment.\n\nT Triangle Limited provides valve procurement and technical services for oil, gas and process facilities in Nigeria. Every scope is matched to the application, the operating conditions and the equipment requirement, and is confirmed with you before work begins.",
    scope: [
      "Valve procurement: Supply of valves against your approved specifications and datasheets.",
      "Inspection and condition assessment: Review of valve condition to support repair, replacement or continued service decisions.",
      "Troubleshooting: Investigation of leakage, sticking, passing and other performance problems.",
      "Maintenance, repair and refurbishment: Work carried out within a confirmed scope agreed with you in advance.",
      "Valve interlocking, sealing and actuation: Support for mechanical valve interlocks, sealing solutions and actuator related requirements.",
      "OEM coordination: Direct liaison with approved original equipment manufacturers for technical support, parts and documentation."
    ],
    howWeWork: "1. You send your enquiry with the valve details listed below.\n\n2. We review the application and operating conditions.\n\n3. We confirm the scope, the technical approach and the commercial offer.\n\n4. We deliver the agreed supply or service, coordinating with the approved OEM where required.",
    enquiry: "Valve type, size, pressure class, medium, material, actuator details, quantity, operating conditions and location.",
    enquiryDetails: [
      "Valve type (for example gate, globe, ball, check, butterfly or control valve)",
      "Size and pressure class",
      "Process medium",
      "Body and trim material",
      "Actuator details, if any",
      "Quantity",
      "Operating conditions (pressure and temperature)",
      "Site location"
    ],
    faqs: [
      {
        question: "Does T Triangle Limited supply valves in Nigeria?",
        answer: "Yes. T Triangle Limited procures valves against client approved specifications for facilities in Nigeria."
      },
      {
        question: "Can T Triangle repair or refurbish existing valves?",
        answer: "Yes, within a scope that is assessed and confirmed with the client before work starts."
      },
      {
        question: "Does T Triangle support valve interlocks and actuators?",
        answer: "Yes. Our support covers valve interlocking, sealing and actuator related requirements, in coordination with approved OEMs."
      },
      {
        question: "What information is needed for a valve quotation?",
        answer: "Valve type, size, pressure class, medium, material, actuator details, quantity, operating conditions and location."
      }
    ]
  },
  {
    slug: "fluid-transfer-solutions",
    name: "Fluid Transfer Solutions",
    image: "/images/fluid2.webp",
    detailImages: ["/images/service-photos/fluid1.webp", "/images/service-photos/fluid3.webp"],
    short: "Centrifugal pumps, fluid transfer equipment and pipeline pigging support.",
    headline: "Centrifugal pumps, fluid transfer equipment and pipeline pigging support for oil and gas and industrial operations in Nigeria.",
    intro: "Reliable fluid transfer starts with equipment matched to the duty. The fluid, the flow rate, the pressure and the conditions on site all determine which pump or transfer package will perform safely and consistently. T Triangle Limited supports defined pump and fluid transfer requirements, together with pipeline pigging, within our confirmed scope of supply.",
    pumpRange: [
      {
        title: "Centrifugal Lifting Pumps",
        text: "For lifting and moving fluid from source to the point of use."
      },
      {
        title: "Centrifugal Flooding Pumps",
        text: "For high volume flooding duties."
      },
      {
        title: "Centrifugal Multistage Pumps",
        text: "For duties that need higher head or pressure, using several impellers in series."
      }
    ],
    scope: [
      "Industrial pump supply and sourcing: Pumps sourced and supplied against your stated duty.",
      "Pump rental and service: Rental units and pump servicing, where available, for temporary or short duration needs.",
      "Fluid transfer equipment: Equipment to move process and utility fluids safely between points on your facility.",
      "Pipeline pigging equipment and services: Pigging equipment and services for pipeline operations.",
      "Pipeline cleaning and maintenance support: Support for keeping pipelines clean and in good operating condition."
    ],
    howWeWork: "Tell us your duty and we will confirm the suitable pump from our range.",
    enquiry: "A complete enquiry lets us respond faster and recommend the right equipment the first time.",
    enquiryDetails: [
      "Fluid type",
      "Flow rate",
      "Required head or pressure",
      "Operating temperature",
      "Solids content",
      "Connection sizes and types",
      "Site conditions",
      "Duration of the requirement",
      "Required start date"
    ],
    faqs: [
      {
        question: "What fluid transfer services does T Triangle Limited provide?",
        answer: "We provide industrial pump supply and sourcing, pump rental and service where available, fluid transfer equipment, pipeline pigging equipment and services, and pipeline cleaning and maintenance support."
      },
      {
        question: "What types of pumps does T Triangle Limited offer?",
        answer: "Our range includes centrifugal lifting pumps, centrifugal flooding pumps and centrifugal multistage pumps. Selection depends on your fluid, flow rate, required head or pressure and site conditions."
      },
      {
        question: "Does T Triangle offer pump rental?",
        answer: "Pump rental and service are offered where available. Send us your duty details and required dates and we will confirm availability."
      },
      {
        question: "What information is needed for a pump or pigging quotation?",
        answer: "We need the fluid, flow rate, required head or pressure, temperature, solids content, connections, site conditions, duration and start date."
      }
    ]
  },
  {
    slug: "compressed-air-solutions",
    name: "Compressed Air Solutions",
    image: "/images/Compresd2.webp",
    detailImages: ["/images/service-photos/compresed1.webp", "/images/Compresd2.webp"],
    short: "Compressor supply, sourcing, rental and maintenance support.",
    headline: "Compressed Air Solutions for Industrial Operations",
    intro: "Compressed air powers the tools, instruments and processes that keep industrial facilities running. When supply is unreliable or wrongly sized, production and safety suffer. T Triangle Limited helps operators and contractors get the right compressed air equipment for a defined requirement, through supply, sourcing, rental and maintenance support.",
    scope: [
      "Air compressor supply and sourcing: We supply or source compressors matched to your specification.",
      "Air compressor rental: Rental units are offered for short or long term needs, subject to availability.",
      "Service and maintenance: We service and maintain compressed air equipment within our confirmed capability.",
      "Equipment selection: We match equipment to your pressure, flow, air quality and duty cycle.",
      "Project coordination: We coordinate delivery and support around your project schedule and site requirements."
    ],
    howWeWork: "Every recommendation starts with your operating data. We review your requirement, confirm what we can supply or support, and respond with a clear offer. Where a request falls outside our confirmed capability or current availability, we tell you up front.",
    enquiry: "Please share the pressure and flow, air quality requirement, duty cycle, power supply, site conditions, purchase/rental/service need, rental duration and target delivery date.",
    enquiryDetails: [
      "Required pressure (bar or psi) and flow (m³/min or CFM)",
      "Air quality requirement, including the ISO 8573-1 class if known",
      "Duty cycle (continuous or intermittent)",
      "Available power supply, or whether a diesel driven unit is needed",
      "Site conditions and location",
      "Whether you need purchase, rental or service",
      "Rental duration, where applicable",
      "Target delivery date"
    ],
    faqs: [
      {
        question: "Does T Triangle Limited rent air compressors?",
        answer: "Yes, where units are available. Tell us your pressure, flow, rental duration and location and we will confirm what we can offer."
      },
      {
        question: "Can you maintain compressors we already own?",
        answer: "We provide service and maintenance within our confirmed capability. Send us the make, model and nature of the work and we will confirm whether we can support it."
      },
      {
        question: "How do I choose the right compressor?",
        answer: "The main factors are pressure, flow, air quality and duty cycle. Share these with your site conditions and we will recommend suitable equipment."
      }
    ]
  },
  {
    slug: "bolting-torquing-solutions",
    name: "Bolting & Torquing Solutions",
    image: "/images/bolt4.webp",
    detailImages: ["/images/service-photos/bolt5.webp", "/images/service-photos/bolt2.webp"],
    short: "Bolting and torquing equipment and technical support.",
    headline: "Bolting and Torquing Solutions",
    intro: "A bolted joint is only as reliable as the tools and method used to tighten it. T Triangle Limited supports bolting and torquing requirements across Nigeria's oil and gas, energy and industrial sectors, matching equipment and technical options to the joint, the site conditions and the project schedule.",
    scope: [
      "Bolting and torquing equipment supply: Sourcing and procurement of tools suited to your joint specification.",
      "Alkitronic solutions: Offered where authorised.",
      "Tool selection support: Guidance on the right tool for the bolt size, required torque and available access.",
      "Service and rental: Available only where confirmed for your requirement.",
      "Technical coordination: Support for flange and bolted joint work, from enquiry through delivery."
    ],
    jointSelection: "Every joint has its own bolt size, grade, target load and access limits. Selecting tools against those details helps you reach the specified torque or tension consistently and reduces the risk of leaks, rework and delay.",
    enquiry: "Please send the bolt size and grade, joint or flange details, target torque or tension, access constraints, site location and required delivery date or deadline.",
    enquiryDetails: [
      "Bolt size and grade",
      "Joint or flange details (type, size, rating)",
      "Target torque or tension",
      "Access constraints around the joint",
      "Site location",
      "Required delivery date or deadline"
    ],
    faqs: [
      {
        question: "Does T Triangle supply bolting and torquing equipment in Nigeria?",
        answer: "Yes. We procure bolting and torquing equipment matched to your joint and project requirements."
      },
      {
        question: "Can I rent torque tools from T Triangle?",
        answer: "Rental and service support are offered only where confirmed. Send us your requirement and we will advise what is available."
      },
      {
        question: "What information do you need to recommend a tool?",
        answer: "Bolt size and grade, flange or joint details, target torque or tension, access constraints, location and deadline."
      }
    ]
  },
  {
    slug: "flange-management-services",
    name: "Flange Management Services",
    image: "/images/flange.webp",
    detailImages: ["/images/service-photos/flange2.webp", "/images/flange.webp"],
    short: "Flange facing and cold cutting machines, tools and technical support.",
    headline: "Flange facing and cold cutting machines, tools and technical support for leak free bolted joints.",
    intro: "A bolted joint is only as reliable as its preparation. Damaged or corroded flange faces, poor pipe end preparation and unsuitable tooling are common causes of leaks, rework and lost time during maintenance and shutdowns. T Triangle Limited supports oil and gas and industrial operators in Nigeria with flange facing and cold cutting machines, tools and technical services, matched to the confirmed scope of each job.",
    scope: [
      "Flange facing machines and tools: Equipment for restoring the sealing face of a flange to the required surface finish.",
      "Cold cutting machines and tools: Equipment for cutting and preparing pipe without heat or flame, suited to areas where hot work is restricted.",
      "Equipment sourcing and application review: We review your flange size, rating, material and access constraints, then identify suitable equipment.",
      "Maintenance, shutdown and project support: Support planned around your work window, whether routine maintenance, a turnaround or a new project.",
      "Coordination with bolting and torquing: Flange preparation aligned with bolting and torquing so the joint is closed correctly the first time."
    ],
    flangeCondition: "The gasket seals against the flange face. Scratches, pitting, corrosion or an incorrect surface finish on that face can prevent a proper seal, even when the bolts are tightened correctly. Addressing face condition before assembly reduces the risk of leaks at start up and avoids repeat work.",
    enquiry: "Please include the flange size and pressure rating, flange material, scope of work, access conditions, required surface finish and tolerance, site location and timeline.",
    enquiryDetails: [
      "Flange size and pressure rating",
      "Flange material",
      "Scope of work",
      "Access conditions at the work location",
      "Required surface finish and tolerance",
      "Site location",
      "Timeline"
    ],
    faqs: [
      {
        question: "What is flange management?",
        answer: "Flange management is the controlled preparation, assembly and tightening of bolted flange joints so that they seal reliably. It covers flange face condition, correct tooling, and bolting and torquing."
      },
      {
        question: "What is flange facing?",
        answer: "Flange facing is the machining of a flange sealing face to remove damage and restore the surface finish the gasket needs to seal."
      },
      {
        question: "What is cold cutting?",
        answer: "Cold cutting is a method of cutting pipe without heat or flame. It is used where hot work is restricted or not permitted."
      },
      {
        question: "What information do you need to quote?",
        answer: "Flange size and rating, material, work scope, access, required finish and tolerance, location and timeline."
      }
    ]
  },
  {
    slug: "pressure-test-solutions",
    name: "Pressure Test Solutions",
    image: "/images/PressureTest.webp",
    detailImages: ["/images/service-photos/pressure2.webp", "/images/service-photos/pressure3.webp"],
    short: "Planned, documented pressure testing support.",
    headline: "Pressure Test Solutions",
    intro: "Pressure testing confirms that equipment, piping or a complete system can safely hold its design pressure without leaking. It is carried out before a system enters service, and again after maintenance, repair or modification.\n\nT Triangle Limited supports operators, EPC contractors and maintenance teams in Nigeria's oil and gas and industrial sectors with planned, properly documented pressure tests. The right method depends on the system design, the test medium, the governing code or procedure, and the conditions on site, so every job starts with a review of your requirements.",
    scope: [
      "Scope and procedure review: We review the requested test scope and procedure before work is planned.",
      "Test equipment: We provide pressure test equipment where available.",
      "Coordination: We coordinate pressure requirements, connections and logistics to site.",
      "Joint planning: We plan the work with your engineering and safety teams.",
      "Documentation: We provide test records and documentation where included in the agreed scope."
    ],
    testRequirements: [
      "Before new equipment or piping is put into service",
      "After maintenance, repair or modification",
      "Where a code, procedure or client specification calls for proof of integrity"
    ],
    enquiry: "Please send the system or equipment details, test pressure and medium, volume, temperature, code or procedure, connections, location and documentation requirements.",
    enquiryDetails: [
      "System or equipment to be tested",
      "Test pressure",
      "Test medium",
      "Volume",
      "Temperature",
      "Applicable code or procedure",
      "Connection type and size",
      "Location",
      "Documentation requirements"
    ]
  },
  {
    slug: "touchpoint-engineering-access-creation",
    name: "Touchpoint Engineering & Access Creation (CUPS Remediation)",
    image: "/images/touch6.webp",
    detailImages: ["/images/service-photos/touch4.webp", "/images/service-photos/touch5.webp"],
    short: "CUPS remediation and touchpoint access creation support with Ovolifts.",
    headline: "Touchpoint Engineering and Access Creation for CUPS Remediation, by Ovolifts",
    intro: "Corrosion under pipe supports (CUPS) is one of the hardest integrity threats to inspect, because the damage sits exactly where the pipe rests on its support. T Triangle Limited works with Ovolifts, to help operators in Nigeria gain safe access to pipe touchpoints so they can be inspected, cleaned, coated and protected.",
    touchpointAccess: "Touchpoint access creation means lifting a pipe clear of its support so the contact area can be inspected and remediated. Ovolifts pipe rack jacks are hydraulic and remotely operated, so personnel stay at a distance from the line during the lift. The jacks are designed to lift from supports of any size or shape, and several lines across several supports can be raised in one coordinated operation.",
    scope: [
      "Initial review of the access or remediation challenge",
      "Site survey and technical requirement review",
      "Lift engineering, planning and scope definition with Ovolifts",
      "Supply or rental of lifting equipment where the approved method applies",
      "Coordination with operations, maintenance, integrity and HSE teams"
    ],
    touchpointBenefits: [
      "Lines can remain in service during the lift, subject to site assessment and operator approval",
      "No cranes are needed, which reduces footprint, cost and lifting hazards",
      "Remote hydraulic operation keeps people away from the line",
      "A static support mode holds the pipe as a temporary support, so work is not done under a suspended load",
      "Touchpoint programmes can move from reactive repair to planned prevention, helping to defer shutdowns and turnarounds"
    ],
    touchpointApplications: "Pipe racks in refineries, gas plants, LNG and petrochemical facilities, tank farms, marine terminals, flare lines and other process piping where touchpoints cannot be reached by conventional means.",
    enquiry: "Asset and line details (size, service, operating pressure and temperature), the access challenge, location, photos or drawings, support type, operating status, known hazards, desired outcome and schedule.",
    enquiryDetails: [
      "Asset and line details",
      "Line size",
      "Service",
      "Operating pressure",
      "Operating temperature",
      "Access challenge",
      "Location",
      "Photos or drawings",
      "Support type",
      "Operating status",
      "Known hazards",
      "Desired outcome",
      "Schedule"
    ],
    faqs: [
      {
        question: "What is CUPS?",
        answer: "CUPS stands for corrosion under pipe supports. Moisture and debris collect where the pipe meets its support, the coating breaks down, and corrosion develops out of sight."
      },
      {
        question: "Can touchpoints be inspected without shutting the line down?",
        answer: "In many cases, yes. Ovolifts equipment is designed to lift live piping from its supports. Each lift is engineered and must be approved by the asset owner before work starts."
      },
      {
        question: "Is a crane required?",
        answer: "No. The jacks work from the pipe support itself."
      },
      {
        question: "What information do you need to assess a job?",
        answer: "Please provide the details in the enquiry checklist below."
      }
    ]
  },
  {
    slug: "safe-isolation-solutions",
    name: "Safe Isolation Solutions",
    image: "/images/safe5.webp",
    detailImages: ["/images/service-photos/safe3.webp", "/images/service-photos/safe4.webp"],
    short: "Specialist isolation technologies for controlled maintenance and operations.",
    headline: "Safe Isolation Solutions in Nigeria",
    intro: "Safe isolation protects people, plant and the environment whenever equipment must be opened for maintenance, inspection, repair or modification. T Triangle Limited helps operators in Nigeria select and deliver the right isolation method for each job, including methods that allow work to proceed while the rest of the system stays in service.\n\nThere is no single answer for every job. The right solution depends on the process fluid, pressure and temperature, the isolation philosophy of the operator, the risk assessment and the approved procedures.",
    isolationCases: [
      "An isolation valve is passing and cannot provide a reliable barrier",
      "There is no valve available at the point where isolation is required",
      "A valve, pipe section or flanged component must be replaced and a shutdown is costly",
      "A tie in or modification is needed on a live system",
      "Draining, venting or flaring the full system would be unsafe, slow or wasteful"
    ],
    isolationTechnologies: [
      {
        title: "Safe Isolation of passing valves",
        text: "The DBB SAVER from our partner Valvetight is designed to stop leakage through a double block and bleed arrangement or a single ball, gate or plug valve, so work can be carried out safely downstream. It is used on gas, liquefied gas and liquid systems, onshore, subsea, and offshore."
      },
      {
        title: "Pipeline isolation, line stopping and hot tapping",
        text: "Where no valve exists, or where only one section of a line needs to be worked on, plugging tools such as the Tecno Plug and BISEP from STATS Group create a leak tight barrier inside the pipe. The isolation is tested before work starts and monitored until the job is complete, while the rest of the line remains pressurised. Typical uses are valve replacement, tie ins, repairs and decommissioning."
      },
      {
        title: "Live isolation at flanged joints",
        text: "The AOGV (Add On Gate Valve) from Izomax is a temporary mechanical tool that inserts a spade into an existing flange connection while the system is live. Once the work is complete the tool is removed and the flange is restored with a new gasket and bolting. It suits valve replacement, tie ins and urgent repairs without hot work or permanent plant modification."
      }
    ],
    howWeWork: "1. Review of the scope, process conditions and your isolation standard\n\n2. Selection of a suitable method with the technology owner\n\n3. Support for the risk assessment, method statement and procedure approval\n\n4. Mobilisation, logistics and on site coordination in Nigeria\n\n5. Close out documentation after the isolation is removed",
    scope: [
      "Scope, process conditions and isolation standard review",
      "Method selection with the technology owner",
      "Risk assessment and procedure support",
      "Mobilisation, logistics and on site coordination",
      "Close out documentation"
    ],
    enquiry: "Please provide the fluid, pressure, temperature, line size, access, isolation challenge and isolation philosophy.",
    faqs: [
      {
        question: "What is safe isolation?",
        answer: "Safe isolation is the proven separation of equipment from sources of pressure, fluid or energy so that it can be opened and worked on without harm to people, plant or the environment."
      },
      {
        question: "Can a passing valve be isolated without a shutdown?",
        answer: "In many cases yes. Purpose built tools can secure a barrier behind a leaking valve, subject to the process conditions, a risk assessment and the approval of the operator."
      },
      {
        question: "How do you isolate a pipeline where there is no valve?",
        answer: "A plugging tool can be placed inside the pipe, either travelling through the line or inserted through a hot tap fitting, to form a temporary tested barrier at the required location."
      },
      {
        question: "Which method is right for my plant?",
        answer: "That depends on the fluid, pressure, temperature, line size, access and your isolation philosophy. Send us the details and we will recommend an option for your review."
      }
    ]
  },
  {
    slug: "equipment-rental",
    name: "Equipment Rental Services",
    image: "/images/service-photos/industrial.webp",
    detailImages: ["/images/service-photos/industrial.webp", "/images/service-photos/fluid1.webp"],
    short: "Temporary equipment rental options coordinated to your application and work schedule.",
    headline: "Equipment rental services in Nigeria: compressors, test units, pumps and tooling, ready for site",
    intro: "T Triangle Limited rents out a maintained fleet of air compressors, hydrostatic test units, pump spreads, torque tools and water jetting units for shutdowns, commissioning campaigns and emergency response. Every unit is delivered from Lagos or Port Harcourt, on its own or with trained operators.",
    rentalProblemRows: [
      ["Equipment is bought for one campaign", "Capital is tied up in a unit that then sits idle and still needs maintenance"],
      ["A hired unit arrives without certification or records", "It is turned back at the gate or fails the site inspection"],
      ["The unit has no lifting frame or weight plate", "Lifting and offshore mobilisation are delayed"],
      ["Equipment arrives without a competent operator", "The crew loses time, or the unit is run outside its limits"],
      ["A breakdown with no backup", "The shutdown or test programme overruns"]
    ],
    rentalBenefitRows: [
      ["T Triangle asset tag on every unit", "Each unit is traceable to its maintenance record"],
      ["Tare and gross weight plate", "Lifting can be planned before the unit arrives"],
      ["Certified lifting frame", "Units are ready for crane handling and for offshore and site mobilisation"],
      ["Maintenance records and certification", "The paperwork travels with the unit"],
      ["Dry hire or with operators", "Use your own crew, or have our trained operators run the unit"],
      ["Daily, weekly or campaign terms", "Pay for the period the job needs"],
      ["Delivery from Lagos or the Port Harcourt yard", "Short mobilisation to sites in the Lagos area and the Niger Delta"]
    ],
    rentalEquipment: [
      ["Air compressors", "Atlas Copco XRYS 577 high pressure diesel compressor", "Instrument and plant air, nitrogen generation support, blasting, pneumatic tooling"],
      ["Air compressors", "Atlas Copco XAHS 186 portable diesel compressor", "Plant and utility air, blasting, pneumatic tools and air driven test pumps"],
      ["Hydrostatic test units", "Hydratron DHDA66 air driven high pressure test unit", "Calibrated pressure testing of pipelines, spools and vessels"],
      ["Hydrostatic test units", "Hydratron DHDA118 air driven high pressure test unit", "Calibrated pressure testing of pipelines, spools and vessels"],
      ["Test recording", "Barton chart recorders", "A recorded pressure chart for each test"],
      ["Pump spreads", "Diesel pump unit TTL FP 001 (tare weight 1,728 kg)", "Dewatering, flooding, flushing, fluid transfer and mud pumping"],
      ["Pump spreads", "Diesel pump unit TTL LP 002 (tare weight 1,360 kg)", "Dewatering, flooding, flushing, fluid transfer and mud pumping"],
      ["Pump spreads", "Peerless and Sykes pump sets", "Pump spreads sized and manifolded to the flow and head of the job"],
      ["Torque and bolting", "alkitronic torque tools and controlled bolting equipment", "Flange management, controlled bolting and joint tightening, with trained technicians"],
      ["Water jetting", "Ultra high pressure water jetting units, up to 3,000 bar", "Surface preparation, heat exchanger and pipe cleaning, tank cleaning and cold cutting, with operators"],
      ["Spill response and safety", "Oil spill response equipment, Tier 1 and Tier 2", "Standby and response cover for marine and site operations"],
      ["Spill response and safety", "Safety equipment and PPE", "Site and shutdown support"]
    ],
    rentalHow: [
      "Share the requirement. Tell us the equipment type, capacity or specification, quantity, start date, duration and site.",
      "We review it. Our team checks the duty, the site conditions and the availability of the unit for your dates.",
      "Options and terms are confirmed. You receive the unit details, the rental period, the rate basis and whether operators are included.",
      "Delivery and handover. The unit is delivered from Lagos or Port Harcourt with its records, and handed over at site.",
      "Support during the rental. Our operators run the unit where you have asked for them, and we stay on call for the rental period.",
      "Collection. At the end of the period the unit is collected and checked back into the fleet."
    ],
    rentalSend: [
      "Equipment type and the duty it must meet, such as pressure, flow, head or torque",
      "Quantity",
      "Start date and rental period",
      "Site location and access, onshore or offshore",
      "Whether you need operators or technicians",
      "Any delivery, lifting or certification requirements of the site"
    ],
    rentalApplications: [
      ["Shutdowns and turnarounds", "Air compressors, torque and bolting tools, water jetting units"],
      ["Pre commissioning and commissioning", "Hydrostatic test units, chart recorders, compressors, pump spreads"],
      ["Pipeline flooding, cleaning and gauging", "Pump spreads, compressors"],
      ["Hydrostatic and leak testing", "Test units, chart recorders, compressors"],
      ["Dewatering, flushing and fluid transfer", "Diesel pump units and pump sets"],
      ["Heat exchanger, pipe and tank cleaning", "Water jetting units"],
      ["Emergency response", "Pump spreads, compressors, oil spill response equipment"]
    ],
    rentalReasons: [
      ["A fleet our own crews depend on", "The same units support T Triangle's process and pipeline services"],
      ["Operators who know the equipment", "Units can be supplied with trained operators and technicians"],
      ["Two delivery points", "Lagos workshop and Port Harcourt yard"],
      ["Certified management systems", "ISO 9001, ISO 14001 and ISO 45001"],
      ["A Nigerian company", "100% Nigerian owned, NCDMB registered, and a registered vendor on NipeX, with Nigeria LNG and with Shell Nigeria"],
      ["One accountable contact", "The requirement, the delivery and the handover are handled by one team"]
    ],
    scope: [],
    howWeWork: "",
    enquiry: "",
    enquiryDetails: [],
    faqs: [
      {
        question: "What equipment is available for rental?",
        answer: "Availability depends on the equipment type, specification, location and rental period. Share your requirement so suitable options can be checked."
      },
      {
        question: "Can I request equipment for a short-term job?",
        answer: "Yes. Include the expected dates and duration so availability and logistics can be confirmed for your requirement."
      },
      {
        question: "What information should I provide?",
        answer: "Provide the equipment duty, specification, quantity, rental dates, location and any delivery or site access requirements."
      }
    ]
  }
];
const featuredProjects = [
  {
    title: "Safe isolation without a shutdown at Nigeria LNG",
    image: "/images/service-photos/safe1.webp",
    imageAlt: "T Triangle technicians setting up DBB Saver safe isolation equipment at Nigeria LNG",
    client: "Nigeria LNG Limited",
    location: "GTS24 slug catcher, Bonny Island",
    period: "2026, ongoing",
    service: "Safe Isolation Solutions",
    serviceSlug: "safe-isolation-solutions",
    need: "A damaged 30 inch flange on the GTS24 slug catcher had to be repaired. Work of this kind normally calls for a shutdown.",
    did: "We isolated the work area with the Valvetight DBB Saver, which proves a positive isolation behind a passing valve, and prepared the DBB Saver hook up schematic for an NLNG pig trap.",
    outcome: "The isolation removed the need for a shutdown, so the repair could go ahead while the plant kept running."
  },
  {
    title: "Valve interlock systems for NLNG Train 7",
    image: "/images/service-photos/Valve-Intrelock.webp",
    imageAlt: "Alcatraz valve interlock fitted to a valve on the NLNG Train 7 Project",
    client: "Saipem Contracting Nigeria and Daewoo",
    location: "NLNG Train 7 Project, Bonny Island",
    period: "2025 to 2026",
    service: "Process Safety and Interlocks",
    serviceSlug: "safe-isolation-solutions",
    need: "A new LNG train needs its critical valves operated in a fixed, safe sequence from the first day of operation.",
    did: "We surveyed 442 valve topworks on site, took precision measurements and valve data, and supplied Alcatraz valve interlock systems and single key locks with full documentation.",
    outcome: "The site survey is complete and the supply of interlocks and single key locks is at an advanced stage."
  },
  {
    title: "Export line touchpoint remediation on the Bonga FPSO",
    image: "/images/service-photos/Bongo.webp",
    imageAlt: "T Triangle crew on the Bonga FPSO deck during the export line touchpoint campaign",
    client: "Shell Nigeria Exploration and Production Company (SNEPCo)",
    location: "Bonga FPSO, offshore Nigeria",
    period: "2025 to 2026, ongoing",
    service: "Asset Integrity and Engineered Access",
    serviceSlug: "touchpoint-engineering-access-creation",
    need: "Corrosion develops where a pipe rests on its support. On a live export line the touchpoint cannot be inspected or repaired until the pipe is lifted clear.",
    did: "We surveyed the touchpoints on the 20 inch and 36 inch export lines, developed the isometrics, and used Ovolifts jacking systems to create engineered access for corrosion remediation.",
    outcome: "Touchpoints on both export lines are being remediated while the lines stay in service."
  },
  {
    title: "Valve and equipment supply to the Bonga FPSO",
    image: "/images/service-photos/Bongofspo.webp",
    imageAlt: "Actuated valves prepared for delivery to the Bonga FPSO",
    client: "Shell Nigeria Exploration and Production Company (SNEPCo)",
    location: "Bonga FPSO, offshore Nigeria",
    period: "2019 to 2026, ongoing",
    service: "Valve Supply and Procurement",
    serviceSlug: "valve-optimisation-solutions",
    need: "An FPSO needs the right valves and spares on board before each maintenance window, built to the original specification.",
    did: "We have supplied valves worth more than USD 3 million, including customised three way ball valves and hydraulically actuated ball valves from Energy Valves for the 2022 turnaround. We also fabricated and supplied three 20 foot reefer containers, and supplied Weatherford pumps and spares.",
    outcome: "A supply relationship that has run since 2019."
  },
  {
    title: "Fabrication and hot dip galvanising for NLNG Train 7",
    image: "/images/service-photos/Gavinising.webp",
    imageAlt: "Fabrication and site installation works for the NLNG Train 7 Project",
    client: "Daewoo",
    location: "NLNG Train 7 Project, Bonny Island",
    period: "2021 to 2025",
    service: "Fabrication and Galvanising",
    serviceSlug: "flange-management-services",
    need: "Civil works on a project of this size depend on a steady flow of fabricated steel and site materials.",
    did: "We fabricated and hot dip galvanised insert plates with anchor hooks for slabs, walls and construction joints, fabricated and installed the project fence, and supplied steel plates, cables, tools and consumables.",
    outcome: "Fabricated steel and materials supplied to the Train 7 construction site from 2021 to 2025."
  },
  {
    title: "Solenoid interlocks for the Port Harcourt Refinery rehabilitation",
    image: "/images/service-photos/valve3.webp",
    imageAlt: "Alcatraz solenoid interlock supplied for the Port Harcourt Refinery rehabilitation",
    client: "Tecnimont Nigeria",
    location: "Port Harcourt Refining Company, Port Harcourt",
    period: "2023",
    service: "Process Safety and Interlocks",
    serviceSlug: "safe-isolation-solutions",
    need: "A refinery being brought back into service needs its valve operations tied to the control system, so that a valve can move only when the process allows it.",
    did: "We supplied 147 Alcatraz solenoid interlocks in two lots, of 107 and 40 units.",
    outcome: "Interlocked valve operation delivered for the rehabilitation project."
  }
];
const projectGroups = [
  {
    title: "Process safety, valves and interlocks",
    projects: [
      ["AKK gas pipeline pig traps", "AKK Project", "2023", "Supplied and installed Alcatraz interlocks with sequence control units on 5 pig trap systems"],
      ["Butterfly valve repair", "Flour Mills of Nigeria", "2026", "Repaired and calibrated 20 butterfly valves"],
      ["Valve supply", "Shell companies in Nigeria", "2023 to 2025", "Supplied ball, check, butterfly and control valves, with valve spares"]
    ]
  },
  {
    title: "Asset integrity, inspection and emissions",
    projects: [
      ["Usan FPSO pipe support campaign", "ExxonMobil", "2025", "Supplied Ovolifts jacks, with training"],
      ["LNG pump column and storage tank inspection", "Nigeria LNG", "2026", "Boroscopic inspection"],
      ["Oben Gas Plant", "Seplat Energy", "2021 to 2023", "Fugitive emission inspection, flare measurement, leak detection and repair"],
      ["Amukpe Gas Plant", "Seplat Energy", "2023", "Leak detection and repair, with calibration and on site training on the PHX42 analyser"],
      ["OML 13 and BFS II projects", "EPC contractors", "2022 to 2023", "Blasting and painting of pipes, separator vessels and structures"]
    ]
  },
  {
    title: "Fabrication, construction and offshore support",
    projects: [
      ["Sapele gas scrubber and heating mechanism", "Inez Global", "2022", "Front end and detailed engineering design, construction, installation and commissioning"],
      ["Agbada closed drain skid", "SPDC, through Hazcon", "2019", "Drawing review, shop and weld map drawings, procurement, MPI testing, blasting and painting, on skid instrumentation, factory acceptance test and load out"],
      ["Ewo field support", "GHL and Marine Platforms", "2022 to 2023", "Procurement, fabrication and installation support on board the Normand Sirius"],
      ["Brawal Onne", "Century Energy and Marine Platforms", "2022", "Fabrication and installation support on board the Boka Pegasus, with ROV and winch mobilisation"],
      ["Bonga engineering support", "SNEPCo, through Marine Platforms", "2019", "Fabricated a riser recovery frame, padeyes, drip trays, diving LARS grillages and a hang off frame"],
      ["Akpo light well intervention", "Total, through Marine Platforms", "2019", "Fabricated moonpool grillages, a coiled tubing deployment frame and an ROV tooling basket refurbishment"],
      ["Helipad", "Elcrest E&P", "2023", "Engineering design and construction"],
      ["Insulated equipment container", "Daystar Power", "2025", "Built a 40 foot insulated container with 60 minute fire rated Rockwool panels and a raised floor"]
    ]
  },
  {
    title: "Power, instrumentation and specialist supply",
    projects: [
      ["Imo River AGG station, OML 11", "NNPC E&P Limited", "2024", "Supplied and installed 250 UPS batteries"],
      ["Oloma flow station, Bonny, OML 11", "NNPC E&P Limited", "2024", "Supplied, installed and modified a UPS system with 50 batteries"],
      ["Pressure reduction and metering station", "Shell Nigeria Gas", "2024 to 2025", "Supplied and hot swap installed 63 UPS batteries"],
      ["250 kWp solar power system", "SPIE", "2023", "Installation and commissioning support"],
      ["50 kVA solar power system", "Accentgate", "2024", "Supply and installation"],
      ["Analyser equipment and spares", "Nigeria LNG", "2022 to 2026", "Supplied Teledyne analysers, detectors and spares"]
    ]
  }
];
featuredProjects.map((project) => ({
  slug: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  category: project.service,
  title: project.title,
  image: project.image,
  imageAlt: project.imageAlt,
  summary: project.outcome
}));
const partners = [
  {
    name: "OVOLIFTS",
    slug: "ovolifts",
    image: "/images/oems1.webp",
    short: "Lifting solutions for industrial and operational requirements.",
    detail: "For lifting enquiries, the equipment choice depends on the load, lift height, duty cycle, site conditions and applicable safety requirements. T Triangle can help frame these details and coordinate a discussion about relevant OVOLIFTS options."
  },
  {
    name: "Valvetight",
    slug: "valvetight",
    image: "/images/oems3.webp",
    short: "Monitored vacuum isolation for safe work behind passing valves.",
    detail: "Valvetight DBB Saver technology creates, maintains, controls and monitors a vacuum in the bleed volume behind passing valves. T Triangle delivers the isolation review, hook up design, trained crew and completed bolting work in Nigeria."
  },
  {
    name: "Alcatraz Interlocks",
    slug: "alcatraz",
    image: "/images/oems19.webp",
    short: "Mechanical, electro-mechanical and digital valve sequence control.",
    detail: "Alcatraz Interlocks turn safety-critical valve procedures into keyed sequences that cannot be operated out of order. T Triangle supplies, surveys, installs and supports these systems across Nigeria and Namibia."
  },
  {
    name: "Izomax",
    slug: "izomax",
    image: "/images/oem24.webp",
    short: "Positive isolation at a live flange without a shutdown.",
    detail: "T Triangle Limited works with Izomax to deliver AOGV Add On Gate Valve isolations in Nigeria. The technology fits around an existing flange joint and inserts a mechanical spade, creating positive isolation without hot work or a permanent change."
  },
  {
    name: "DKME",
    slug: "dkme",
    image: "/images/oem25.webp",
    short: "Code-certified heat exchangers, pressure vessels and process equipment.",
    detail: "T Triangle Limited works with DKME of Korea to support Nigerian operators with shell and tube heat exchangers, replacement tube bundles, pressure vessels, reactors, columns and boilers."
  },
  {
    name: "Modec",
    slug: "modec",
    image: "/images/oems2.webp",
    short: "Portable valve actuators for safer, faster valve operation.",
    detail: "Modec is a French manufacturer of portable valve actuators and pneumatic motors. T Triangle Limited supplies and supports the range in Nigeria with the correct adaptors, torque settings, demonstrations and field support."
  }
];
const additionalPartnerLogos = Array.from({ length: 19 }, (_, index) => {
  const logoNumber = index + 7;
  const imagePrefix = logoNumber >= 24 ? "oem" : "oems";
  return {
    image: `/images/${imagePrefix}${logoNumber}.webp`,
    alt: `Additional OEM and technology partner logo ${index + 1}`
  };
});
const markets = ["Oil & Gas", "Energy & Power", "Industrial & Manufacturing", "Marine & Offshore", "Construction & Process Industries"];
const why = [
  ["Application-led support", "We understand the requirement, operating conditions and intended outcome first."],
  ["Equipment & technical coordination", "We help identify suitable products, equipment and specialist options."],
  ["Safety-conscious delivery", "We consider work scope, site requirements and technical documentation."],
  ["Relevant technical partnerships", "We work with approved OEMs and technology partners where applicable."],
  ["Clear communication", "Sharing specifications and progressing an enquiry is straightforward."]
];
const insightCategories = [
  "Maintenance & Reliability",
  "Technology Explained",
  "Project Insights",
  "Technical Articles"
];
const insights = [
  {
    slug: "signs-an-industrial-valve-needs-attention",
    title: "Five signs an industrial valve needs attention",
    cat: "Maintenance & Reliability",
    excerpt: "Leakage, changing response and unusual noise can all point to a valve issue. Learn what to observe before planning the next step.",
    readingTime: "5 min read",
    image: "/images/service-photos/valve1.webp",
    imageAlt: "Industrial valve equipment",
    featured: true,
    sections: [
      {
        heading: "Look for changes, not just failures",
        paragraphs: [
          "A valve can show warning signs well before it stops working. External leakage, a change in control response, unusual vibration or noise, corrosion, and a rising actuator effort are all reasons to take a closer look.",
          "A single symptom does not identify the cause. The same change can come from the valve, actuator, instrument signal, process conditions or connected piping."
        ]
      },
      {
        heading: "Put the observation in context",
        paragraphs: [
          "Record when the issue occurs, the valve position, process conditions and any recent maintenance or operating changes. Compare the behaviour with available trends and equipment records.",
          "Do not adjust or inspect equipment in service unless the approved operating procedure allows it. Isolation, access and inspection should follow site safety requirements."
        ]
      },
      {
        heading: "Turn observations into a maintenance plan",
        paragraphs: [
          "Clear observations help maintenance teams decide whether to monitor, inspect, repair or replace a valve. Include the valve tag, service, symptom, frequency and any supporting photographs or instrument data in the work request."
        ]
      }
    ],
    takeaways: [
      "Record symptoms with time and process context.",
      "Check actuator, controls and piping as well as the valve.",
      "Follow approved site procedures before intervention."
    ]
  },
  {
    slug: "preparing-for-a-planned-shutdown",
    title: "Preparing for a planned shutdown",
    cat: "Project Insights",
    excerpt: "A practical shutdown starts with a clear work scope, realistic priorities and early coordination of people, equipment and site requirements.",
    readingTime: "6 min read",
    image: "/images/service-photos/industrial.webp",
    imageAlt: "Industrial maintenance work area",
    sections: [
      {
        heading: "Define the work before the window",
        paragraphs: [
          "Collect equipment lists, inspection findings, maintenance requests and known defects early. Turn them into work packs that describe the task, required resources, tools, parts, access and acceptance criteria.",
          "Separate critical work from tasks that can safely be deferred. A prioritised scope helps teams protect the shutdown window when conditions change."
        ]
      },
      {
        heading: "Coordinate constraints and dependencies",
        paragraphs: [
          "Review long-lead parts, specialist support, lifting or access needs, permits and isolation requirements. Identify which tasks depend on other work being completed first and share those dependencies with the planning team.",
          "Confirm responsibilities and communication routes across operations, maintenance, contractors and suppliers before work begins."
        ]
      },
      {
        heading: "Plan for a controlled return to service",
        paragraphs: [
          "Include inspection, testing, documentation and handover in the schedule—not only repair activities. The required checks and sign-offs should be agreed with the responsible site team and applicable procedures."
        ]
      }
    ],
    takeaways: [
      "Build work packs around scope, resources and acceptance criteria.",
      "Resolve access, parts and specialist-support needs early.",
      "Schedule testing and handover as part of the shutdown plan."
    ]
  },
  {
    slug: "what-is-pipeline-pigging",
    title: "What is pipeline pigging?",
    cat: "Technology Explained",
    excerpt: "Pipeline pigs can support cleaning, product separation and inspection. The right tool depends on the line, the task and the operating conditions.",
    readingTime: "5 min read",
    image: "/images/service-photos/fluid1.webp",
    imageAlt: "Pipeline and fluid transfer equipment",
    sections: [
      {
        heading: "A tool that travels through the line",
        paragraphs: [
          "A pipeline pig is a device introduced into a pipeline and moved by the flow or another approved method. Depending on its design and the job, it may remove deposits, separate batches, displace product or collect inspection data.",
          "Pigging is not suitable for every line. Internal restrictions, bends, valves, branches, changes in diameter and the condition of the line all affect whether a tool can pass safely."
        ]
      },
      {
        heading: "Match the pig to the purpose",
        paragraphs: [
          "Cleaning, batching and inspection have different requirements. Tool type, materials, sealing elements and instrumentation should be selected for the pipeline geometry, transported product, pressure and temperature limits, and the intended result."
        ]
      },
      {
        heading: "Plan the complete operation",
        paragraphs: [
          "A pigging plan considers launch and receive facilities, line isolation, communication, monitoring, product handling and contingency arrangements. Use the site-approved procedure and specialist assessment for the specific line."
        ]
      }
    ],
    takeaways: [
      "Start with the objective: clean, separate, displace or inspect.",
      "Check line geometry and operating limits before tool selection.",
      "Plan launch, receipt, monitoring and contingencies together."
    ]
  },
  {
    slug: "why-flange-leaks-occur",
    title: "Why flange leaks occur",
    cat: "Technical Articles",
    excerpt: "Flange leakage can involve gasket condition, joint assembly, alignment or operating changes. Treat the cause—not just the visible leak.",
    readingTime: "6 min read",
    image: "/images/service-photos/flange2.webp",
    imageAlt: "Industrial flange and pipework",
    sections: [
      {
        heading: "The joint has to work as a system",
        paragraphs: [
          "A flanged joint depends on compatible components assembled in a controlled way. Gasket selection, flange-face condition, alignment, fastener condition and the applied bolt load all influence sealing performance.",
          "Temperature or pressure changes, vibration, corrosion and pipe movement can also affect a joint during service."
        ]
      },
      {
        heading: "Investigate before re-tightening",
        paragraphs: [
          "A visible leak does not reveal the underlying cause. Re-tightening a pressurised joint without an approved procedure can create additional risk and may damage the joint or expose personnel to the process fluid.",
          "Follow site leak-response and isolation procedures. Record the service, joint details, operating conditions and any recent assembly or maintenance work for a planned assessment."
        ]
      },
      {
        heading: "Improve reliability at reassembly",
        paragraphs: [
          "When the joint is safely available for work, inspect the flange faces and fasteners, confirm component compatibility and use an approved assembly method. Documenting materials, method and inspection results supports future troubleshooting."
        ]
      }
    ],
    takeaways: [
      "Consider gasket, flange faces, alignment and bolting together.",
      "Do not treat re-tightening as a universal leak fix.",
      "Use approved isolation and assembly procedures."
    ]
  },
  {
    slug: "when-controlled-bolting-is-used",
    title: "When is controlled bolting used?",
    cat: "Technology Explained",
    excerpt: "Controlled bolting methods help achieve a specified joint load where accuracy, repeatability or access make conventional tightening unsuitable.",
    readingTime: "5 min read",
    image: "/images/service-photos/bolt1.webp",
    imageAlt: "Industrial bolting and torquing equipment",
    sections: [
      {
        heading: "When repeatability matters",
        paragraphs: [
          "Controlled bolting may be considered for critical joints, large fasteners, limited access or applications where a defined and repeatable assembly method is required.",
          "Torque tools, hydraulic tensioners and other methods each have different operating principles and constraints. The choice should reflect the joint design and approved engineering requirements."
        ]
      },
      {
        heading: "What the selection depends on",
        paragraphs: [
          "Useful information includes fastener size and grade, joint configuration, target load or torque, lubrication, available access, tool clearance and site conditions. The responsible engineer or procedure should define the required values and sequence."
        ]
      },
      {
        heading: "Control the method as well as the tool",
        paragraphs: [
          "Correct tool condition, calibration status, operator competence, tightening sequence and recording are all part of a controlled bolting activity. Follow the project specification and equipment instructions for the application."
        ]
      }
    ],
    takeaways: [
      "Select the method from the joint requirements, not convenience alone.",
      "Use specified loads, sequences and suitable tools.",
      "Record the method and results for traceability."
    ]
  },
  {
    slug: "preventive-versus-reactive-maintenance",
    title: "Preventive vs reactive maintenance",
    cat: "Maintenance & Reliability",
    excerpt: "Compare planned maintenance with responding after a failure, and see how asset criticality and condition can guide a balanced approach.",
    readingTime: "5 min read",
    image: "/images/service-photos/safe2.webp",
    imageAlt: "Industrial equipment prepared for maintenance",
    sections: [
      {
        heading: "Two different responses to equipment risk",
        paragraphs: [
          "Preventive maintenance is planned before a known failure point or at a defined interval. Reactive maintenance is carried out after a fault or failure has occurred.",
          "Neither approach fits every asset. The consequences of failure, available condition information, maintenance access and the cost of intervention all matter."
        ]
      },
      {
        heading: "Use criticality and evidence",
        paragraphs: [
          "For equipment with significant safety, environmental or operational consequences, a planned inspection or maintenance strategy may reduce exposure to unexpected failure. For low-consequence items, a simpler approach may be appropriate.",
          "Condition monitoring, maintenance history and failure data can help refine task intervals and identify when a plan is no longer effective."
        ]
      },
      {
        heading: "Review the strategy over time",
        paragraphs: [
          "Track recurring faults, downtime, parts use and work-order findings. Use these records to adjust the strategy with the responsible engineering and operations teams."
        ]
      }
    ],
    takeaways: [
      "Choose a strategy based on failure consequences and evidence.",
      "Review maintenance intervals when condition or operating duty changes.",
      "Use work history to improve the plan over time."
    ]
  }
];
export {
  additionalPartnerLogos as a,
  projectGroups as b,
  contact as c,
  insightCategories as d,
  featuredProjects as f,
  insights as i,
  markets as m,
  nav as n,
  partners as p,
  services as s,
  why as w
};
//# sourceMappingURL=site-Cy2F9peH.js.map
