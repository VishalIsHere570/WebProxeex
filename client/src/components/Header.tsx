import { Menu, Search, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Header Component
 * Design: Dark gaming aesthetic with red accent color
 * - Sticky navigation with logo and controls
 * - Responsive hamburger menu for mobile
 * - Theme toggle and search functionality
 */
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
          <div className="text-2xl font-bold">
            <span className="text-accent">Game</span>
            <span className="text-foreground">Nuv</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-foreground hover:text-accent transition">
            Home
          </a>
          <a href="#" className="text-foreground hover:text-accent transition">
            About
          </a>
          <a href="#" className="text-foreground hover:text-accent transition">
            Contact
          </a>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon">
            <Moon className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="flex flex-col gap-2 p-4">
            <a href="#" className="text-foreground hover:text-accent transition py-2">
              Home
            </a>
            <a href="#" className="text-foreground hover:text-accent transition py-2">
              About
            </a>
            <a href="#" className="text-foreground hover:text-accent transition py-2">
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
