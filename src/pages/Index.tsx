import { ArrowRight, Github, Star, Sparkles, LayoutDashboard, RefreshCw, Download, Bot, Brain, Database, Zap, FileJson, Target, MessageSquare, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroMockup from "@/assets/hero-mockup.jpg";

const Index = () => {
  const stats = [
    { number: "1000+", label: "Active Students", icon: TrendingUp },
    { number: "50K+", label: "Tasks Created", icon: Target },
    { number: "95%", label: "Success Rate", icon: Sparkles },
    { number: "< 30s", label: "Avg. Generation", icon: Zap },
  ];

  const steps = [
    {
      number: "01",
      title: "Input Judul & Detail",
      description: "Masukkan judul skripsi, pilih jurusan & timeline, tambahkan konteks tambahan (opsional)",
      icon: "📝",
    },
    {
      number: "02",
      title: "AI Generates Roadmap",
      description: "AI menganalisis dengan Gemini 2.5 Pro. Struktur otomatis: Phase → Step → Substep dengan smart recommendations",
      icon: "🤖",
    },
    {
      number: "03",
      title: "Customize & Execute",
      description: "Drag & drop nodes di canvas, chat dengan AI untuk refinement, export ke JSON/Markdown, track progress real-time",
      icon: "🎨",
    },
  ];

  const features = [
    {
      icon: Bot,
      title: "AI Agents System",
      description: "Chatbot cerdas yang memahami konteks project-mu. Tanya apapun, AI akan bantu!",
      comingSoon: false,
    },
    {
      icon: LayoutDashboard,
      title: "Visual Roadmap Board",
      description: "Canvas interaktif ala Figma. Drag, drop, connect - struktur thesis jadi jelas!",
      comingSoon: false,
    },
    {
      icon: Brain,
      title: "RAG Context Understanding",
      description: "AI pahami seluruh project-mu dengan vector search. Saran jadi lebih relevan!",
      comingSoon: false,
    },
    {
      icon: Download,
      title: "Export Anywhere",
      description: "Download roadmap sebagai JSON atau Markdown. Share ke dosen? Easy!",
      comingSoon: false,
    },
    {
      icon: RefreshCw,
      title: "Real-time Progress",
      description: "Track kemajuan otomatis. Centang substep → step done → phase complete!",
      comingSoon: false,
    },
    {
      icon: Target,
      title: "Smart Suggestions",
      description: "AI suggest missing steps, resources, dan timeline realistis. No more bingung!",
      comingSoon: true,
    },
  ];

  const techStack = [
    { name: "Next.js 16", logo: "⚡" },
    { name: "React 19", logo: "⚛️" },
    { name: "TypeScript", logo: "💙" },
    { name: "Tailwind CSS 4", logo: "🎨" },
    { name: "Gemini AI", logo: "🤖" },
    { name: "Supabase", logo: "🗄️" },
    { name: "Firebase Auth", logo: "🔐" },
    { name: "React Flow", logo: "📊" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Floating shapes background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-lg border border-white/20 shadow-sm mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">🚀 AI-Powered Thesis Planner | Open Source</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 tracking-tight">
              Rencanakan Skripsimu<br />dengan{" "}
              <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                AI Agents
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
              Platform cerdas yang membantu mahasiswa Indonesia menyusun roadmap skripsi dengan bantuan AI. 
              <span className="font-semibold text-foreground"> Gratis, open-source, dan powerful.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary-dark hover:opacity-90 transition-all text-lg px-8 group"
                onClick={() => window.open("https://console.skripsimate.wrnd.me", "_blank")}
              >
                🎯 Mulai Gratis
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-lg px-8 bg-white/50 backdrop-blur-sm hover:bg-white/70"
                onClick={() => window.open("https://github.com/XenchinRyu7/SkripsiMate", "_blank")}
              >
                <Github className="h-5 w-5" />
                <Star className="h-5 w-5 fill-current" />
                GitHub Repo
              </Button>
            </div>

            {/* Feature icons row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-sm">
              {[
                { icon: Bot, text: "AI Agents" },
                { icon: LayoutDashboard, text: "Visual Roadmap" },
                { icon: RefreshCw, text: "Real-time Sync" },
                { icon: FileJson, text: "Export Ready" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 justify-center text-muted-foreground">
                  <item.icon className="h-4 w-4 text-primary" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative max-w-5xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-white/50 backdrop-blur-sm p-2">
              <img 
                src={heroMockup} 
                alt="SkripsiMate Canvas Board" 
                className="w-full h-auto rounded-xl"
              />
            </div>
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary-dark/20 rounded-3xl blur-3xl -z-10 opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="relative group animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <stat.icon className="h-8 w-8 text-primary mb-4" />
                  <div className="text-4xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Cara Kerja SkripsiMate</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Dari nol sampai roadmap lengkap dalam 3 langkah mudah
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative bg-white/70 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-lg hover:shadow-xl transition-all h-full">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <div className="text-5xl font-bold text-primary/20 mb-4">{step.number}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  
                  {/* Arrow connector (except last) */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-primary/30">
                      <ArrowRight className="h-8 w-8" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Fitur Unggulan</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Semua yang kamu butuhkan untuk merencanakan skripsi dengan sempurna
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative group animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all h-full hover:-translate-y-1">
                  {feature.comingSoon && (
                    <div className="absolute -top-2 -right-2 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-semibold rounded-full">
                      Coming Soon
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{feature.description}</p>
                  <a href="#" className="text-primary font-medium text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Dibangun dengan Teknologi Modern</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Stack terbaik untuk performa maksimal
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center group animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{tech.logo}</div>
                <div className="font-semibold text-foreground">{tech.name}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-success/10 border border-success/20">
              <Sparkles className="h-5 w-5 text-success" />
              <span className="font-semibold text-success">100% FREE tier compatible - no credit card needed!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Open Source */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary-dark via-primary to-primary-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Open Source & Free Forever</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              SkripsiMate adalah open-source project. Clone, fork, dan host sendiri dengan API key-mu!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-white animate-fade-up">
              <div className="text-3xl mb-4">📦</div>
              <h3 className="text-2xl font-bold mb-4">Self-Hosted (FREE)</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Clone dari GitHub</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Setup env dengan API keys sendiri</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Full kontrol atas data</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Unlimited projects & users</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Community support</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 text-white animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="text-3xl mb-4">☁️</div>
              <h3 className="text-2xl font-bold mb-4">Cloud Hosted (COMING SOON)</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>No setup required</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Managed infrastructure</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Auto-scaling & backups</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Priority support</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-success mt-1">✓</span>
                  <span>Team collaboration</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 transition-all text-lg px-8 gap-2 group"
              onClick={() => window.open("https://github.com/XenchinRyu7/SkripsiMate", "_blank")}
            >
              <Star className="h-5 w-5 fill-current" />
              Star on GitHub
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-12 border border-white/20 shadow-2xl animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Mulai Rencanakan Skripsimu Hari Ini!
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Gratis, mudah, dan didukung AI. Ribuan mahasiswa sudah memulai.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary-dark hover:opacity-90 text-lg px-8 group"
                onClick={() => window.open("https://console.skripsimate.wrnd.me", "_blank")}
              >
                🚀 Coba Sekarang
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-white/50 hover:bg-white/70">
                📚 Lihat Dokumentasi
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              No credit card required • Open source • Made in Indonesia 🇮🇩
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
