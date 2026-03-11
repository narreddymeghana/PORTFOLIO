
import { ProjectCard } from "@/components/ui/ProjectCard";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const projects = [
  {
    title: "Smart Campus Collaboration Hub",
    description: "A centralized platform for university students to share resources, form study groups, and collaborate on projects effectively.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    imageUrl: PlaceHolderImages.find(img => img.id === "project-1")?.imageUrl || "",
    githubUrl: "https://github.com"
  },
  {
    title: "EduDisaster – Disaster Preparedness",
    description: "An educational platform designed to provide interactive training and emergency resources for disaster preparedness in schools.",
    tech: ["MongoDB", "Express", "React", "Node"],
    imageUrl: PlaceHolderImages.find(img => img.id === "project-2")?.imageUrl || "",
    githubUrl: "https://github.com"
  },
  {
    title: "Lost and Found Portal",
    description: "A comprehensive web application for managing lost and found items within a closed community or campus environment.",
    tech: ["Full Stack Web Application", "React", "Firebase"],
    imageUrl: PlaceHolderImages.find(img => img.id === "project-3")?.imageUrl || "",
    githubUrl: "https://github.com"
  },
  {
    title: "Task Scheduler",
    description: "A desktop-based application for scheduling tasks efficiently using various priority-based algorithms and data structures.",
    tech: ["C", "Data Structures", "Algorithms"],
    imageUrl: PlaceHolderImages.find(img => img.id === "project-4")?.imageUrl || "",
    githubUrl: "https://github.com"
  }
];

export default function Projects() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-7xl">
      <div className="space-y-16 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Featured Projects</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of academic and personal projects demonstrating my technical capabilities and problem-solving skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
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
