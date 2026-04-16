import { FileText, ShieldCheck, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Fill the Form",
    description: "Submit your business details through our simple registration form. Add photos, contact info, and services.",
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Verification",
    description: "Our team reviews and verifies your business information to ensure authenticity and quality.",
    color: "bg-amber-500",
    lightColor: "bg-amber-50",
    borderColor: "border-amber-200",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Go Live",
    description: "Once approved, your business goes live on our platform and becomes visible to thousands of users.",
    color: "bg-emerald-500",
    lightColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Grow & Manage",
    description: "Track your performance, respond to reviews, and grow your customer base with our dashboard tools.",
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    borderColor: "border-purple-200",
  },
];

const GetListedSteps = () => {
  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(circle, #1e3a5f 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-coral rounded-full" />
            For Business Owners
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Get Listed in <span className="text-coral">4 Simple Steps</span>
          </h2>
          <p className="text-muted-foreground font-light max-w-2xl mx-auto">
            Join thousands of businesses already growing with us. List your business and reach more customers today.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative group"
            >
              {/* Connector Line (hidden on mobile and last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-border to-transparent z-0" />
              )}

              <div className={`relative bg-white rounded-2xl border ${step.borderColor} p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 z-10`}>
                {/* Step Number Badge */}
                <div className={`absolute -top-3 -right-3 w-10 h-10 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 ${step.lightColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className={`w-8 h-8 ${step.color.replace('bg-', 'text-')}`} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            List Your Business Free
            <span className="text-lg">→</span>
          </a>
          <p className="text-sm text-muted-foreground mt-3">
            No credit card required • Free forever for basic listing
          </p>
        </div>
      </div>
    </section>
  );
};

export default GetListedSteps;
