export interface Project {
    id: number;
    title: string;
    description: string;
    image: string;
    techStack: string[];
    liveUrl: string;
    githubUrl: string;
  }
  
  export interface SkillCategory {
    category: string;
    skills: string[];
  }
  
  export interface ContactInfo {
    platform: string;
    icon: string;
    link: string;
    text: string;
  }

  // Contact Message interface
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  read: boolean;
}

// ... existing types ...