import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import { Users, Award, Building2, Heart } from "lucide-react";

// Import images
import heroDubai from "@/assets/hero-dubai.jpg";

const stats = [
  { icon: Building2, value: "12,400+", label: "Businesses Listed" },
  { icon: Users, value: "98K+", label: "Monthly Visitors" },
  { icon: Award, value: "5", label: "UAE Cities Covered" },
  { icon: Heart, value: "4.8", label: "Average Rating" },
];

const team = [
  { name: "Ahmed Al Maktoum", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300" },
  { name: "Sarah Johnson", role: "Head of Operations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300" },
  { name: "Mohammed Hassan", role: "Business Development", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300" },
  { name: "Fatima Al Rashid", role: "Customer Success", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <HeroSection
        backgroundImage={heroDubai}
        title="About Directory.ae"
        subtitle="Connecting people with the best businesses across the UAE since 2020"
        height="small"
      />

      {/* Mission Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
                Our Mission
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Making Business Discovery <span className="text-coral">Simple</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Directory.ae was founded with a simple mission: to help people discover and connect with the best businesses across the UAE. Whether you're looking for a great restaurant, a trusted clinic, or a reliable service provider, we make it easy to find what you need.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We believe in transparency, community-driven reviews, and empowering local businesses to grow. Our platform brings together verified businesses and genuine customer feedback to create a trusted ecosystem for everyone.
              </p>

              {/* Values */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-4 bg-secondary rounded-xl">
                  <h4 className="font-semibold text-primary mb-1">Transparency</h4>
                  <p className="text-sm text-muted-foreground">Real reviews from real customers</p>
                </div>
                <div className="p-4 bg-secondary rounded-xl">
                  <h4 className="font-semibold text-primary mb-1">Community</h4>
                  <p className="text-sm text-muted-foreground">Built by and for the UAE</p>
                </div>
                <div className="p-4 bg-secondary rounded-xl">
                  <h4 className="font-semibold text-primary mb-1">Quality</h4>
                  <p className="text-sm text-muted-foreground">Verified business listings</p>
                </div>
                <div className="p-4 bg-secondary rounded-xl">
                  <h4 className="font-semibold text-primary mb-1">Growth</h4>
                  <p className="text-sm text-muted-foreground">Helping businesses succeed</p>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
                alt="Our Team"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-2xl shadow-xl">
                <span className="text-4xl font-bold">5+</span>
                <p className="text-white/80 text-sm">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center">
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-3xl md:text-4xl font-bold text-white block">{stat.value}</span>
                <span className="text-white/60 text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Meet the <span className="text-coral">People</span> Behind Directory.ae
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-primary">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
