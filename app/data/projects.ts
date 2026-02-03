import { Project } from '../types/index';

// Example project data
// TO ADD MORE PROJECTS:
// 1. Copy and paste the project object below
// 2. Increment the id sequentially
// 3. Fill in your project details (title, description, etc.)
// 4. Add your image to the public/images folder
// 5. Update the image path accordingly

export const projects: Project[] = [
  {
    id: 1,
    title: "Eko Med Treyd",
    description: "Reliable medical marketplace focused on quality and affordability.",
    image: "/image1.png", // public papkadagi rasm
    techStack: ["Next.js", "TypeScript", "MongoDB", "CSS"],
    liveUrl: "https://ekomedtreyd.vercel.app/",
    githubUrl: "https://github.com/rayimbeknarziyev/ekomedtreyd"
  },
  {
    id: 2,
    title: "Med Reminder",
    description: "Medicine reminder web app that helps schedule and track medications.",
    image: "/image2.png",
    techStack: ["Next.js", "TypeScript", "LocalStorage", "CSS"],
    liveUrl: "https://med-reminderrr.vercel.app/",
    githubUrl: "https://github.com/yourusername/med-reminder"
  },
  {
    id: 3,
    title: "Piknik Planner",
    description: "Fun picnic planning platform with activities and checklist features.",
    image: "/image3.png",
    techStack: ["Next.js", "TypeScript", "CSS Modules", "Responsive Design"],
    liveUrl: "https://piknik-d7sh.vercel.app/",
    githubUrl: "https://github.com/rayimbeknarziyev/piknik"
  },
];

