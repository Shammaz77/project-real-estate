import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Home, TrendingUp } from "lucide-react";

const Cities = () => {
  const cities = [
    {
      id: 1,
      name: "Dubai",
      image: "https://images.unsplash.com/photo-1512915921224-6c1bf1f9eaef?w=500&h=400&fit=crop&q=80",
      properties: "1200+",
      description: "Premier destination with luxury properties, modern infrastructure, and vibrant lifestyle"
    },
    {
      id: 2,
      name: "Abu Dhabi",
      image: "https://images.unsplash.com/photo-1554804806-cbf0c7239052?w=500&h=400&fit=crop&q=80",
      properties: "850+",
      description: "Capital city offering excellent investment opportunities and diverse real estate options"
    },
    {
      id: 3,
      name: "Sharjah",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=400&fit=crop&q=80",
      properties: "650+",
      description: "Cultural hub with affordable properties and growing commercial opportunities"
    },
    {
      id: 4,
      name: "Ajman",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=400&fit=crop&q=80",
      properties: "380+",
      description: "Emerging market with competitive prices and excellent connectivity"
    },
    {
      id: 5,
      name: "Ras Al Khaimah",
      image: "https://images.unsplash.com/photo-1488972915807-d64dbe6920b0?w=500&h=400&fit=crop&q=80",
      properties: "420+",
      description: "Mountain views and natural beauty combined with modern development"
    },
    {
      id: 6,
      name: "Fujairah",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop&q=80",
      properties: "280+",
      description: "Coastal charm with pristine beaches and peaceful living environment"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
              Explore by <span className="text-coral">Location</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Discover properties across all major cities and emirates in UAE
            </p>
          </div>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cities.map((city) => (
              <div
                key={city.id}
                className="group rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <div />
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-2">{city.name}</h3>
                      <p className="text-white/80 text-sm font-medium flex items-center gap-1">
                        <Home className="w-4 h-4" />
                        {city.properties} Properties
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-muted-foreground text-sm mb-4">{city.description}</p>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg group-hover:bg-primary/80 transition-colors">
                    Explore {city.name}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cities;
