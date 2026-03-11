
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-4xl">
      <div className="space-y-12 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">About Me</h1>
          <div className="h-1.5 w-24 bg-accent mx-auto rounded-full" />
        </div>

        <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm overflow-hidden">
          <CardContent className="p-8 lg:p-12 space-y-8">
            <div className="flex gap-4">
              <Sparkles className="h-8 w-8 text-accent shrink-0" />
              <div className="space-y-6">
                <p className="text-xl lg:text-2xl text-primary font-medium leading-relaxed">
                  I am a second-year Computer Science student with a deep interest in software development and complex problem-solving.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Currently focused on full-stack web development and exploring modern technologies to build efficient, scalable solutions that impact people's lives.
                </p>
                <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Education</h3>
                    <p className="font-headline font-medium text-primary">B.Tech in Computer Science</p>
                    <p className="text-sm text-muted-foreground">Expected Graduation: 2027</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-2">Goal</h3>
                    <p className="font-headline font-medium text-primary">SDE Internship 2025</p>
                    <p className="text-sm text-muted-foreground">Seeking challenging roles</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
