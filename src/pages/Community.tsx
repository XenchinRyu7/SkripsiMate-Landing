import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MessageCircle, Github, Send, Twitter, Users, Code, Palette, Bug } from "lucide-react";

const Community = () => {
  const communityChannels = [
    {
      icon: <MessageCircle className="h-8 w-8" />,
      name: "Discord Server",
      description: "Chat real-time dengan sesama users, share tips, tanya-jawab, dan dapat update terbaru!",
      members: "500+ online members",
      color: "from-indigo-500 to-purple-500",
      link: "#"
    },
    {
      icon: <Github className="h-8 w-8" />,
      name: "GitHub Discussions",
      description: "Forum untuk feature requests, bug reports, dan technical discussions",
      members: "150+ discussions",
      color: "from-gray-700 to-gray-900",
      link: "https://github.com/XenchinRyu7/SkripsiMate"
    },
    {
      icon: <Send className="h-8 w-8" />,
      name: "Telegram Group",
      description: "Group Telegram khusus mahasiswa Indonesia. Bahasa Indonesia friendly!",
      members: "800+ members",
      color: "from-blue-400 to-blue-600",
      link: "#"
    },
    {
      icon: <Twitter className="h-8 w-8" />,
      name: "Twitter Updates",
      description: "Follow untuk update terbaru, tips & tricks, dan success stories",
      members: "300+ followers",
      color: "from-sky-400 to-blue-500",
      link: "#"
    }
  ];

  const contributionWays = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Code Contributions",
      description: "Fix bugs, add features, improve performance",
      items: ["Submit Pull Requests", "Review code", "Write tests"]
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "Design Contributions",
      description: "Make SkripsiMate more beautiful",
      items: ["UI/UX improvements", "Icons & illustrations", "Branding assets"]
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Content Contributions",
      description: "Help others learn and succeed",
      items: ["Write tutorials", "Translate docs", "Create video guides"]
    },
    {
      icon: <Bug className="h-6 w-6" />,
      title: "Testing & Feedback",
      description: "Help us build better product",
      items: ["Report bugs", "Test features", "Provide feedback"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        {/* Hero */}
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
            Join SkripsiMate Community
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Ribuan mahasiswa dan developer membangun bersama
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="glass-card p-4 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-1">1,000+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div className="glass-card p-4 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-1">200+</div>
              <div className="text-sm text-muted-foreground">GitHub Stars</div>
            </div>
            <div className="glass-card p-4 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-1">50+</div>
              <div className="text-sm text-muted-foreground">Contributors</div>
            </div>
            <div className="glass-card p-4 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Community Support</div>
            </div>
          </div>
        </div>

        {/* Community Channels */}
        <div className="max-w-7xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Join Our Channels</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {communityChannels.map((channel, index) => (
              <div key={index} className="glass-card rounded-2xl p-6 hover:scale-105 transition-transform">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${channel.color} flex items-center justify-center text-white mb-4`}>
                  {channel.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{channel.name}</h3>
                <p className="text-sm text-primary mb-3">{channel.members}</p>
                <p className="text-muted-foreground mb-4">{channel.description}</p>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => window.open(channel.link, "_blank")}
                >
                  Join Now
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Showcase */}
        <div className="max-w-7xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-4">Built with SkripsiMate</h2>
          <p className="text-center text-muted-foreground mb-8">Success stories from our community</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="glass-card rounded-xl overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-primary-dark/20 flex items-center justify-center">
                  <span className="text-6xl">📊</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">Analisis Sentimen Twitter dengan BERT</h3>
                  <p className="text-sm text-muted-foreground mb-2">Ahmad Fauzi - ITB</p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-green-500">✅</span>
                    <span className="text-muted-foreground">Completed in 6 months</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline">Submit Your Story</Button>
          </div>
        </div>

        {/* Contributing */}
        <div className="max-w-7xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Become a Contributor</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contributionWays.map((way, index) => (
              <div key={index} className="glass-card rounded-xl p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary mb-4">
                  {way.icon}
                </div>
                <h3 className="font-semibold mb-2">{way.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{way.description}</p>
                <ul className="space-y-2">
                  {way.items.map((item, idx) => (
                    <li key={idx} className="text-sm flex items-center gap-2">
                      <span className="text-primary">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button 
              className="bg-gradient-to-r from-primary to-primary-dark"
              onClick={() => window.open("https://github.com/XenchinRyu7/SkripsiMate/blob/main/CONTRIBUTING.md", "_blank")}
            >
              See Contribution Guide
            </Button>
          </div>
        </div>

        {/* Events */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Upcoming Events</h2>
          <div className="space-y-4">
            <div className="glass-card rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">📅</span>
                    <h3 className="font-semibold text-lg">SkripsiMate Workshop</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Learn AI Agents best practices & advanced canvas techniques</p>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <span>🕐 19:00 WIB</span>
                    <span>📍 Online (Zoom)</span>
                    <span className="text-green-500">🎟️ Free</span>
                  </div>
                </div>
                <Button variant="outline">Register</Button>
              </div>
            </div>
            <div className="glass-card rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🎤</span>
                    <h3 className="font-semibold text-lg">Community Meetup</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Meet fellow users, share experiences, network!</p>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <span>🕐 TBA</span>
                    <span>📍 Jakarta</span>
                    <span className="text-green-500">🎟️ Free</span>
                  </div>
                </div>
                <Button variant="outline">Get Notified</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Community;
