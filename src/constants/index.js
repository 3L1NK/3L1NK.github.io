export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Experience',
    href: '#experience',
  },
  {
    id: 4,
    name: 'Projects',
    href: '#projects',
  },
  {
    id: 5,
    name: 'Education',
    href: '#education',
  },
  {
    id: 6,
    name: 'Contact',
    href: '#contact',
  },
];

// Keep profile URLs in one place so they can be updated without touching the footer layout.
export const socialLinks = {
  github: 'https://github.com/3L1NK',
  linkedin: 'https://www.linkedin.com/in/eric-rusli/',
};

export const studyExperiences = [
  {
    id: 1,
    icon: '/assets/school-logo2.png',
    institution: 'Humboldt-Universität zu Berlin',
    degree: 'M.Sc. in Business Informatics',
    duration: 'October 2024 – July 2026',
    details: 'Specializing in ML, Software Development and Analytics',
  },
  {
    id: 2,
    icon: '/assets/school-logo1.png',
    institution: 'Technische Universität Berlin',
    degree: 'B.Sc. in Computational Engineering',
    duration: 'October 2019 – August 2023',
    details: 'Focused on Mechatronic and Machine Learning Development',
  },
  {
    id: 3,
    icon: '/assets/school-logo1.png',
    institution: 'Technical University of Berlin',
    degree: 'Studienkolleg T-Kurz',
    details: 'Preparatory course in engineering, mathematics and natural sciences',
  },
];

export const clientReviews = [];

