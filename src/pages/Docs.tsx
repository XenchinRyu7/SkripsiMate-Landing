import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, BookOpen, Rocket, Settings, Code, GitBranch, HelpCircle } from "lucide-react";

const Docs = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const docSections = [
    {
      category: "Getting Started",
      icon: <Rocket className="h-5 w-5" />,
      items: [
        { title: "Introduction", id: "intro" },
        { title: "Quick Start", id: "quickstart" },
        { title: "Installation", id: "installation" }
      ]
    },
    {
      category: "Features Guide",
      icon: <BookOpen className="h-5 w-5" />,
      items: [
        { title: "AI Agents", id: "ai-agents" },
        { title: "Canvas Board", id: "canvas" },
        { title: "Export & Sharing", id: "export" }
      ]
    },
    {
      category: "Self-Hosting",
      icon: <Settings className="h-5 w-5" />,
      items: [
        { title: "Prerequisites", id: "prerequisites" },
        { title: "Environment Setup", id: "env-setup" },
        { title: "Deployment", id: "deployment" }
      ]
    },
    {
      category: "API Reference",
      icon: <Code className="h-5 w-5" />,
      items: [
        { title: "REST API", id: "rest-api" },
        { title: "Authentication", id: "auth-api" },
        { title: "Rate Limits", id: "rate-limits" }
      ]
    },
    {
      category: "Contributing",
      icon: <GitBranch className="h-5 w-5" />,
      items: [
        { title: "How to Contribute", id: "contribute" },
        { title: "Development Setup", id: "dev-setup" },
        { title: "Code Guidelines", id: "guidelines" }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        {/* Hero */}
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
            Dokumentasi SkripsiMate
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Panduan lengkap dari setup sampai advanced usage
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="🔍 Cari di dokumentasi..."
              className="pl-12 py-6 text-lg glass-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Documentation Layout */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Contents
              </h3>
              <ScrollArea className="h-[600px]">
                <div className="space-y-6">
                  {docSections.map((section, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-2 text-sm font-semibold mb-2 text-primary">
                        {section.icon}
                        {section.category}
                      </div>
                      <ul className="space-y-1 ml-7">
                        {section.items.map((item, idx) => (
                          <li key={idx}>
                            <a
                              href={`#${item.id}`}
                              className="text-sm text-muted-foreground hover:text-primary transition-colors block py-1"
                            >
                              {item.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Introduction */}
            <section id="intro" className="glass-card rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-4">Introduction</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-muted-foreground mb-4">
                  SkripsiMate adalah AI-powered thesis planning platform yang membantu mahasiswa Indonesia menyusun roadmap skripsi dengan bantuan AI Agents.
                </p>
                <h3 className="text-xl font-semibold mb-2">What is SkripsiMate?</h3>
                <p className="text-muted-foreground mb-4">
                  Platform ini menggunakan teknologi cutting-edge seperti Gemini 2.5 Pro, RAG (Retrieval-Augmented Generation), dan React Flow untuk memberikan experience terbaik dalam planning thesis.
                </p>
                <h3 className="text-xl font-semibold mb-2">Why use SkripsiMate?</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                  <li>AI-powered roadmap generation dalam hitungan detik</li>
                  <li>Visual canvas untuk easy understanding</li>
                  <li>Context-aware AI chat dengan RAG technology</li>
                  <li>Export ke JSON/Markdown untuk documentation</li>
                  <li>Open source & free forever (self-hosted)</li>
                </ul>
              </div>
            </section>

            {/* Quick Start */}
            <section id="quickstart" className="glass-card rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-4">Quick Start</h2>
              <div className="space-y-4">
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h3 className="font-semibold mb-2">Step 1: Clone Repository</h3>
                  <div className="bg-background/50 p-3 rounded font-mono text-sm overflow-x-auto">
                    git clone https://github.com/XenchinRyu7/SkripsiMate.git
                  </div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h3 className="font-semibold mb-2">Step 2: Install Dependencies</h3>
                  <div className="bg-background/50 p-3 rounded font-mono text-sm overflow-x-auto">
                    cd SkripsiMate<br />
                    npm install
                  </div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h3 className="font-semibold mb-2">Step 3: Setup Environment Variables</h3>
                  <div className="bg-background/50 p-3 rounded font-mono text-sm overflow-x-auto">
                    cp .env.example .env<br />
                    # Fill in your API keys
                  </div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h3 className="font-semibold mb-2">Step 4: Run Development Server</h3>
                  <div className="bg-background/50 p-3 rounded font-mono text-sm overflow-x-auto">
                    npm run dev
                  </div>
                </div>
              </div>
            </section>

            {/* Installation */}
            <section id="installation" className="glass-card rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-4">Installation</h2>
              <div className="prose prose-slate max-w-none">
                <h3 className="text-xl font-semibold mb-2">System Requirements</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                  <li>Node.js 18 or higher</li>
                  <li>npm or yarn package manager</li>
                  <li>Git for version control</li>
                  <li>API keys: Firebase, Supabase, Gemini AI</li>
                </ul>
                
                <h3 className="text-xl font-semibold mb-2">Environment Variables</h3>
                <p className="text-muted-foreground mb-2">
                  You'll need to setup the following environment variables:
                </p>
                <div className="bg-background/50 p-4 rounded font-mono text-sm overflow-x-auto mb-4">
                  VITE_FIREBASE_API_KEY=your_firebase_api_key<br />
                  VITE_SUPABASE_URL=your_supabase_url<br />
                  VITE_SUPABASE_ANON_KEY=your_supabase_anon_key<br />
                  VITE_GEMINI_API_KEY=your_gemini_api_key
                </div>
              </div>
            </section>

            {/* Self-Hosting */}
            <section id="prerequisites" className="glass-card rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-4">Self-Hosting Guide</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-muted-foreground mb-4">
                  SkripsiMate can be self-hosted completely for FREE using free-tier services.
                </p>
                
                <h3 className="text-xl font-semibold mb-2">Prerequisites</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                  <li>Firebase account (free tier)</li>
                  <li>Supabase project (free tier)</li>
                  <li>Google AI Studio account (for Gemini API)</li>
                  <li>Vercel account for deployment (optional)</li>
                </ul>

                <h3 className="text-xl font-semibold mb-2">Step-by-Step Guide</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <p className="font-medium mb-1">1. Setup Firebase</p>
                    <p className="text-sm text-muted-foreground">Create a new Firebase project and enable Authentication</p>
                  </div>
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <p className="font-medium mb-1">2. Setup Supabase</p>
                    <p className="text-sm text-muted-foreground">Create a new Supabase project and enable pgvector extension</p>
                  </div>
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <p className="font-medium mb-1">3. Get Gemini API Key</p>
                    <p className="text-sm text-muted-foreground">Visit Google AI Studio and generate your free API key</p>
                  </div>
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <p className="font-medium mb-1">4. Deploy to Vercel</p>
                    <p className="text-sm text-muted-foreground">Connect your GitHub repo and deploy with one click</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Help Section */}
            <section className="glass-card rounded-2xl p-8 bg-gradient-to-br from-primary/5 to-primary-dark/5">
              <div className="flex items-start gap-4">
                <HelpCircle className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Need Help?</h3>
                  <p className="text-muted-foreground mb-4">
                    Can't find what you're looking for? Join our community or check out these resources:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a href="https://github.com/XenchinRyu7/SkripsiMate" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                      GitHub Discussions →
                    </a>
                    <a href="#" className="text-primary hover:underline text-sm">
                      Discord Community →
                    </a>
                    <a href="#" className="text-primary hover:underline text-sm">
                      Video Tutorials →
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Docs;
