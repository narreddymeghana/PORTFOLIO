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
    <div className="group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col p-8 lg:p-10">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
        <div className="space-y-6 flex-grow">
          <div className="space-y-2">
            <h3 className="text-2xl lg:text-3xl font-headline font-bold text-primary group-hover:text-accent transition-colors leading-tight">
              {title}
            </h3>
            <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground font-medium">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-accent" />
                <span className="text-primary/80">{role}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-accent" />
                <span>{duration}</span>
              </div>
            </div>
          </div>

          <ul className="space-y-4">
            {jobDescription.map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-muted-foreground leading-relaxed">
                <div className="h-1.5 w-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                <span className="text-[15px] lg:text-[16px]">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 shrink-0">
          <Button asChild variant="outline" size="sm" className="rounded-full border-primary/20 hover:bg-primary/5 px-8 h-11">
            <Link href={githubUrl} target="_blank" className="flex items-center gap-2 font-bold uppercase tracking-wider text-[10px]">
              <Github className="h-4 w-4" /> View Source
            </Link>
          </Button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2.5 mt-10 pt-8 border-t border-muted">
        {tech.map((t) => (
          <Badge key={t} variant="secondary" className="px-4 py-1.5 text-[10px] uppercase tracking-widest bg-muted/50 text-primary hover:bg-accent/10 hover:text-accent border-none transition-colors">
            {t}
          </Badge>
        ))}
      </div>
    </div>
  );
}
