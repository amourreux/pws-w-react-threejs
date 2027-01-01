import {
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
} from '../assets';
import { faGithub, faInstagram, faFacebook, faStackOverflow, faStrava, faLinkedin, faYoutube,faGoodreads } from "@fortawesome/free-brands-svg-icons";

export const currentRole = 'Staff Full Stack Engineer';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'projects',
    title: 'Projects',
  },
  {
    id: 'work',
    title: 'Work',
  },
];

const experiences = [
  {
    title: currentRole,
    company_name: 'Commencis',
    icon: logo_commencis,
    iconBg: '#fff',
    date: '2025 – Present',
    points: ['Promoted from Senior Full Stack Engineer.'],
  },
  {
    title: 'Senior Full Stack Engineer',
    company_name: 'Commencis',
    icon: logo_commencis,
    iconBg: '#fff',
    date: 'March 2024 – 2025',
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

export const gameProjects = [
  {
    name: 'Others Within',
    description: 'A black-and-white puzzle platformer about staying close to someone without losing yourself.',
    image: '/projects/otherswithin.jpg',
    url: 'https://otherswithin.emreportakal.com/',
  },
  {
    name: 'Karagöz & Hacivat',
    description: 'Take the stage and control both puppets in a mobile version of traditional Turkish shadow theater.',
    image: '/projects/karagoz.png',
    url: 'https://karagoz.emreportakal.com/',
  },
  {
    name: 'Cenknâme',
    description: 'Join Battal Gazi in a mobile adventure inspired by Ottoman miniature paintings.',
    image: '/projects/cenkname.png',
    url: 'https://cenkname.emreportakal.com/',
  },
  {
    name: 'Exiled: The Ascent',
    description: 'Guide a fallen angel through the seven deadly sins in a bullet hell game drawn in ink.',
    image: '/projects/exiledthegame.png',
    url: 'https://exiledthegame.emreportakal.com/',
  },
];

export const contributions = [
  {
    name: 'Riyad Bank App',
    description: 'Riyad Bank customers can manage accounts, transfer money and track spending on their phones.',
    image: '/projects/riyad.jpg',
    url: 'https://apps.apple.com/sa/app/riyad-bank-app/id6451439906',
    tags: ['Mobile', 'Banking'],
  },
  {
    name: 'myMetLife Gulf Middle East',
    description: 'MetLife policyholders can review their coverage, pay premiums and access insurance documents on the go.',
    image: '/projects/metlife.jpg',
    url: 'https://apps.apple.com/us/app/mymetlife-gulf-middle-east/id1185363338',
    tags: ['Mobile', 'Insurance'],
  },
  {
    name: 'Evital',
    description: 'A web and mobile platform for finding doctors and booking appointments.',
    image: project_evital,
    tags: ['Angular', 'React Native', 'iOS', 'Android'],
  },
  {
    name: 'Cowmon',
    description: 'A web app that helps farmers monitor their herds using connected devices.',
    image: project_cowmon,
    tags: ['React', 'MongoDB', 'IoT'],
  },
  {
    name: 'Icon 360',
    description: 'A platform for managing project budgets, proposals and staffing.',
    image: project_icon,
    tags: ['Laravel', 'Vue', 'PHP'],
  },
];

export { experiences, socials };
