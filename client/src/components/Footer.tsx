import { Facebook, Instagram, MessageCircle, Youtube } from "lucide-react";

/**
 * Footer Component
 * Design: Dark gaming aesthetic
 * - Social media links with icons
 * - Newsletter subscription section
 * - Footer links and copyright
 */
export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      {/* Newsletter Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
            <span className="text-2xl">🔔</span>
          </div>
          <h3 className="text-2xl font-bold text-center">Stay Informed</h3>
          <p className="text-muted-foreground text-center max-w-md">
            Get Notified About Next Update Direct to Your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 px-4 py-3 bg-secondary border border-border rounded text-foreground placeholder-muted-foreground"
            />
            <button className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded hover:opacity-90 transition">
              SUBSCRIBE
            </button>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-border pt-12 mb-12">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            Social Plugin <span className="text-accent text-sm">●</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <a href="#" className="flex items-center gap-3 hover:text-accent transition">
              <Facebook className="w-8 h-8 text-blue-500" />
              <span className="text-blue-400">Facebook</span>
            </a>
            <a href="#" className="flex items-center gap-3 hover:text-accent transition">
              <MessageCircle className="w-8 h-8 text-cyan-500" />
              <span className="text-cyan-400">Telegram</span>
            </a>
            <a href="#" className="flex items-center gap-3 hover:text-accent transition">
              <Instagram className="w-8 h-8 text-pink-500" />
              <span className="text-pink-400">Instagram</span>
            </a>
            <a href="#" className="flex items-center gap-3 hover:text-accent transition">
              <Youtube className="w-8 h-8 text-red-600" />
              <span className="text-red-500">Youtube</span>
            </a>
          </div>
        </div>

        {/* Footer Links */}
        <div className="border-t border-border pt-8 text-center">
          <div className="mb-6 text-accent text-3xl font-bold italic">
            Game<span className="text-foreground">Nuv</span>
          </div>
          <p className="text-muted-foreground mb-4">
            Made with Love by
          </p>
          <p className="text-foreground mb-6">
            Explore Free Fire gaming tips & tricks, resources, and more right here!
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-6 text-sm">
            <a href="#" className="text-foreground hover:text-accent transition">
              Home
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              About
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              Contact us
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              Privacy Policy
            </a>
            <a href="#" className="text-foreground hover:text-accent transition">
              Disclaimer
            </a>
          </div>
          <p className="text-muted-foreground text-sm">
            All Right Reserved Copyright © GameNuv
          </p>
        </div>
      </div>
    </footer>
  );
}
