'use client';

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Github, Linkedin, Send, Terminal as TerminalIcon, Sparkles, Activity, Cpu, Globe } from "lucide-react";
import Link from "next/link";
import { chatWithAssistant } from "@/ai/flows/portfolio-assistant";

export default function Contact() {
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [uptime, setUptime] = useState("00:00:00");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const diff = Date.now() - start;
      const h = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
      setUptime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  async function handleChatSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!chatInput.trim() || isTyping) return;

    const userMsg = chatInput;
    setChatInput("");
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const historyForAi = chatHistory.map(h => ({
        role: h.role,
        content: [{ text: h.text }]
      }));
      
      const { response } = await chatWithAssistant({ 
        message: userMsg,
        history: historyForAi 
      });
      
      setChatHistory(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'model', text: "Error: Protocol failure. Please send a manual transmission (email) to contact@meghana.dev." }]);
    } finally {
      setIsTyping(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-7xl">
      <div className="space-y-16 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Neural Link & Contact</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose your interface: Legacy SMTP form or Interactive AI Shell.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Legacy Form Interface */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-none shadow-xl bg-white overflow-hidden">
              <CardHeader className="bg-primary text-white p-5">
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                  <Mail className="h-5 w-5" /> Legacy Form
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Identity</label>
                    <Input placeholder="Full Name" className="bg-muted/30 border-none h-11" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Address</label>
                    <Input type="email" placeholder="Email Address" className="bg-muted/30 border-none h-11" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Payload</label>
                    <Textarea placeholder="Type message..." className="min-h-[100px] bg-muted/30 border-none resize-none" />
                  </div>
                  <Button type="button" className="w-full rounded-lg h-11 font-bold bg-primary hover:bg-primary/90 transition-all">
                    Initialize Send <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
               <Link href="https://github.com" target="_blank" className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-accent">
                 <Github className="h-6 w-6 text-primary mb-2" />
                 <span className="text-[10px] font-bold uppercase tracking-tighter">Source</span>
               </Link>
               <Link href="https://linkedin.com" target="_blank" className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-accent">
                 <Linkedin className="h-6 w-6 text-[#0077b5] mb-2" />
                 <span className="text-[10px] font-bold uppercase tracking-tighter">Network</span>
               </Link>
            </div>
          </div>

          {/* AI Shell & Diagnostics Interface */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-[#121212] border border-white/10 p-4 rounded-xl flex items-center gap-4">
                <div className="p-2 bg-accent/20 rounded-lg">
                  <Activity className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Session Uptime</p>
                  <p className="text-sm font-mono text-white">{uptime}</p>
                </div>
              </div>
              <div className="bg-[#121212] border border-white/10 p-4 rounded-xl flex items-center gap-4">
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Cpu className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Brain Core</p>
                  <p className="text-sm font-mono text-white">Gemini 2.5 Flash</p>
                </div>
              </div>
              <div className="bg-[#121212] border border-white/10 p-4 rounded-xl flex items-center gap-4">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Globe className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Latency</p>
                  <p className="text-sm font-mono text-white">0.042ms</p>
                </div>
              </div>
            </div>

            <Card className="flex flex-col border-none shadow-2xl bg-[#0a0a0a] rounded-2xl overflow-hidden ring-1 ring-white/10 h-[500px]">
              <CardHeader className="border-b border-white/10 bg-[#121212] px-6 py-3 flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <div className="h-4 w-px bg-white/10 mx-2" />
                  <TerminalIcon className="h-3.5 w-3.5 text-accent/80" />
                  <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">Meghana-OS Terminal Assistant</span>
                </div>
                <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" />
              </CardHeader>
              
              <CardContent 
                ref={scrollRef}
                className="flex-grow overflow-y-auto p-6 space-y-4 font-mono text-xs scrollbar-thin scrollbar-thumb-white/10"
              >
                <div className="text-accent/60 space-y-1">
                  <p className="text-white/20"># Welcome to the Neural Portfolio Interface</p>
                  <p className="text-white/20"># Authenticated as GUEST_USER</p>
                  <p className="pt-2 text-white/80 italic">"I'm a digital twin of Meghana. I can answer technical questions, explain project architectures, or facilitate contact protocols."</p>
                </div>

                {chatHistory.map((chat, i) => (
                  <div key={i} className={chat.role === 'user' ? "text-white flex gap-2" : "text-accent flex gap-2"}>
                    <span className="opacity-30">{chat.role === 'user' ? 'GUEST>' : 'AI$'}</span>
                    <span className="leading-relaxed">{chat.text}</span>
                  </div>
                ))}

                {isTyping && (
                  <div className="text-accent/40 italic animate-pulse flex gap-2">
                    <span>AI$</span>
                    <span>Analyzing neural nodes...</span>
                  </div>
                )}
              </CardContent>

              <div className="p-4 bg-[#121212] border-t border-white/10">
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <span className="text-accent/50 mt-2 ml-2 font-mono text-xs">{'>'}</span>
                  <Input 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Enter command (e.g. 'tell me about your C++ skills')"
                    className="bg-transparent border-none text-white focus-visible:ring-0 font-mono text-xs h-9"
                    disabled={isTyping}
                  />
                  <Button type="submit" size="sm" variant="ghost" className="text-accent hover:text-accent hover:bg-white/5" disabled={isTyping}>
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
