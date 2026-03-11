
import { SkillCard } from "@/components/ui/SkillCard";

const skillCategories = [
  {
    title: "Programming",
    skills: ["C++", "C", "Java", "Python"]
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "ReactJS", "Node.js", "Express.js"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "SQL", "MySQL"]
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "Docker", "Figma"]
  }
];

export default function Skills() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-6xl">
      <div className="space-y-16 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Technical Skills</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive list of technologies and tools I use to bring ideas to life.
          </p>
        </div>

        <div className="space-y-12">
          {skillCategories.map((category, idx) => (
            <div key={category.title} className={`space-y-6 animate-fade-in`} style={{ animationDelay: `${idx * 150}ms` }}>
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-headline font-bold text-primary">{category.title}</h2>
                <div className="h-px bg-border flex-grow" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {category.skills.map((skill) => (
                  <SkillCard key={skill} name={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
