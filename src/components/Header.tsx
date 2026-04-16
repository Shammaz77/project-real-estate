import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, X, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Categories", path: "/categories" },
  { name: "Cities", path: "/cities" },
  { name: "Listings", path: "/listings" },
  { name: "About Us", path: "/about" },
];

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 shadow-sm"
      style={{ backgroundColor: "rgb(255 255 255 / 95%)", backdropFilter: "blur(12px)" }}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[68px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1">
            <span className="text-xl md:text-2xl font-bold text-primary">salaam</span>
            <span className="text-xl md:text-2xl font-bold text-coral">.</span>
            <span className="text-xl md:text-2xl font-bold text-primary">dubai</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "text-muted-foreground hover:text-primary font-medium transition-colors text-sm",
                  location.pathname === item.path && "text-primary"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="ghost"
              className="border border-border hover:bg-secondary hover:border-primary/30 rounded-full px-5 text-sm font-medium"
            >
              Sign in
            </Button>
            <Link to="/contact">
              <Button className="bg-primary text-white hover:bg-primary/90 rounded-full px-5 flex items-center gap-2 text-sm font-semibold">
                <Plus className="w-4 h-4" />
                List Your Business
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-fade-in">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "text-gray-700 hover:text-primary py-2 px-4 rounded-lg transition-colors",
                  location.pathname === item.path && "bg-primary/10 text-primary"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-border">
              <Button
                variant="ghost"
                className="w-full justify-center border border-border hover:bg-secondary rounded-full"
              >
                Sign in
              </Button>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-primary text-white hover:bg-primary/90 rounded-full flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" />
                  List Your Business
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
