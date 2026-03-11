
import { Card, CardContent } from "@/components/ui/card";
import { Terminal, Cpu, Zap, Binary } from "lucide-react";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-4xl">
      <div className="space-y-12 animate-fade-in">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-widest uppercase mb-4">
            <Zap className="h-3 w-3 fill-current" /> System Profile
          </div>
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Narreddy Meghana</h1>
          <div className="h-1.5 w-24 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="md:col-span-2 border-none shadow-xl bg-white/50 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-8 lg:p-10 space-y-8">
              <div className="space-y-6">
                <p className="text-xl lg:text-2xl text-primary font-medium leading-relaxed">
                  I bridge the gap between complex logic and intuitive user experiences as a 2nd-year CS student.
                </p>
                <div className="prose prose-slate max-w-none">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    My journey in technology is driven by a curiosity for how systems interact. Whether it's optimizing a C++ task scheduler or architecting a modern React application, I focus on clean, performant code that solves real-world problems.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-muted">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/5">
                    <Binary className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Status</h3>
                    <p className="font-headline font-medium text-primary">Active Deployment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/5">
                    <Cpu className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Location</h3>
                    <p className="font-headline font-medium text-primary">Remote / Hybrid</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-primary text-primary-foreground shadow-lg space-y-4">
              <Terminal className="h-6 w-6 text-accent" />
              <h3 className="font-headline font-bold text-lg">Core Philosophy</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                "Code should be as readable as prose and as efficient as a fine-tuned engine."
              </p>
            </div>
            
            <div className="p-6 rounded-2xl border bg-white shadow-md space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Current OS</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Innovation</span>
                  <span className="text-accent font-bold">95%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[95%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
