
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Briefcase, Calendar } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  role: string;
  duration: string;
  jobDescription: string[];
  tech: string[];
  githubUrl: string;
}

export function ProjectCard({ title, role, duration, jobDescription, tech, githubUrl }: ProjectCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col p-8">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-4 flex-grow">
          <div className="space-y-1">
            <h3 className="text-2xl font-headline font-bold text-primary group-hover:text-accent transition-colors leading-tight">
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground font-medium">
              <div className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-accent" />
                <span>{role}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-accent" />
                <span>{duration}</span>
              </div>
            </div>
          </div>

          <ul className="space-y-3 pl-1">
            {jobDescription.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                <div className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <span className="text-[15px]">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 shrink-0 sm:w-auto">
          <Button asChild variant="outline" size="sm" className="rounded-full border-primary/20 hover:bg-primary/5 px-6">
            <Link href={githubUrl} target="_blank" className="flex items-center gap-2">
              <Github className="h-4 w-4" /> Repository
            </Link>
          </Button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-muted">
        {tech.map((t) => (
          <Badge key={t} variant="secondary" className="px-3 py-1 text-[11px] uppercase tracking-wider bg-accent/10 text-primary hover:bg-accent/20 border-none">
            {t}
          </Badge>
        ))}
      </div>
    </div>
  );
}
