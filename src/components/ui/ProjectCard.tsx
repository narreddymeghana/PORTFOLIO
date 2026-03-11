
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  imageUrl: string;
  githubUrl: string;
}

export function ProjectCard({ title, description, tech, imageUrl, githubUrl }: ProjectCardProps) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden border shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <Button asChild size="sm" variant="secondary" className="rounded-full shadow-lg">
            <Link href={githubUrl} target="_blank" className="flex items-center gap-2">
              <Github className="h-4 w-4" /> View Code
            </Link>
          </Button>
        </div>
      </div>
      
      <div className="p-6 space-y-4 flex flex-col flex-grow">
        <div className="space-y-2">
          <h3 className="text-xl font-headline font-bold text-primary group-hover:text-accent transition-colors">{title}</h3>
          <p className="text-muted-foreground text-sm line-clamp-3">
            {description}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          {tech.map((t) => (
            <Badge key={t} variant="outline" className="text-[10px] uppercase tracking-wider bg-background/50 border-accent/20 text-primary font-medium">
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}
