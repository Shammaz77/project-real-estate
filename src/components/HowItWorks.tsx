import { Search, Star, Phone } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Search & Discover",
    description:
      "Browse thousands of verified businesses by category, city, or keyword. Filter by rating, location, and more.",
  },
  {
    number: "02",
    icon: Star,
    title: "Compare & Review",
    description:
      "Read real customer reviews, view photos, check opening hours and contact details — all in one page.",
  },
  {
    number: "03",
    icon: Phone,
    title: "Connect Directly",
    description:
      "Call, WhatsApp, or get directions with one tap. No middlemen, no commissions — straight to the business.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
            Simple & Fast
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
            How It <span className="text-coral">Works</span>
          </h2>
          <p className="text-muted-foreground mt-2 font-light">
            Find the perfect business in 3 easy steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative p-8 rounded-2xl border border-border bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Background Number */}
              <span className="absolute top-4 right-5 text-6xl font-bold text-secondary select-none leading-none">
                {step.number}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-secondary border border-border flex items-center justify-center mb-6">
                <step.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-primary mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
