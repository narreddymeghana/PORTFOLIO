'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-2xl text-center space-y-6">
        <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10">
          <h2 className="text-3xl font-headline font-bold text-primary">Message Received</h2>
          <p className="text-muted-foreground mt-4">Thank you for reaching out. I'll get back to you as soon as possible.</p>
          <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-8 rounded-full">
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-5xl">
      <div className="space-y-12 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Get in Touch</h1>
          <div className="h-1.5 w-24 bg-accent mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg">Have a question or want to work together? Drop me a message below.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-none shadow-md bg-white">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/5 p-3 rounded-full">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</p>
                    <p className="font-medium">contact@meghana.dev</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/5 p-3 rounded-full">
                    <Linkedin className="h-5 w-5 text-[#0077b5]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">LinkedIn</p>
                    <Link href="https://linkedin.com" target="_blank" className="font-medium hover:text-accent transition-colors">
                      Narreddy Meghana
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/5 p-3 rounded-full">
                    <Github className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">GitHub</p>
                    <Link href="https://github.com" target="_blank" className="font-medium hover:text-accent transition-colors">
                      @meghana-n
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="border-none shadow-xl bg-white overflow-hidden">
              <CardHeader className="bg-primary text-white py-6">
                <CardTitle className="text-xl font-headline flex items-center gap-2">
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Name</label>
                      <Input 
                        placeholder="Your Name" 
                        className="bg-muted/30 border-none h-12 focus-visible:ring-accent" 
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Email</label>
                      <Input 
                        type="email" 
                        placeholder="Your Email" 
                        className="bg-muted/30 border-none h-12 focus-visible:ring-accent"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Message</label>
                    <Textarea 
                      placeholder="How can I help you?" 
                      className="min-h-[150px] bg-muted/30 border-none resize-none focus-visible:ring-accent"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full rounded-lg h-12 font-bold bg-primary hover:bg-primary/90 transition-all"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"} <Send className="ml-2 h-4 w-4" />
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
