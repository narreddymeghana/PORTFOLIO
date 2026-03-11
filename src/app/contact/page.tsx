'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Github, Linkedin, Send, Terminal, ShieldCheck, Zap, Globe } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [logs, setLogs] = useState<string[]>(["[SYSTEM] Initializing uplink...", "[SYSTEM] Waiting for user input..."]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-8), `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (value.length % 5 === 0 && value.length > 0) {
      addLog(`Updating packet: ${name.toUpperCase()} buffer modified...`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    addLog("Encrypting payload...");
    addLog("Routing through secure nodes...");
    
    setTimeout(() => {
      addLog("SUCCESS: Transmission delivered to meghana.dev");
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-6xl">
      <div className="space-y-12 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Secure Uplink</h1>
          <div className="h-1.5 w-24 bg-accent mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg">Send a direct transmission or connect via external protocols.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Contact Form */}
          <Card className="border-none shadow-xl bg-white overflow-hidden flex flex-col">
            <CardHeader className="bg-primary text-white py-6">
              <CardTitle className="text-xl font-headline flex items-center gap-2">
                <Mail className="h-5 w-5" /> Transmission Form
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6 flex-grow">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Identity Name</label>
                  <Input 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name" 
                    className="bg-muted/30 border-none h-12 focus-visible:ring-accent" 
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Digital Address</label>
                  <Input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com" 
                    className="bg-muted/30 border-none h-12 focus-visible:ring-accent"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Payload Message</label>
                  <Textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Write your message here..." 
                    className="min-h-[150px] bg-muted/30 border-none resize-none focus-visible:ring-accent"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full rounded-lg h-12 font-bold bg-primary hover:bg-primary/90 transition-all text-base"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "TRANSMITTING..." : "INITIALIZE UPLINK"} <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Tech Element: System Console */}
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-col items-center gap-2 text-center">
                <ShieldCheck className="h-5 w-5 text-green-500" />
                <span className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">Status</span>
                <span className="text-xs font-mono font-bold text-green-600">ENCRYPTED</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-col items-center gap-2 text-center">
                <Zap className="h-5 w-5 text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">Speed</span>
                <span className="text-xs font-mono font-bold text-primary">1GBPS</span>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border flex flex-col items-center gap-2 text-center">
                <Globe className="h-5 w-5 text-blue-500" />
                <span className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">Region</span>
                <span className="text-xs font-mono font-bold text-primary">GLOBAL</span>
              </div>
            </div>

            <Card className="border-none shadow-2xl bg-[#0a0a0a] rounded-2xl overflow-hidden flex-grow ring-1 ring-white/10">
              <CardHeader className="border-b border-white/10 bg-[#121212] px-6 py-3 flex flex-row items-center gap-2">
                <Terminal className="h-4 w-4 text-accent" />
                <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">Live Transmission Log</span>
              </CardHeader>
              <CardContent className="p-6 font-mono text-[11px] space-y-2 text-accent/80 overflow-y-auto max-h-[300px]">
                {logs.map((log, i) => (
                  <p key={i} className="animate-in fade-in slide-in-from-left-2 duration-300">
                    <span className="text-white/20">>>></span> {log}
                  </p>
                ))}
                <div className="w-1.5 h-3 bg-accent/40 animate-pulse inline-block" />
              </CardContent>
            </Card>

            <div className="flex gap-4">
               <Link href="https://github.com" target="_blank" className="flex-1 flex items-center justify-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-accent group">
                 <Github className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                 <span className="text-xs font-bold uppercase">Source Code</span>
               </Link>
               <Link href="https://linkedin.com" target="_blank" className="flex-1 flex items-center justify-center gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-accent group">
                 <Linkedin className="h-5 w-5 text-[#0077b5] group-hover:scale-110 transition-transform" />
                 <span className="text-xs font-bold uppercase">Professional</span>
               </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
