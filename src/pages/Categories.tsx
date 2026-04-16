import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Home, Building2, Warehouse, MapPin, DollarSign, Zap } from "lucide-react";

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Residential",
      icon: Home,
      description: "Apartments, Villas, and Houses",
      count: "2,500+",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=400&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Commercial",
      icon: Building2,
      description: "Office Spaces and Shops",
      count: "1,200+",
      image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=400&fit=crop&q=80",
    },
    {
      id: 3,
      name: "Industrial",
      icon: Warehouse,
      description: "Warehouses and Factories",
      count: "450+",
      image: "https://images.unsplash.com/photo-1587418879595-218cf75f4e87?w=500&h=400&fit=crop&q=80",
    },
    {
      id: 4,
      name: "Land",
      icon: MapPin,
      description: "Plot and Land for Development",
      count: "800+",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=500&h=400&fit=crop&q=80",
    },
    {
      id: 5,
      name: "Investment",
      icon: DollarSign,
      description: "High ROI Investment Properties",
      count: "650+",
      image: "https://images.unsplash.com/photo-1554224311-beee415c201f?w=500&h=400&fit=crop&q=80",
    },
    {
      id: 6,
      name: "Premium",
      icon: Zap,
      description: "Luxury and High-End Properties",
      count: "325+",
      image: "https://images.unsplash.com/photo-1512917774080-9b2b6aae4e71?w=500&h=400&fit=crop&q=80",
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
              Browse by <span className="text-coral">Category</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Find the perfect property in your desired category
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  className="group rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-coral/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-coral" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary">{category.name}</h3>
                        <span className="text-sm text-coral font-medium">{category.count}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-lg">
                      Browse {category.name}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Categories;
