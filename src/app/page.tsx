import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const profileImg = PlaceHolderImages.find(img => img.id === "profile");

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-64px)] flex items-center">
      {/* Background Animation */}
      <div className="absolute inset-0 z-0 bg-gradient-mesh animate-gradient-x opacity-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className="text-accent font-headline font-medium tracking-wider uppercase text-sm">Welcome to my space</h2>
              <h1 className="text-5xl lg:text-7xl font-headline font-bold text-primary leading-tight">
                Narreddy Meghana
              </h1>
              <p className="text-xl lg:text-2xl font-headline text-muted-foreground font-medium">
                Computer Science Student | Aspiring Software Engineer
              </p>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Passionate about building scalable software and learning modern web technologies.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full px-8 btn-glow">
                <Link href="/projects" className="flex items-center gap-2">
                  View Projects <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 bg-transparent border-primary/20 hover:bg-primary/5">
                <Link href="/contact">Contact Me</Link>
              </Button>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end animate-fade-in [animation-delay:200ms]">
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-accent rounded-full blur-3xl opacity-20 animate-pulse" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-white shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                {profileImg?.imageUrl ? (
                  <Image
                    src={profileImg.imageUrl}
                    alt="Narreddy Meghana Profile"
                    fill
                    className="object-cover"
                    data-ai-hint="professional student"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <Code2 className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border hidden lg:block">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Code2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">2nd Year student</p>
                    <p className="text-xs text-muted-foreground">CS @ University</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
