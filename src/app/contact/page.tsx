
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-6xl">
      <div className="space-y-16 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Get in Touch</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I'm currently looking for internship opportunities. Feel free to reach out if you have any questions or just want to say hi!
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8 animate-fade-in [animation-delay:150ms]">
            <div className="grid gap-6">
              <Link href="mailto:contact@meghana.dev" className="group flex items-center gap-4 p-6 bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all hover:border-accent">
                <div className="bg-accent/10 p-4 rounded-xl group-hover:bg-accent group-hover:text-white transition-colors">
                  <Mail className="h-6 w-6 text-accent group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Email</p>
                  <p className="text-lg font-headline font-medium text-primary">contact@meghana.dev</p>
                </div>
              </Link>

              <Link href="https://github.com" target="_blank" className="group flex items-center gap-4 p-6 bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all hover:border-accent">
                <div className="bg-primary/5 p-4 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <Github className="h-6 w-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">GitHub</p>
                  <p className="text-lg font-headline font-medium text-primary">github.com/meghana</p>
                </div>
              </Link>

              <Link href="https://linkedin.com" target="_blank" className="group flex items-center gap-4 p-6 bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all hover:border-accent">
                <div className="bg-blue-100 p-4 rounded-xl group-hover:bg-[#0077b5] group-hover:text-white transition-colors">
                  <Linkedin className="h-6 w-6 text-[#0077b5] group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">LinkedIn</p>
                  <p className="text-lg font-headline font-medium text-primary">linkedin.com/in/meghana</p>
                </div>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 animate-fade-in [animation-delay:300ms]">
            <Card className="border-none shadow-2xl overflow-hidden bg-white">
              <CardHeader className="p-8 pb-0">
                <CardTitle className="text-2xl font-headline font-bold text-primary">Send a Message</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                      <Input placeholder="John Doe" className="bg-background border-muted" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                      <Input type="email" placeholder="john@example.com" className="bg-background border-muted" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Subject</label>
                    <Input placeholder="Inquiry about Internship" className="bg-background border-muted" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Message</label>
                    <Textarea placeholder="Hi Meghana, I'd like to talk about..." className="min-h-[150px] bg-background border-muted" />
                  </div>
                  <Button type="button" size="lg" className="w-full sm:w-auto rounded-full px-10 btn-glow">
                    Send Message <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
