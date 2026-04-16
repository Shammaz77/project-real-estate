import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3 } from "lucide-react";

const CTABanner = () => {
  return (
    <section className="py-12 md:py-16 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative bg-primary rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden">
          {/* Radial Gradient Accents */}
          <div
            className="absolute -top-20 -right-20 w-80 h-80 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)',
            }}
          />

          {/* Content */}
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Text */}
            <div className="text-center lg:text-left">
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
                For Business Owners
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                Grow Your Business<br className="hidden md:block" /> With Our Directory
              </h2>
              <p className="text-white/60 font-light max-w-lg">
                Reach 98,000+ monthly visitors actively looking for businesses like yours across the UAE. Get discovered, build trust, and grow.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 mt-6">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-coral" />
                  <span className="text-white/80 text-sm">10x more visibility</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                  <span className="text-white/80 text-sm">Free basic listing</span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link to="/contact">
                <Button className="bg-white text-primary hover:bg-white/90 px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                  List Your Business
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button
                  variant="outline"
                  className="bg-transparent border-white/20 text-white/80 hover:text-white hover:border-white/40 hover:bg-white/5 px-6 py-3 rounded-full font-medium"
                >
                  View Plans
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
