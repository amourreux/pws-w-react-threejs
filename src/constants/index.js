import {
  mobile,
  backend,
  creator,
  web,
  logo_serenas,
  logo_evital,
  logo_avax,
  logo_dva,
  logo_elmas,
  logo_iris,
  logo_xenon,
  logo_commencis,
  logo_sau,
  project_evital,
  project_cowmon,
  project_icon,
  project_kws,
} from '../assets';
import { faGithub, faInstagram, faFacebook, faStackOverflow, faStrava, faLinkedin, faYoutube,faGoodreads } from "@fortawesome/free-brands-svg-icons";

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'work',
    title: 'Work',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Frontend Web Developer',
    icon: web,
  },
  {
    title: 'React Native & Mobile Developer',
    icon: mobile,
  },
  {
    title: 'Backend Developer',
    icon: backend,
  },
  {
    title: 'Game Developer',
    icon: creator,
  },
];

const experiences = [
  {
    title: 'Senior Full Stack Engineer',
    company_name: 'Commencis',
    icon: logo_commencis,
    iconBg: '#fff',
    date: 'March 2024 - Present',
    points: [
      'Mobile apps for Riyad Bank and MetLife Gulf',
      'Commencis AI Assistant web app and tools',
    ],
  },
  {
    title: 'Senior Full Stack Engineer',
    company_name: 'Xenon Smart',
    icon: logo_xenon,
    iconBg: '#fff',
    date: 'August 2023 - February 2024',
    points: [
      'Set technical direction and mentored junior engineers.',
      'Designed systems and diagnosed performance issues.',
    ],
  },
  {
    title: 'External Software Consultant',
    company_name: 'Serenas Group/GL Events Turkey',
    icon: logo_serenas,
    iconBg: '#000',
    date: 'August 2021 - August 2023',
    points: [
      'Maintained Laravel and Vue.js web apps and React Native mobile apps.',
      'Reviewed code and improved browser compatibility.',
    ],
  },
  {
    title: 'Lead Frontend Developer',
    company_name: 'Eczacıbaşı Evital via Sorentum',
    icon: logo_evital,
    iconBg: '#fff',
    date: 'August 2022 - Feb 2023',
    points: [
      'Led frontend development for Evital’s Angular and React Native apps.',
      'Led a refactor that cut redundant re-renders and API calls by over 50%.',
    ],
  },
  {
    title: 'FE Heavy Full Stack Developer',
    company_name: 'Avalanche',
    icon: logo_avax,
    iconBg: '#fff',
    date: 'Jan 2022 - Jun 2022',
    points: [
      'Built responsive Web3 apps with React and Next.js.',
      'Worked with Solidity, GraphQL, ERC-721 and ERC-20.',
    ],
  },
  {
    title: 'Senior Software Developer',
    company_name: 'DVA TELECOM',
    icon: logo_dva,
    iconBg: '#444',
    date: 'Aug 2021 - Jan 2022',
    points: [
      'Built web and mobile apps with React and React Native.',
    ],
  },
  {
    title: 'Senior Software Developer',
    company_name: 'Frame A.Ş./Serenas Group/GL Events Türkiye',
    icon: logo_serenas,
    iconBg: '#000',
    date: 'Jun 2017 - Aug 2021',
    points: [
      'Built responsive web apps with Laravel and Vue.js.',
      'Developed React Native apps for iOS and Android.',
    ],
  },
  {
    title: 'Senior Software Developer',
    company_name: 'Elmas Teknoloji',
    icon: logo_elmas,
    iconBg: '#262858',
    date: 'Jun 2013 - May 2017',
    points: [
      'Developed AngularJS web apps and mobile apps for iOS and Android.',
    ],
  },
  {
    title: 'Junior Software Developer',
    company_name: 'Iris Interaktif',
    icon: logo_iris,
    iconBg: '#555',
    date: 'Feb 2012 - Feb 2013',
    points: [
      'Built ASP.NET web apps and Windows Forms desktop apps.',
      'Developed iOS and Android apps.',
    ],
  },
  {
    title: 'Education and Internship',
    company_name: 'Sakarya University',
    icon: logo_sau,
    iconBg: '#fff',
    date: 'Summer 2006 - Summer 2012',
    points: ["Bachelor's Degree, Computer Engineering"],
  },
];

const socials = [
  {
    name: 'Instagram',
    icon: faInstagram,
    link: 'https://instagram.com/ernre.portakal/',
  },
  {
    name: 'Facebook',
    icon: faFacebook,
    link: 'https://facebook.com/mehmetemrep',
  },
  {
    name: 'Goodreads',
    icon: faGoodreads,
    link: 'https://www.goodreads.com/amoureux',
  },
  {
    name: 'Github',
    icon: faGithub,
    link: 'https://github.com/amourreux',
  },
  {
    name: 'Stackoverflow',
    icon: faStackOverflow,
    link: 'http://stackoverflow.com/users/1187845/amourreux',
  },
  {
    name: 'Linkedin',
    icon: faLinkedin,
    link: 'https://www.linkedin.com/in/mehmet-emre-portakal-5a986285/',
  },
  {
    name: 'Strava',
    icon: faStrava,
    link: 'https://www.strava.com/athletes/mehmetemre',
  },
    {
    name: 'Youtube',
    icon: faYoutube,
    link: 'https://www.youtube.com/@myhm',
  }
];

const projects = [
  {
    name: 'Karagöz ve Hacivat Sahnesi',
    description:
      'A mobile application for traditional Shadow Scene Simulator',
    tags: [
      {
        name: 'Unity',
      },
      {
        name: 'C#',
      },
      {
        name: 'photoshop',
      },
    ],
    image: project_kws,
    source_code_link: 'https://play.google.com/store/apps/details?id=com.emreportakal.karagozvehacivat.sahne',
  },
  {
    name: 'evital',
    description:
      'Web and mobile based platform that allows users to search, book, doctor, providing a convenient and efficient solution for health needs.',
    tags: [
      {
        name: 'angular2+',
      },
      {
        name: 'react-native',
      },
      {
        name: 'ios & android',
      },
    ],
    image: project_evital,
    source_code_link: 'https://evital.com.tr',
  },
  {
    name: 'cowmon',
    description:
      'Web application that enables users to manage cow farms using smart IOT devices.',
    tags: [
      {
        name: 'react',
      },
      {
        name: 'mongodb',
      },
      {
        name: 'IOT',
      },
    ],
    image: project_cowmon,
    source_code_link: 'http://cowmon.com/',
  },
  {
    name: 'Icon 360',
    description:
      "A comprehensive budget and offer creator platform that allows users to manage personal, project, budget and offer. Tailored to cliens needs. Using as United Nation's organization bugget management system.",
    tags: [
      {
        name: 'laravel',
      },
      {
        name: 'vue',
      },
      {
        name: 'php',
      },
    ],
    image: project_icon,
    source_code_link: 'https://github.com/',
  },
];

export { services, experiences, projects, socials };