export const myProjects = [
  {
    title: 'MURMEL - AI Robot Orientation Detection',
    desc: 'It\'s like the disney cartoon wall-E, but made into real-life. The MURMEL Project is an autonomous waste collection robot developed at TU Berlin. Using machine learning, computer vision and ROS, it efficiently detects, aligns and empties urban litter bins, reducing CO₂ emissions and enhancing sustainability.',
    subdesc:
      'I collaborated with Berliner Stadtreinigung to build a real-time orientation detection model with TensorFlow and ROS. The model reached 93% accuracy, and I built the data preprocessing, inference, and visualization workflows used for testing.',
    href: 'https://www.tu.berlin/en/mpm/research/projects/murmel',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/mpm.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/python.png',
      },
      {
        id: 2,
        name: 'TensorFlow',
        path: '/assets/tf.png',
      },
      {
        id: 3,
        name: 'C++',
        path: '/assets/c++.png',
      },
      {
        id: 4,
        name: 'ROS',
        path: '/assets/ros.png',
      },
    ],
  },
  {
    title: 'ML Stock Forecast & Sentiment Dashboard',
    desc: 'Designed data ingestion pipelines for live market feeds and sentiment streams (Reddit & YouTube). Built hybrid models (LSTM,GNN, XGBoost, ARIMA) in PyTorch and deployed via Docker on GCP. Achieved +15% forecasting accuracy and delivered real-time dashboard for non-technical use',
    subdesc:
      'Key features include stock prediction models like Linear Regression, XGBoost, ARIMA and LSTM for accurate forecasts and sentiment analysis through VADER Lexicon, Twitter RoBERTa and BART Large MNLI.',
    href: 'https://github.com/3L1NK/Stock_Forecast_and_Sentiment_Dashboard',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/money.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/python.png',
      },
      {
        id: 2,
        name: 'Docker',
        path: '/assets/docker.png',
      },
      {
        id: 3,
        name: 'Google Cloud',
        path: '/assets/gcp.png',
      },
      {
        id: 4,
        name: 'Hugging Face',
        path: '/assets/huggingface.png',
      },
    ],
  },
  {
    title: 'Blockchain for Networked Automation',
    desc: 'The Blockchain for Networked Automation Project investigates the application of blockchain technology to enhance communication and data transfer within industrial automation systems. The project aims to implement secure and efficient communication protocols for networked environments.',
    subdesc:
      'This project explores the integration of blockchain into automation technology, focusing on designing communication protocols, implementing smart contracts for secure data flow and evaluating performance in simulated environments.',
    href: 'https://github.com/3L1NK/Blockchain_for_network_automation',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/bitcoin.png',
    logoStyle: {
      backgroundColor: '#60f5a1',
      background:
        'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
      border: '0.2px solid rgba(208, 213, 221, 1)',
      boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
    },
    spotlight: '/assets/spotlight3.png',
    tags: [
      {
        id: 1,
        name: 'JavaScript',
        path: '/assets/js.png',
      },
      {
        id: 2,
        name: 'Solana',
        path: '/assets/solana.png',
      },
      {
        id: 3,
        name: 'Python',
        path: '/assets/python.png',
      },
      {
        id: 4,
        name: 'Node.js',
        path: '/assets/nodejs.png',
      },
    ],
  },
  {
    title: 'IBM Data Science Certificate',
    desc: 'The IBM Data Science Professional Certificate on Coursera provides hands-on experience with data science tools, methodologies and programming languages like Python, SQL and machine learning through real-world projects.',
    subdesc:
      'This program honed my skills in data analysis, database management and machine learning. Projects included analyzing datasets, building visualizations and deploying predictive models, showcasing my ability to derive insights and solve complex problems.',
    href: 'https://www.coursera.org/account/accomplishments/specialization/KBINKE63XRYL',
    texture: '/textures/project/project4.mp4',
    logo: '/assets/ibm.png',
    logoStyle: {
      backgroundColor: '#0E1F38',
      border: '0.2px solid #0E2D58',
      boxShadow: '0px 0px 60px 0px #2F67B64D',
    },
    spotlight: '/assets/spotlight4.png',
    tags: [
      {
        id: 1,
        name: 'Python',
        path: '/assets/python.png',
      },
      {
        id: 2,
        name: 'TensorFlow',
        path: '/assets/tf.png',
      },
      {
        id: 3,
        name: 'SQL',
        path: '/assets/sql.png',
      },
      {
        id: 4,
        name: 'Docker',
        path: '/assets/docker.png',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-4, 7, 0] : isMobile ? [-8, 9, 0] : isTablet ? [-10, 9, 0] : [-18, 8, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Pflegia GmbH',
    pos: 'Applied AI Engineer',
    status: 'Full-time (internship January–June 2026)',
    duration: 'January 2026 – Present',
    title: [
      'Built and deployed two production AI voice agents for candidate onboarding and cold outreach, handling about 4,000 calls per day to screen candidates and recommend relevant jobs.',
      'Designed conversational workflows in ElevenLabs, including prompts, LLM selection, guardrails, and edge-case handling. Began migrating to LiveKit and extending the workflows to WhatsApp Business.',
      'Built and maintained AWS infrastructure using ECS and Docker, including CI/CD, application logging, and secrets configuration.',
      'Developed REST APIs and database workflows that connect voice agents to candidate information, call history, and call outcomes.',
      'Partnered with operations and product teams to identify bottlenecks, prototype workflows, and bring them into production.',
      'Built recruitment funnel dashboards and data cleaning pipelines to track conversion and identify where candidates dropped off.',
    ],
    icon: '/assets/pflegia-logo.jpeg',
    animation: 'victory',
  },
  {
    id: 2,
    name: 'Lanch GmbH',
    pos: 'Software Engineering Intern',
    duration: 'March 2025 – September 2025',
    title: [
      'Delivered a self-service operations app for 550+ stores, cutting delivery area setup from hours to minutes.',
      'Translated product and operations requirements into features and workflow improvements.',
      'Automated invoicing and internal workflows with Python, SQL, Airflow, and external APIs, reducing manual work for finance.',
      'Built dashboards to track KPIs, partner performance, and operational processes.',
    ],
    icon: '/assets/lanch.png',
    animation: 'salute',
  },
  {
    id: 3,
    name: 'Carl Zeiss Medical Technology',
    pos: 'Working Student, Data & Process Engineering',
    duration: 'February 2022 – February 2024',
    title: [
      'Analyzed production and measurement data in Python to support engineering teams.',
      'Developed scripts for data cleaning, validation, and reporting.',
      'Supported technical documentation and analysis of engineering data.',
    ],
    icon: '/assets/zeiss.png',
    animation: 'victory',
  },
  {
    id: 4,
    name: 'Opel GmbH',
    pos: 'Pre-Internship',
    duration: 'March 2020 - May 2022',
    title: [
      'Acquired skills in metalworking processes and techniques',
      'Gained essential knowledge in mechanical engineering principles',
    ],
    icon: '/assets/opel.png',
    animation: 'clapping',
  },
];
