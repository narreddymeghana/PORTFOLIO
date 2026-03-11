
import { ProjectCard } from "@/components/ui/ProjectCard";

const projects = [
  {
    title: "Smart Campus Collaboration Hub",
    role: "Full Stack Developer",
    duration: "Jan 2024 - April 2024",
    jobDescription: [
      "Designed and implemented a centralized platform for 2000+ university students to share academic resources.",
      "Engineered real-time collaboration features using WebSockets, reducing study group formation time by 40%.",
      "Optimized MongoDB queries to handle complex student profile relationships and resource tagging.",
      "Integrated secure authentication systems with university-wide single sign-on capabilities."
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com"
  },
  {
    title: "EduDisaster – Disaster Preparedness Platform",
    role: "Lead Backend Engineer",
    duration: "Sept 2023 - Dec 2023",
    jobDescription: [
      "Architected a scalable educational platform providing interactive training modules for emergency protocols.",
      "Developed a RESTful API serving 50+ unique training scenarios and disaster response quizzes.",
      "Implemented a leaderboard system that increased student engagement with safety protocols by 65%.",
      "Managed deployment workflows using Docker, ensuring 99.9% uptime during pilot school testing."
    ],
    tech: ["MongoDB", "Express", "React", "Node", "Docker"],
    githubUrl: "https://github.com"
  },
  {
    title: "Lost and Found Portal",
    role: "Frontend Developer",
    duration: "May 2023 - Aug 2023",
    jobDescription: [
      "Created a comprehensive web application for community item tracking with a focus on UX/UI.",
      "Utilized Firebase Cloud Storage and Firestore for instant item listing and high-speed image retrieval.",
      "Built a custom notification engine to alert users when items matching their search are posted.",
      "Achieved a 95+ performance score on Google Lighthouse by optimizing client-side rendering."
    ],
    tech: ["React", "Firebase", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com"
  },
  {
    title: "High-Performance Task Scheduler",
    role: "Systems Programmer",
    duration: "Jan 2023 - March 2023",
    jobDescription: [
      "Developed a desktop-based application for scheduling tasks efficiently using priority-based algorithms.",
      "Implemented Red-Black Trees and Min-Heaps to maintain O(log n) complexity for task prioritization.",
      "Built a custom C interface for low-level system interaction and memory management optimization.",
      "Conducted extensive performance benchmarking against standard OS schedulers."
    ],
    tech: ["C", "Data Structures", "Algorithms", "System Calls"],
    githubUrl: "https://github.com"
  }
];

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-5xl">
      <div className="space-y-16 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary tracking-tight">Technical Experience</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A breakdown of my technical impact, architectural decisions, and responsibilities across various software projects.
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12">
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
