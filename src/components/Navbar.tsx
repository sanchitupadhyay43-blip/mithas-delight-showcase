import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", description: "Fresh traditional sweets" },
    { name: "Menu", path: "/menu", description: "Explore our collection" },
    { name: "About", path: "/about", description: "Our sweet story" },
    { name: "Contact", path: "/contact", description: "Get in touch" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
      <div className="bg-card/80 backdrop-blur-xl rounded-2xl border border-border shadow-lg transition-all duration-300">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-16 px-4 md:px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-serif text-xl font-bold text-foreground hidden sm:block">
              Mithas Delight
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  isActive(link.path)
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button (Desktop) */}
          <Button
            className="hidden md:flex bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 shadow-md"
            size="sm"
          >
            Order Now
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5 text-foreground" />
            ) : (
              <Menu className="h-5 w-5 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Expanded Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="p-4 border-t border-border space-y-2">
            {navLinks.map((link, idx) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block p-4 rounded-xl transition-all ${
                  isActive(link.path)
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/50 hover:bg-muted"
                }`}
                style={{
                  transitionDelay: isMenuOpen ? `${idx * 50}ms` : "0ms",
                }}
              >
                <div className="font-medium">{link.name}</div>
                <div
                  className={`text-sm mt-1 ${
                    isActive(link.path)
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.description}
                </div>
              </Link>
            ))}
            <Button
              className="w-full mt-2 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
              size="sm"
            >
              Order Now
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
