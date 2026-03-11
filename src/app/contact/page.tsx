'use client';

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Github, Linkedin, Send, Terminal as TerminalIcon, Sparkles } from "lucide-react";
import Link from "next/link";
import { chatWithAssistant } from "@/ai/flows/portfolio-assistant";

export default function Contact() {
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);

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
      setChatHistory(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try emailing Meghana directly!" }]);
    } finally {
      setIsTyping(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24 max-w-7xl">
      <div className="space-y-16 animate-fade-in">
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-headline font-bold text-primary">Let's Connect</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the future of portfolios. Chat with my AI Assistant or send a traditional message.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Traditional Contact & Info */}
          <div className="space-y-8">
            <Card className="border-none shadow-xl bg-white overflow-hidden">
              <CardHeader className="bg-primary text-white p-6">
                <CardTitle className="text-xl font-headline flex items-center gap-2">
                  <Mail className="h-5 w-5" /> Quick Message
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Name</label>
                      <Input placeholder="Your Name" className="bg-muted/30 border-none focus-visible:ring-accent" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</label>
                      <Input type="email" placeholder="email@example.com" className="bg-muted/30 border-none focus-visible:ring-accent" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Message</label>
                    <Textarea placeholder="What's on your mind?" className="min-h-[120px] bg-muted/30 border-none focus-visible:ring-accent resize-none" />
                  </div>
                  <Button type="button" className="w-full rounded-lg py-6 text-md font-bold btn-glow bg-primary hover:bg-primary/90">
                    Send Message <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link href="https://github.com" target="_blank" className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-accent">
                <Github className="h-6 w-6 text-primary" />
              </Link>
              <Link href="https://linkedin.com" target="_blank" className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-accent">
                <Linkedin className="h-6 w-6 text-[#0077b5]" />
              </Link>
              <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-sm border border-transparent">
                <Mail className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-primary">contact@meghana.dev</span>
              </div>
            </div>
          </div>

          {/* AI Terminal Innovation */}
          <div className="h-full min-h-[500px] lg:min-h-[600px] flex flex-col">
            <Card className="flex-grow flex flex-col border-none shadow-2xl bg-[#0a0a0a] rounded-2xl overflow-hidden ring-1 ring-white/10">
              <CardHeader className="border-b border-white/10 bg-[#121212] px-6 py-4 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5 mr-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <TerminalIcon className="h-4 w-4 text-accent/80" />
                  <span className="text-xs font-mono text-white/60 tracking-wider uppercase">MeghanaBot v1.0.4 — Assistant</span>
                </div>
                <Sparkles className="h-4 w-4 text-accent animate-pulse" />
              </CardHeader>
              
              <CardContent 
                ref={scrollRef}
                className="flex-grow overflow-y-auto p-6 space-y-4 font-mono text-sm scrollbar-thin scrollbar-thumb-white/10"
              >
                <div className="text-accent/60 mb-6">
                  <p>Welcome to Meghana's Interactive Terminal.</p>
                  <p>Initializing neural interface...</p>
                  <p className="text-green-500/80">[SUCCESS] Connection established.</p>
                  <p className="mt-2 text-white/80 italic">"I'm Meghana's AI proxy. Ask me anything about her skills, projects, or how to hire her for 2025 internships."</p>
                </div>

                {chatHistory.map((chat, i) => (
                  <div key={i} className={chat.role === 'user' ? "text-white" : "text-accent"}>
                    <span className="opacity-50 mr-2">{chat.role === 'user' ? '>' : '$'}</span>
                    <span className="leading-relaxed">{chat.text}</span>
                  </div>
                ))}

                {isTyping && (
                  <div className="text-accent/50 italic animate-pulse">
                    $ MeghanaBot is thinking...
                  </div>
                )}
              </CardContent>

              <div className="p-4 bg-[#121212] border-t border-white/10">
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <span className="text-accent mt-2 ml-2 font-mono">{'>'}</span>
                  <Input 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type a command or question..."
                    className="bg-transparent border-none text-white focus-visible:ring-0 font-mono"
                    disabled={isTyping}
                  />
                  <Button type="submit" size="icon" variant="ghost" className="text-accent hover:text-accent hover:bg-white/5" disabled={isTyping}>
                    <Send className="h-4 w-4" />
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
