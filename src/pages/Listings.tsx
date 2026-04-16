import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Star, MapPin, DollarSign, Bed, Bath } from "lucide-react";
import { useState } from "react";

const Listings = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const listings = [
    {
      id: 1,
      name: "Luxury Penthouse in Downtown Dubai",
      price: 5500000,
      location: "Downtown Dubai",
      bedrooms: 4,
      bathrooms: 3,
      area: 3500,
      image: "https://images.unsplash.com/photo-1512917774080-9b2b6aae4e71?w=500&h=400&fit=crop&q=80",
      rating: 4.9,
      reviews: 45,
      featured: true
    },
    {
      id: 2,
      name: "Modern Villa in Arabian Ranches",
      price: 3200000,
      location: "Arabian Ranches",
      bedrooms: 5,
      bathrooms: 4,
      area: 4200,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=400&fit=crop&q=80",
      rating: 4.8,
      reviews: 32,
      featured: true
    },
    {
      id: 3,
      name: "Spacious Apartment in Marina",
      price: 1800000,
      location: "Dubai Marina",
      bedrooms: 3,
      bathrooms: 2,
      area: 2100,
      image: "https://images.unsplash.com/photo-1545324418-cc1a9a6fded0?w=500&h=400&fit=crop&q=80",
      rating: 4.7,
      reviews: 28,
      featured: false
    },
    {
      id: 4,
      name: "Premium Commercial Space",
      price: 2400000,
      location: "Business Bay",
      bedrooms: 0,
      bathrooms: 4,
      area: 2800,
      image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=400&fit=crop&q=80",
      rating: 4.6,
      reviews: 22,
      featured: true
    },
    {
      id: 5,
      name: "Investment Plot in JBR",
      price: 1500000,
      location: "Jumeirah Beach Residence",
      bedrooms: 2,
      bathrooms: 2,
      area: 1600,
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=500&h=400&fit=crop&q=80",
      rating: 4.8,
      reviews: 19,
      featured: false
    },
    {
      id: 6,
      name: "Executive Apartment in DIFC",
      price: 2100000,
      location: "Dubai International Financial Centre",
      bedrooms: 2,
      bathrooms: 2,
      area: 1900,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop&q=80",
      rating: 4.9,
      reviews: 35,
      featured: true
    },
  ];

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
              Featured <span className="text-coral">Listings</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Discover our handpicked selection of premium properties across Dubai
            </p>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="group rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-card"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={listing.image}
                    alt={listing.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Featured Badge */}
                  {listing.featured && (
                    <div className="absolute top-4 left-4 bg-coral text-white text-xs font-bold px-3 py-1 rounded-full">
                      Featured
                    </div>
                  )}

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(listing.id)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 transition-colors ${
                        favorites.includes(listing.id)
                          ? "fill-coral text-coral"
                          : "text-gray-400"
                      }`}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Title */}
                  <h3 className="text-lg font-bold text-primary mb-2 line-clamp-2 group-hover:text-coral transition-colors">
                    {listing.name}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                    <MapPin className="w-4 h-4" />
                    {listing.location}
                  </div>

                  {/* Features */}
                  <div className="flex gap-4 text-sm text-muted-foreground mb-4 pb-4 border-b border-border">
                    {listing.bedrooms > 0 && (
                      <div className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        {listing.bedrooms} Bed
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Bath className="w-4 h-4" />
                      {listing.bathrooms} Bath
                    </div>
                    <div className="text-sm">{listing.area.toLocaleString()} sqft</div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    <div className="flex items-center gap-0.5">
                      <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                      <span className="font-medium text-sm">{listing.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">({listing.reviews} reviews)</span>
                  </div>

                  {/* Price & Button */}
                  <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-5 h-5 text-coral" />
                      <span className="text-xl font-bold text-primary">
                        {(listing.price / 1000000).toFixed(1)}M
                      </span>
                    </div>
                    <Button
                      className="bg-primary hover:bg-primary/90 text-white text-sm rounded-lg px-4"
                    >
                      View Details
                    </Button>
                  </div>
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

export default Listings;
