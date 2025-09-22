// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';

import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';

import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';


import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';

import cLogo from './assets/tech_logo/c.png';

import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';

import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';


// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/gla_logo.png';
import bsaLogo from './assets/education_logo/bsa_logo.png';
import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },

      { name: 'Tailwind CSS', logo: tailwindcssLogo },

      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
    
      { name: 'MongoDB', logo: mongodbLogo },

    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },

      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },

      { name: 'JavaScript', logo: javascriptLogo },

    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
        { name: 'MySQL', logo: mysqlLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },

    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: webverseLogo,
    role: "Fullstack Developer",
    company: "Gulmahal",
    date: "July 2025 - September 2025",
    desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "Node JS",
      "Tailwind CSS",
      "MongoDb",

    ],
  },
  {
    id: 1,
    img: agcLogo,
    role: "Software Developer",
    company: "Dnote",
    date: "July 2025 - August 2025",
    desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
    skills: [
      "ReactJS",

      "JavaScript",

      "HTML",
      "CSS",
      "SQL",
    ],
  },
  {
    id: 2,
    img: newtonschoolLogo,
    role: "Frontend Intern",
    company: "Onestop",
    date: "June 2025-August 2025",
    desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
    skills: [
      "HTML",
      "CSS",
      "Javascript",
      "Bootstrap",

    ],
  },
];

export const education = [
  {
    id: 0,
    img: glaLogo,
    school: "Shri Ramswaroop Memorial University, Barabanki",
    date: "Sept 2022 - May 2026",
    grade: "7.81 CGPA",
    desc: "I am currently a 4th-year B.Tech student in Computer Science at Shri Ramswaroop Memorial University, Lucknow. During my studies, I have developed a strong foundation in programming, software development, and core computer science concepts. I have completed courses in Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participate in workshops and technical events to enhance my practical skills. My experience at SRMU has been instrumental in shaping my technical abilities and preparing me for a career in software development.",
    degree: "Bachelor of Technology (B.Tech) in Computer Science",
  },
  {
    id: 1,
    img: bsaLogo,
    school: "Vidya Niketan,Patna",
    date: "March 2021 - March 2022 ",
    grade: "73.2%",
    desc: "I completed my class 12 education from Vidya Niketan,Patna , under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "CBSE(XII) - PCM with Computer Science",
  },
 
  {
    id: 3,
    img: vpsLogo,
    school: "St joseph's high school Patna",
    date: "March 2019 - March 2020",
    grade: "84.5%",
    desc: "I completed my class 10 education from St joseph's high school patna, under the CBSE board, where I studied Science with Computer.",
    degree: "CBSE(X), Science with Computer Application",
  },
];

export const projects = [
  {
    id: 0,
    title: "Job-Portal-Site",
    description:
      "A powerful and user-friendly React.js application designed to simplify job searching and recruitment. Users can browse detailed job listings, filter by skills, experience, or location, and apply seamlessly. Recruiters can manage postings, track applicants, and view candidate profiles efficiently. The intuitive interface ensures a smooth experience for both job seekers and employers, making it an essential tool for connecting talent with opportunity.",
    image: githubdetLogo,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github: "https://github.com/Sgunjan1604/Job-portal-site",
    webapp: "https://githubprofiledetective.netlify.app/",
  },
  {
    id: 1,
    title: "i Notebook",
    description:
      "A powerful and user-friendly React.js application designed to manage your notes effortlessly. Users can create, read, update, and delete notes with ease, keeping all their information organized in one place. The intuitive interface ensures a seamless experience, making it an essential tool for students, professionals, and anyone who wants to stay productive and organized.",
    image: csprepLogo,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Sgunjan1604/inotebooklatest",
    webapp: "https://csprep.netlify.app/",
  },
 
];  