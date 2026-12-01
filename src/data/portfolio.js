import {
  SiHtml5, SiCss, SiJavascript, SiTypescript,
  SiNodedotjs, SiPython, SiReact, SiTailwindcss,
  SiGit, SiGithub
} from "react-icons/si";

export const personalInfo = {
  name: "Gabriel Almeida",
  email: "gaab.santtos9@gmail.com",
  social: {
    github: "https://github.com/GxbrielmdaDev",
    instagram: "https://www.instagram.com/gabr1elmda__/",
    linkedin: "https://www.linkedin.com/in/gabrielmdadev/",
  },
  stats: [
    { id: "projects", value: 12 },
    { id: "technologies", value: 10 },
    { id: "experience", value: "1 +" },
    { id: "certifications", value: "9 +" },
    { id: "education", value: "ADS" },
  ],
  profileImage: "/img/fotoperfil.jpg",
};

export const skills = [
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#ffffff" },
];

export const education = {
  institution: "UNIP — Universidade Paulista",
  location: "São Paulo, SP",
  academicProjects: [
    {
      id: "atlasApp",
      title: "APP - Atlas Control",
      link: "https://github.com/GxbrielmdaDev/App",
    },
    {
      id: "atlasControl",
      title: "Atlas Control",
      projectId: "atlas-control",
    },
    {
      id: "planneredu",
      title: "PlannerEdu",
      projectId: "planneredu",
    },
  ],
};

export const projects = [
  {
    id: "boardly",
    tech: ["React", "Vite", "TailwindCSS", "Python", "FastAPI", "SQLAlchemy", "SQLite"],
    gradient: "from-violet-600 to-indigo-600",
    image: "/img/pjt/Boardly.png",
    link: "https://github.com/GxbrielmdaDev/Boardly",
  },
  {
    id: "atlas-control",
    tech: ["React", "Vite", "Python", "FastAPI", "SQLAlchemy", "C#"],
    gradient: "from-violet-600 to-indigo-600",
    image: "/img/pjt/Atlas-Control.png",
    link: "https://github.com/GxbrielmdaDev/Atlas-Control",
  },
  {
    id: "abntflow",
    tech: ["React", "TypeScript", "Vite", "Python", "FastAPI"],
    gradient: "from-emerald-600 to-teal-600",
    image: "/img/pjt/ABNTFlow.png",
    link: "#",
  },
  {
    id: "starbrax",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    gradient: "from-orange-600 to-red-600",
    image: "/img/pjt/starbrax.png",
    link: "https://starbrax.com/",
  },
  {
    id: "planneredu",
    tech: ["React", "TypeScript", "Python", "FastAPI"],
    gradient: "from-blue-600 to-cyan-600",
    image: "/img/pjt/planneredu.png",
    link: "https://github.com/GxbrielmdaDev/PlannerEdu",
  },
  {
    id: "typescript-guide",
    tech: ["TypeScript"],
    gradient: "from-blue-500 to-indigo-700",
    image: "/img/pjt/TS.png",
    link: "https://github.com/GxbrielmdaDev/Guia-TypeScript",
  },
  {
    id: "vetwil",
    tech: ["HTML", "CSS", "JavaScript"],
    gradient: "from-green-600 to-emerald-600",
    image: "/img/pjt/clinica.png",
    link: "https://vetwil.netlify.app/",
  },
  {
    id: "inovatech",
    tech: ["Python", "HTML", "CSS"],
    gradient: "from-purple-600 to-pink-600",
    image: "/img/pjt/inovatech.webp",
    link: "https://github.com/GxbrielmdaDev/PIM",
  },
  {
    id: "password-generator",
    tech: ["JavaScript", "Node.js"],
    gradient: "from-yellow-500 to-orange-600",
    image: "/img/pjt/senhas.webp",
    link: "https://github.com/GxbrielmdaDev/GeradorDeSenhas",
  },
  {
    id: "login-screen",
    tech: ["HTML", "CSS"],
    gradient: "from-sky-600 to-blue-600",
    image: "/img/pjt/login.png",
    link: "https://github.com/GxbrielmdaDev/Tela-de-Login",
  },
  {
    id: "devsearch",
    tech: ["HTML", "CSS", "JavaScript"],
    gradient: "from-rose-600 to-pink-600",
    image: "/img/pjt/devsearch.jpg",
    link: "https://github.com/GxbrielmdaDev/Dev-Search-Projeto",
  },
  {
    id: "devlinks",
    tech: ["HTML", "CSS", "JavaScript"],
    gradient: "from-teal-600 to-cyan-600",
    image: "/img/pjt/DevLinks.jpg",
    link: "https://github.com/GxbrielmdaDev/Projeto",
  },
];

export const stores = [
  {
    id: "autotrax",
    brand: "AutotraX",
    gradient: "from-blue-600 to-violet-600",
    image: "/img/shop/Autotrax.png",
    link: "https://www.autotraxweb.com.br",
  },
];
