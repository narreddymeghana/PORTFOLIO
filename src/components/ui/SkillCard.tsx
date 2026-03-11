
import { cn } from "@/lib/utils";

interface SkillCardProps {
  name: string;
  className?: string;
}

export function SkillCard({ name, className }: SkillCardProps) {
  return (
    <div
      className={cn(
        "group relative bg-white p-4 rounded-xl border border-border shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-accent flex items-center justify-center text-center",
        className
      )}
    >
      <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
      <span className="text-primary font-medium font-headline relative z-10 transition-colors group-hover:text-accent">
        {name}
      </span>
    </div>
  );
}
