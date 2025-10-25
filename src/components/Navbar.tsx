import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Github, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/main-logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Docs", path: "/docs" },
    { name: "Pricing", path: "/pricing" },
    { name: "Community", path: "/community" },
    { name: "News", path: "/news" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-white/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img src={logo} alt="SkripsiMate" className="h-8 w-auto transition-transform group-hover:scale-105" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-foreground hover:text-primary transition-colors font-medium relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => window.open("https://github.com/XenchinRyu7/SkripsiMate", "_blank")}
            >
              <Github className="h-4 w-4" />
              <Star className="h-4 w-4 fill-current" />
              <span className="font-semibold">Star</span>
            </Button>
            <Button 
              size="sm" 
              className="bg-gradient-to-r from-primary to-primary-dark hover:opacity-90 transition-opacity"
              onClick={() => window.open("https://console.skripsimate.wrnd.me", "_blank")}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-lg border-t border-white/20 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block py-2 text-foreground hover:text-primary transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-2 border-t border-border">
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => window.open("https://github.com/XenchinRyu7/SkripsiMate", "_blank")}
              >
                <Github className="h-4 w-4" />
                <Star className="h-4 w-4 fill-current" />
                GitHub
              </Button>
              <Button 
                className="w-full bg-gradient-to-r from-primary to-primary-dark"
                onClick={() => window.open("https://console.skripsimate.wrnd.me", "_blank")}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
