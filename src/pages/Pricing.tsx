import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Github, Star, Mail } from "lucide-react";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const pricingTiers = [
    {
      name: "FREE",
      subtitle: "Open Source",
      price: "$0",
      period: "forever",
      badge: "⭐ Most Popular",
      description: "Self-hosted dengan API keys sendiri",
      features: [
        "Self-hosted (unlimited)",
        "Full source code access",
        "All core features",
        "Unlimited projects",
        "Unlimited nodes",
        "AI Agents (with your API key)",
        "Export JSON/Markdown",
        "Community support",
        "MIT License"
      ],
      cta: "Clone from GitHub",
      ctaIcon: <Github className="h-4 w-4" />,
      highlight: true,
      link: "https://github.com/XenchinRyu7/SkripsiMate"
    },
    {
      name: "STARTER",
      subtitle: "Cloud Hosted",
      price: billingCycle === "monthly" ? "$9" : "$7.20",
      period: billingCycle === "monthly" ? "/month" : "/month",
      badge: "🚧 Coming Soon",
      description: "Cloud hosting tanpa setup",
      features: [
        "Everything in FREE, plus:",
        "Cloud hosting (no setup!)",
        "Managed infrastructure",
        "Auto-backups daily",
        "SSL & security",
        "5 projects",
        "500 nodes per project",
        "Email support",
        "1000 API requests/month"
      ],
      cta: "Coming Soon",
      ctaIcon: null,
      highlight: false,
      disabled: true
    },
    {
      name: "PRO",
      subtitle: "Cloud Hosted",
      price: billingCycle === "monthly" ? "$29" : "$23.20",
      period: billingCycle === "monthly" ? "/month" : "/month",
      badge: "🚧 Coming Soon",
      description: "Untuk teams dan power users",
      features: [
        "Everything in STARTER, plus:",
        "Unlimited projects",
        "5,000 nodes per project",
        "3 team members",
        "Priority support (< 4h)",
        "10,000 API requests/month",
        "50GB storage",
        "Custom domain",
        "Advanced analytics"
      ],
      cta: "Coming Soon",
      ctaIcon: null,
      highlight: false,
      disabled: true
    },
    {
      name: "ENTERPRISE",
      subtitle: "Custom",
      price: "Contact Us",
      period: "",
      badge: "🚧 Coming Soon",
      description: "Untuk universities & institutions",
      features: [
        "Everything in PRO, plus:",
        "Unlimited everything",
        "Unlimited team members",
        "Dedicated infrastructure",
        "99.9% SLA guarantee",
        "24/7 phone support",
        "Custom integrations",
        "White-label solution",
        "Training & onboarding"
      ],
      cta: "Coming Soon",
      ctaIcon: null,
      highlight: false,
      disabled: true
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        {/* Hero */}
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
            Pricing yang Fleksibel
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Mulai gratis, upgrade kalau butuh. Open-source = self-host forever FREE!
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-2 glass-card rounded-full">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full transition-all ${
                billingCycle === "monthly"
                  ? "bg-gradient-to-r from-primary to-primary-dark text-white"
                  : "text-foreground hover:text-primary"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-full transition-all ${
                billingCycle === "yearly"
                  ? "bg-gradient-to-r from-primary to-primary-dark text-white"
                  : "text-foreground hover:text-primary"
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`glass-card rounded-2xl p-6 relative ${
                tier.highlight ? "ring-2 ring-primary shadow-xl scale-105" : ""
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-primary-dark text-white text-xs font-semibold rounded-full">
                  {tier.badge}
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{tier.subtitle}</p>
                <div className="mb-2">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.period && <span className="text-muted-foreground ml-1">{tier.period}</span>}
                </div>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-6">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    {feature.includes("plus:") ? (
                      <span className="font-semibold text-foreground">{feature}</span>
                    ) : (
                      <>
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  tier.highlight
                    ? "bg-gradient-to-r from-primary to-primary-dark hover:opacity-90"
                    : ""
                }`}
                variant={tier.highlight ? "default" : "outline"}
                onClick={() => tier.link && window.open(tier.link, "_blank")}
                disabled={tier.disabled}
              >
                {tier.ctaIcon && <span className="mr-2">{tier.ctaIcon}</span>}
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-semibold mb-2">Apa bedanya FREE vs STARTER?</h3>
              <p className="text-sm text-muted-foreground">
                FREE = self-hosted (butuh setup sendiri dengan API keys). STARTER = cloud-hosted (langsung pakai, tanpa setup).
              </p>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-semibold mb-2">Apakah data saya aman?</h3>
              <p className="text-sm text-muted-foreground">
                100%! Self-hosted = full control atas data. Cloud = encrypted + daily backup + GDPR compliant.
              </p>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-semibold mb-2">Bisa upgrade/downgrade kapan saja?</h3>
              <p className="text-sm text-muted-foreground">
                Yes! No lock-in. Cancel anytime tanpa penalty.
              </p>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-semibold mb-2">API key FREE tier Gemini cukup?</h3>
              <p className="text-sm text-muted-foreground">
                Untuk personal use, cukup! Tapi ada rate limit. Untuk production, kami recommend cloud hosting.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <div className="glass-card p-6 rounded-xl">
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                🔒 SSL Encrypted
              </div>
              <div className="flex items-center gap-2">
                🛡️ GDPR Compliant
              </div>
              <div className="flex items-center gap-2">
                ☁️ 99.9% Uptime
              </div>
              <div className="flex items-center gap-2">
                🇮🇩 Made in Indonesia
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
