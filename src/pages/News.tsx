import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";

const News = () => {
  const categories = ["All", "Updates", "Tutorials", "Tips", "Success Stories"];
  
  const blogPosts = [
    {
      slug: "skripsimate-v1-released",
      badge: "🚀 Update",
      title: "SkripsiMate v1.0 Released with AI Agents!",
      excerpt: "We're excited to announce SkripsiMate v1.0 with powerful AI Agents powered by Gemini 2.5 Pro. This release brings context-aware chat, RAG technology, and much more...",
      date: "Dec 24, 2024",
      readTime: "5 min read",
      author: "Saeful Rohman",
      image: "🎉"
    },
    {
      slug: "self-host-guide",
      badge: "📚 Tutorial",
      title: "How to Self-Host SkripsiMate in 10 Minutes",
      excerpt: "Step-by-step guide to deploy SkripsiMate on your own server with free-tier services. Learn how to setup Firebase, Supabase, and get your Gemini API key...",
      date: "Dec 20, 2024",
      readTime: "8 min read",
      author: "Saeful Rohman",
      image: "🛠️"
    },
    {
      slug: "ai-prompts-tips",
      badge: "💡 Tips",
      title: "10 Best Prompts untuk AI Agents",
      excerpt: "Maksimalkan penggunaan AI dengan prompt yang tepat. Berikut tips dari power users tentang cara berkomunikasi efektif dengan AI Agents...",
      date: "Dec 18, 2024",
      readTime: "4 min read",
      author: "Community",
      image: "✨"
    },
    {
      slug: "success-story-ahmad",
      badge: "✨ Success Story",
      title: "Dari Bingung ke Lulus: Story Ahmad dari ITB",
      excerpt: "Bagaimana Ahmad menyelesaikan skripsi dalam 5 bulan dengan bantuan SkripsiMate. Dari planning sampai defense, simak perjalanannya...",
      date: "Dec 15, 2024",
      readTime: "6 min read",
      author: "Ahmad Fauzi",
      image: "🎓"
    },
    {
      slug: "advanced-canvas",
      badge: "📊 Tutorial",
      title: "Advanced Canvas Techniques",
      excerpt: "Master the canvas board with these advanced techniques. Learn keyboard shortcuts, multi-select, auto-formatting, and custom styling...",
      date: "Dec 12, 2024",
      readTime: "7 min read",
      author: "Saeful Rohman",
      image: "🎨"
    },
    {
      slug: "productivity-hacks",
      badge: "🔥 Tips",
      title: "5 Productivity Hacks for Thesis Writing",
      excerpt: "Tingkatkan produktivitas thesis-mu dengan 5 hacks ini. From time management to staying motivated, we've got you covered...",
      date: "Dec 10, 2024",
      readTime: "5 min read",
      author: "Community",
      image: "⚡"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        {/* Hero */}
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
            Latest Updates
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            News, updates, tutorials, dan tips from SkripsiMate team
          </p>
        </div>

        {/* Categories */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category, index) => (
              <Badge 
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className="cursor-pointer hover:bg-primary hover:text-white transition-colors px-4 py-2"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {blogPosts.map((post, index) => (
            <Link 
              key={index}
              to={`/news/${post.slug}`}
              className="glass-card rounded-2xl overflow-hidden hover:scale-105 transition-transform cursor-pointer group block"
            >
              {/* Image/Icon */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary-dark/20 flex items-center justify-center">
                <span className="text-7xl">{post.image}</span>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <Badge variant="secondary" className="mb-3">
                  {post.badge}
                </Badge>
                
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                {/* Meta */}
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{post.author}</span>
                  </div>
                </div>
                
                {/* CTA */}
                <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 text-center bg-gradient-to-br from-primary/5 to-primary-dark/5">
            <div className="text-4xl mb-4">📬</div>
            <h2 className="text-3xl font-bold mb-2">Subscribe to Newsletter</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Dapat update mingguan, tips, dan exclusive content langsung ke inbox!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-4">
              <Input 
                type="email" 
                placeholder="your.email@example.com" 
                className="flex-1"
              />
              <Button className="bg-gradient-to-r from-primary to-primary-dark">
                Subscribe
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground">
              No spam. Unsubscribe anytime. We respect your privacy 🔒
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default News;
