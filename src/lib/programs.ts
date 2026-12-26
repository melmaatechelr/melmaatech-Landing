import { Building2, BookOpen, Briefcase, GraduationCap, Users, Rocket } from "lucide-react";

import { industrialBatch, industrialPath } from "./site";
export { industrialBatch, industrialPath, intakeMessage } from "./site";

export const programs = [
  {
    id: "industrial-training",
    title: "Industrial Training",
    icon: Building2,
    iconBg: "from-primary to-secondary",
    description:
      "Learn Full Stack Java with AI in six months. Build a Java application, a website and a portfolio with guidance from the training team.",
    tags: ["Diploma Students"],
    link: industrialPath,
    badge: industrialBatch,
  },
  {
    id: "it-courses",
    title: "IT Courses Training",
    icon: BookOpen,
    iconBg: "from-blue-500 to-blue-700",
    description:
      "Gain expertise in high-demand IT skills. We offer hands-on training in programming, web development, cloud computing, cybersecurity, and more — designed by industry experts.",
    tags: ["Short-term"],
  },
  {
    id: "internships",
    title: "Long-Term & Short-Term Internships",
    icon: Briefcase,
    iconBg: "from-green-500 to-green-700",
    description:
      "Enhance your resume with real-world experience. Work on live projects under professional mentorship and boost your career potential with our internship programs.",
    tags: ["Live Projects", "Mentorship"],
  },
  {
    id: "campus-recruitment",
    title: "Campus Recruitment Training",
    icon: GraduationCap,
    iconBg: "from-orange-500 to-orange-700",
    description:
      "Ace your campus placements with comprehensive coaching in aptitude, technical subjects, group discussions, resume building, and interview preparation.",
    tags: ["Placement", "Interview Prep"],
  },
  {
    id: "soft-skills",
    title: "Soft Skill Development",
    icon: Users,
    iconBg: "from-purple-500 to-purple-700",
    description:
      "Master communication, leadership, and teamwork. Our soft skills training empowers you with confidence, professionalism, and interpersonal effectiveness.",
    tags: ["Communication", "Leadership"],
  },
  {
    id: "career-development",
    title: "Career Development Programs",
    icon: Rocket,
    iconBg: "from-pink-500 to-pink-700",
    description:
      "Beyond technical skills — portfolio development, interview preparation, soft skills, and real-world project experience to make you truly job-ready.",
    tags: ["Portfolio", "Job-Ready"],
  },
];

export const enquiryPath = (id: string) => "/contact?interest=" + encodeURIComponent(id);
