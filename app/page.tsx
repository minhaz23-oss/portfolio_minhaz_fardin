import Link from "next/link";
import { CheckCircle2, Code2, Bug, Zap, MessageSquare } from "lucide-react";
import FadeIn from "./components/FadeIn";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      {/* Hero Section */}
      <section className="max-w-3xl mx-auto px-6 py-20 md:py-32">
        <div className="space-y-8">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for immediate work
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="space-y-2">
              <p className="text-xl font-medium text-neutral-400">Hi, I&apos;m Minhaz Fardin.</p>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                Fix React & Next.js Bugs Fast <br className="hidden md:block" /> — So Your App Actually Works.
              </h1>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl leading-relaxed">
              Stop losing users to broken code. Built & debugged multiple production-level Next.js apps. I help startups fix critical issues fast.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="#contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors w-full sm:w-auto"
              >
                Describe Your Issue
              </Link>
              <Link 
                href="#work" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 transition-colors w-full sm:w-auto"
              >
                See My Work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problems I Fix */}
      <section className="border-t border-neutral-900 bg-neutral-900/30 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-8">
              <Bug className="w-6 h-6" />
              <h2 className="text-3xl font-bold">Problems I Fix</h2>
            </div>
          </FadeIn>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "React component rendering bugs",
              "Next.js routing & build errors",
              "Firebase authentication issues",
              "API integration failures",
              "UI/CSS layout brokenness",
              "Vercel deployment crashes"
            ].map((problem, i) => (
              <FadeIn key={i} delay={i * 0.1} className="h-full">
                <div className="flex items-center gap-3 p-4 bg-neutral-900 border border-neutral-800 rounded-lg h-full">
                  <CheckCircle2 className="w-5 h-5 text-neutral-500 flex-shrink-0" />
                  <span className="font-medium text-neutral-200">{problem}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl font-bold mb-12">How I Work</h2>
        </FadeIn>
        
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neutral-800 before:to-transparent">
          {[
            { title: "You explain the bug", desc: "Share the repo access or a reproduction video/link." },
            { title: "I review & confirm", desc: "I analyze the code and give you a fixed price & timeline." },
            { title: "I fix & test", desc: "I implement the solution and verify it works locally." },
            { title: "You review & approve", desc: "You confirm the fix on your end. Payment released." }
          ].map((step, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="relative flex items-start group">
                <div className="absolute left-0 top-1 mt-0.5 ml-2.5 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-neutral-800 bg-black group-hover:border-white transition-colors"></div>
                <div className="ml-10">
                  <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                  <p className="text-neutral-400">{step.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Proof of Skill */}
      <section id="work" className="py-20 px-6 border-y border-neutral-900 bg-neutral-950">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-12">
              <Code2 className="w-6 h-6" />
              <h2 className="text-3xl font-bold">Proof of Skill</h2>
            </div>
          </FadeIn>

          <div className="space-y-12">
            {[
              {
                title: "IELTS Prep Platform",
                tech: "Next.js + Firebase",
                problem: "Real-time mock test timer and data sync was lagging, causing user data loss.",
                solution: "Refactored state management to use local persistence + optimistic UI updates.",
                result: "Zero data loss reported, instant feedback for 500+ daily users."
              },
              {
                title: "Matrimony Website",
                tech: "React + Node.js",
                problem: "Search filters were slow and crashing on mobile devices.",
                solution: "Optimized database queries and implemented virtualized lists for rendering results.",
                result: "Page load time dropped from 4s to 0.8s on mobile."
              },
              {
                title: "AI Code Explainer",
                tech: "Next.js API Routes",
                problem: "OpenAI API timeouts on Vercel serverless functions.",
                solution: "Implemented streaming responses and edge functions for long-running tasks.",
                result: "Eliminated 504 timeout errors completely."
              }
            ].map((project, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="border border-neutral-800 p-6 rounded-xl hover:border-neutral-700 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <span className="px-3 py-1 bg-neutral-900 rounded-full text-sm font-mono text-neutral-400 border border-neutral-800">
                      {project.tech}
                    </span>
                  </div>
                  <div className="grid gap-4 text-neutral-300">
                    <p><strong className="text-white">Problem:</strong> {project.problem}</p>
                    <p><strong className="text-white">Solution:</strong> {project.solution}</p>
                    <p><strong className="text-green-400">Result:</strong> {project.result}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-6 h-6" />
            <h2 className="text-3xl font-bold">Why Choose Me</h2>
          </div>
        </FadeIn>
        
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            "Clear, jargon-free communication",
            "Fast turnaround (often < 24h)",
            "Cleaner, maintainable code",
            "No overengineering or upsells"
          ].map((benefit, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-white flex-shrink-0"></div>
                <span className="text-lg font-medium">{benefit}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section id="contact" className="py-20 px-6 bg-neutral-900 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <FadeIn>
            <MessageSquare className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-4xl font-bold">Ready to fix that bug?</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl text-neutral-400">
              Send the bug — I&apos;ll review it today. Don&apos;t let a broken app cost you clients.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="flex flex-col items-center gap-4 pt-4">
              <a 
                href="mailto:minhazfardin25@gmail.com" 
                className="inline-flex items-center justify-center px-8 py-4 text-xl font-bold text-black bg-white rounded-lg hover:bg-neutral-200 transition-colors w-full sm:w-auto min-w-[250px]"
              >
                Describe Your Issue
              </a>
              <div className="flex gap-4">
                <a href="#" className="text-neutral-500 hover:text-white underline underline-offset-4">Fiverr</a>
                <span className="text-neutral-600">|</span>
                <a href="#" className="text-neutral-500 hover:text-white underline underline-offset-4">Upwork</a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-neutral-600 border-t border-neutral-800">
        &copy; {new Date().getFullYear()} Minhaz Fardin. All rights reserved.
      </footer>
    </main>
  );
}
