import { ProjectCard } from "@/components/ui/ProjectCard";

const projects = [
  {
    title: "Smart Campus Collaboration Hub",
    role: "Full Stack Developer",
    duration: "Jan 2024 - April 2024",
    jobDescription: [
      "Spearheaded the development of a centralized resource-sharing platform for a community of 2,000+ university students.",
      "Engineered a real-time collaboration engine using Socket.io, decreasing study group synchronization latency by 45%.",
      "Architected a robust MongoDB schema to support complex multi-entity relationships between students, courses, and resources.",
      "Implemented a secure JWT-based authentication layer integrated with existing institutional identity providers."
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com"
  },
  {
    title: "EduDisaster – Crisis Management Platform",
    role: "Lead Backend Engineer",
    duration: "Sept 2023 - Dec 2023",
    jobDescription: [
      "Designed and deployed a high-availability backend for an emergency protocol training suite serving 10+ pilot schools.",
      "Developed a suite of 50+ RESTful API endpoints for interactive disaster simulation and knowledge assessment.",
      "Optimized database performance by 30% through strategic indexing and aggregation pipeline refactoring.",
      "Integrated Docker-based CI/CD workflows, achieving a 99.9% deployment success rate during the testing phase."
    ],
    tech: ["MongoDB", "Express", "React", "Node", "Docker"],
    githubUrl: "https://github.com"
  },
  {
    title: "Community Lost and Found Portal",
    role: "Frontend Engineer",
    duration: "May 2023 - Aug 2023",
    jobDescription: [
      "Built a high-performance progressive web app (PWA) for localized item tracking and recovery.",
      "Leveraged Firebase Firestore for real-time data streaming, ensuring sub-200ms listing updates across clients.",
      "Engineered an image processing pipeline using Cloud Functions to optimize user-uploaded media for mobile devices.",
      "Achieved a perfect 100/100 Accessibility score on Google Lighthouse by implementing rigorous ARIA standards."
    ],
    tech: ["React", "Firebase", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com"
  },
  {
    title: "Priority-Based System Task Scheduler",
    role: "Systems Programmer",
    duration: "Jan 2023 - March 2023",
    jobDescription: [
      "Developed a low-level desktop application for optimized CPU task scheduling using custom C implementations.",
      "Engineered Min-Heap and Red-Black Tree structures from scratch to maintain strict O(log n) scheduling priority.",
      "Minimized memory overhead by 25% through manual heap management and pointer optimization techniques.",
      "Conducted extensive benchmarking against standard Linux CFS (Completely Fair Scheduler) models."
    ],
    tech: ["C", "Data Structures", "Linux Kernel APIs", "Benchmarking"],
    githubUrl: "https://github.com"
  }
];

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-5xl">
      <div className="space-y-16 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary tracking-tight">Technical Portfolio</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Impact-driven software engineering projects focused on scalability, performance, and user experience.
          </p>
        </div>

        <div className="grid gap-12 lg:gap-16">
          {projects.map((project, idx) => (
            <div key={project.title} className="animate-fade-in" style={{ animationDelay: `${idx * 150}ms` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
