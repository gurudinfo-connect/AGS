// Service catalogue (previously the `services` database table).
// Edit this file to add, change or remove services; keep `slug` unique.
const services = [
  {
    "division": "ATS",
    "title": "Software Development",
    "slug": "software-development",
    "icon": "fa-solid fa-code",
    "image": "images/services/software-development.webp",
    "short": "Web, mobile and enterprise applications.",
    "detailsTop": "AIyyaaR Tech Solutions delivers customized software development services designed to address diverse business requirements. We develop scalable, secure, and reliable applications that align with organizational goals.\n\nOur expertise covers web applications, enterprise software, and business-specific digital solutions. We focus on creating intuitive user interfaces and seamless user experiences. Our development approach emphasizes maintainability, performance, and long-term scalability. We help businesses streamline operations through intelligent software solutions. Our team supports system integration to ensure smooth communication between applications.",
    "detailsBottom": "We follow structured development practices to maintain consistency and quality throughout the project lifecycle. We also provide application enhancements and ongoing maintenance to accommodate evolving business needs. Our objective is to transform business ideas into effective technology solutions that deliver measurable value."
  },
  {
    "division": "ATS",
    "title": "Software Testing",
    "slug": "software-testing",
    "icon": "fa-solid fa-vial-circle-check",
    "image": "images/services/software-testing.webp",
    "short": "Quality assurance, test automation and performance testing.",
    "detailsTop": "We provide comprehensive software testing services to help businesses deliver dependable, high-quality applications. Our testing approach focuses on identifying defects and minimizing risks before software reaches end users.\n\nAIyyaaR Tech Solutions offers functional, regression, integration, API, and performance testing services based on project requirements. Our quality assurance processes help verify that applications meet defined business and technical specifications. We support manual testing as well as test automation to improve testing efficiency and consistency. Our team evaluates application behavior across relevant platforms, browsers, and environments. We help identify usability issues, functional gaps, and performance bottlenecks.",
    "detailsBottom": "We collaborate with development teams to accelerate defect resolution and improve software stability. Our testing practices support quality throughout the software development lifecycle. We aim to help organizations release reliable software while improving user satisfaction and reducing operational risks."
  },
  {
    "division": "ATS",
    "title": "AMS & IT Support",
    "slug": "ams-it-support",
    "icon": "fa-solid fa-headset",
    "image": "images/services/ams-it-support.webp",
    "short": "Incident management, maintenance and production support.",
    "detailsTop": "AIyyaaR Tech Solutions offers Application Management Services (AMS) and IT support to help businesses maintain reliable and efficient technology operations. We support the ongoing maintenance, monitoring, and improvement of business-critical applications.\n\nOur services include incident management, service request handling, and problem management. We help support teams investigate recurring issues and identify underlying causes. Our approach emphasizes timely resolution, effective communication, and minimal disruption to business activities. We assist with application troubleshooting, defect resolution, and production support. Our teams can work within agreed service-level agreements and escalation procedures.",
    "detailsBottom": "We support application performance monitoring and continuous operational improvement according to client requirements. We also help maintain technical documentation and knowledge resources for consistent support delivery. Our objective is to improve application availability, operational stability, and the overall efficiency of IT services."
  },
  {
    "division": "ATS",
    "title": "AI & Data Analytics",
    "slug": "ai-data-analytics",
    "icon": "fa-solid fa-brain",
    "image": "images/services/ai-data-analytics.webp",
    "short": "AI, intelligent automation and business insights.",
    "detailsTop": "We help organizations leverage artificial intelligence and data analytics to make informed business decisions. We transform available business data into meaningful insights that support strategic planning and operational improvement. Our services include data analysis, business intelligence, dashboard development, and reporting solutions.\n\nAIyyaaR Tech Solutions help businesses identify trends, patterns, and opportunities hidden within their data. We explore AI-powered applications that can improve productivity and support intelligent decision-making. Our solutions can help automate repetitive processes and reduce manual effort. We focus on presenting complex information through clear and actionable visualizations.",
    "detailsBottom": "We support data-driven process improvements aligned with organizational objectives. Our approach considers data quality, practical business needs, and the suitability of each technology. We aim to help businesses improve efficiency, uncover opportunities, and create sustainable value through intelligent use of data."
  },
  {
    "division": "ATS",
    "title": "Cloud & DevOps",
    "slug": "cloud-devops",
    "icon": "fa-solid fa-cloud",
    "image": "images/services/cloud-devops.webp",
    "short": "Cloud infrastructure, deployment and automation.",
    "detailsTop": "AIyyaaR Tech Solutions provides cloud and DevOps services to help organizations modernize infrastructure and streamline software delivery. We support cloud adoption, migration planning, and infrastructure management based on business requirements.\n\nOur services include deployment automation, continuous integration, and continuous delivery pipeline implementation. We help teams improve collaboration between development and operations functions. Our approach focuses on making software releases more consistent, repeatable, and efficient. We assist with infrastructure monitoring, resource optimization, and operational reliability. We support containerization and infrastructure automation where appropriate for the solution.",
    "detailsBottom": "Our cloud services aim to improve scalability, availability, and flexibility. We also help organizations evaluate cloud resource utilization and opportunities for cost optimization. Our objective is to establish efficient, reliable, and scalable technology environments that support business growth."
  },
  {
    "division": "ATS",
    "title": "Cybersecurity",
    "slug": "cybersecurity",
    "icon": "fa-solid fa-shield-halved",
    "image": "images/services/cybersecurity.webp",
    "short": "Application security and security assessments.",
    "detailsTop": "We help organizations strengthen their security posture through practical cybersecurity services and risk-focused technology practices. We support the identification of vulnerabilities across applications, systems, and infrastructure within agreed assessment scopes. Our services can include application security assessments, vulnerability reviews, and security configuration evaluations.\n\nAIyyaaR Tech Solutions helps businesses understand potential threats and prioritize remediation activities. Our approach emphasizes access control, secure configuration, and responsible data handling. We support the adoption of security best practices throughout the software development lifecycle.",
    "detailsBottom": "We help organizations improve security awareness and strengthen operational readiness. Our team can assist with security documentation, risk assessments, and remediation planning according to project requirements. We recognize the importance of confidentiality, integrity, and availability in modern business environments. Our goal is to help clients reduce technology risks and build more secure and resilient digital operations."
  },
  {
    "division": "ATS",
    "title": "IT Consulting",
    "slug": "it-consulting",
    "icon": "fa-solid fa-lightbulb",
    "image": "images/services/it-consulting.webp",
    "short": "Technology strategy and digital transformation.",
    "detailsTop": "AIyyaaR Tech Solutions provides IT consulting services to help businesses make informed technology decisions and achieve their strategic objectives. We work to understand organizational challenges, existing systems, and future business requirements.\n\nOur consulting approach focuses on identifying practical opportunities for technology-driven improvement. We assist with technology evaluation, solution planning, and IT modernization initiatives. Our team helps organizations assess application architecture, infrastructure requirements, and integration possibilities. We provide guidance on improving operational processes through appropriate digital solutions.",
    "detailsBottom": "We support technology roadmaps aligned with business priorities and available resources. Our recommendations consider scalability, maintainability, performance, and long-term value. We encourage collaboration between technical teams and business stakeholders throughout the decision-making process. Our objective is to help organizations navigate technology challenges and build a strong foundation for sustainable digital growth."
  },
  {
    "division": "ATS",
    "title": "IT Staffing & Outsourcing",
    "slug": "it-staffing-outsourcing",
    "icon": "fa-solid fa-users-gear",
    "image": "images/services/it-staffing.webp",
    "short": "Dedicated teams, staff augmentation and offshore delivery.",
    "detailsTop": "AIyyaaR Tech Solutions provides IT staffing and outsourcing services to help businesses access technology resources aligned with their operational and project requirements. We support organizations seeking flexible approaches to building and expanding their technical teams.\n\nOur services can include technical recruitment, staff augmentation, and project-based resource deployment. We help clients identify suitable professionals according to required skills, experience, and role expectations. Our flexible engagement models can support short-term assignments and longer-term technology initiatives. We work to align resource availability with project priorities and delivery schedules. Our approach emphasizes clear communication, professional collaboration, and appropriate resource planning.",
    "detailsBottom": "We support businesses in scaling their technical capabilities as requirements evolve. Our services can complement existing teams or support dedicated project delivery arrangements. Our objective is to help organizations strengthen delivery capacity, manage resource needs, and pursue business goals effectively."
  },
  {
    "division": "AHS",
    "title": "IT Recruitment",
    "slug": "it-recruitment",
    "icon": "fa-solid fa-user-tie",
    "image": "",
    "short": "Sourcing and screening candidates for software, infrastructure, data and other technology roles.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Non-IT Recruitment",
    "slug": "non-it-recruitment",
    "icon": "fa-solid fa-user-group",
    "image": "",
    "short": "Recruitment support for finance, operations, sales, administration and other business functions.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Talent Acquisition",
    "slug": "talent-acquisition",
    "icon": "fa-solid fa-bullseye",
    "image": "",
    "short": "End-to-end hiring support, from role definition and sourcing to shortlisting and offer coordination.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Executive and Professional Hiring",
    "slug": "executive-and-professional-hiring",
    "icon": "fa-solid fa-briefcase",
    "image": "",
    "short": "Focused search for experienced professionals and leadership positions.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Workforce Management",
    "slug": "workforce-management",
    "icon": "fa-solid fa-people-group",
    "image": "",
    "short": "Help planning, deploying and managing the workforce your operations require.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "HR Consulting",
    "slug": "hr-consulting",
    "icon": "fa-solid fa-handshake",
    "image": "",
    "short": "Practical guidance on HR processes, policies and people practices.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Recruitment Outsourcing",
    "slug": "recruitment-outsourcing",
    "icon": "fa-solid fa-diagram-project",
    "image": "",
    "short": "Extend your hiring capacity with a dedicated team that supports your recruitment process.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Industry-Specific Staffing",
    "slug": "industry-specific-staffing",
    "icon": "fa-solid fa-industry",
    "image": "",
    "short": "Staffing support shaped around the needs and vocabulary of your industry.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Candidate Sourcing",
    "slug": "candidate-sourcing",
    "icon": "fa-solid fa-magnifying-glass",
    "image": "",
    "short": "Reaching and engaging suitable candidates across multiple channels.",
    "detailsTop": "",
    "detailsBottom": ""
  },
  {
    "division": "AHS",
    "title": "Talent Management",
    "slug": "talent-management",
    "icon": "fa-solid fa-id-badge",
    "image": "",
    "short": "Support for developing, engaging and retaining people across the employee lifecycle.",
    "detailsTop": "",
    "detailsBottom": ""
  }
];

export default services;
