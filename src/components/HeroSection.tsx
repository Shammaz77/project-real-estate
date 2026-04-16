import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, ChevronDown } from "lucide-react";

interface HeroSectionProps {
  backgroundImage: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  height?: "full" | "medium" | "small";
  showExploreButton?: boolean;
  showSearch?: boolean;
  showStats?: boolean;
  eyebrow?: string;
}

const HeroSection = ({
  backgroundImage,
  title,
  subtitle,
  children,
  height = "medium",
  showExploreButton = false,
  showSearch = false,
  showStats = false,
  eyebrow,
}: HeroSectionProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All UAE");

  const heightClasses = {
    full: "min-h-screen",
    medium: "min-h-[60vh] md:min-h-[70vh]",
    small: "min-h-[40vh] md:min-h-[50vh]",
  };

  const locations = [
    "All UAE",
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "Ajman",
    "Ras Al Khaimah",
  ];

  const stats = [
    { value: "12,400+", label: "Businesses Listed" },
    { value: "5 Cities", label: "Across the UAE" },
    { value: "98K+", label: "Monthly Visitors" },
    { value: "4.8★", label: "Average Rating" },
  ];

  return (
    <section
      className={`relative ${heightClasses[height]} flex items-center overflow-hidden`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/40" />

      {/* Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] z-[1]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Radial Gradient Accents */}
      <div className="absolute inset-0 z-[1]">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%]"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,255,255,0.1) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-20 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Eyebrow Badge */}
          {eyebrow && (
            <span
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6 animate-fade-up backdrop-blur-sm"
              style={{ animationDelay: '0s' }}
            >
              <span className="w-2 h-2 bg-coral rounded-full animate-pulse" />
              {eyebrow}
            </span>
          )}

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              className="text-lg md:text-xl text-white/70 mb-8 font-light animate-fade-up"
              style={{ animationDelay: '0.2s' }}
            >
              {subtitle}
            </p>
          )}

          {/* Search Box */}
          {showSearch && (
            <div
              className="max-w-2xl mx-auto mb-10 animate-fade-up"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex items-center px-4 text-primary">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder="Search businesses, categories, services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 py-4 px-2 text-foreground placeholder:text-muted-foreground outline-none bg-transparent"
                />
                <div className="h-7 w-px bg-border" />
                <div className="relative">
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="appearance-none bg-transparent py-4 px-4 pr-10 text-sm text-muted-foreground cursor-pointer outline-none"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
                <Button className="m-1.5 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold">
                  Search
                </Button>
              </div>
            </div>
          )}

          {showExploreButton && !showSearch && (
            <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-base font-medium rounded-[25px] border border-white/30">
                Explore Now
              </Button>
            </div>
          )}

          {/* Stats */}
          {showStats && (
            <div
              className="flex flex-wrap justify-center gap-6 md:gap-10 mt-10 animate-fade-up"
              style={{ animationDelay: '0.4s' }}
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-6 md:gap-10">
                  <div className="text-center">
                    <span className="block text-2xl md:text-3xl font-bold text-white">
                      {stat.value}
                    </span>
                    <span className="text-xs md:text-sm text-white/50">
                      {stat.label}
                    </span>
                  </div>
                  {index < stats.length - 1 && (
                    <div className="hidden md:block h-10 w-px bg-white/20" />
                  )}
                </div>
              ))}
            </div>
          )}

          {children}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
