import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import DestinationsGrid from "@/components/DestinationsGrid";
import HowItWorks from "@/components/HowItWorks";
import CTABanner from "@/components/CTABanner";
import GetListedSteps from "@/components/GetListedSteps";
import { Star, MapPin, CheckCircle, ArrowRight } from "lucide-react";

// Import images
import heroDubai from "@/assets/hero-dubai.jpg";

// Static Data - Featured Listings
const featuredListings = [
  {
    id: "1",
    name: "Noura Lebanese Kitchen",
    category: "Restaurant",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
    location: "JLT, Dubai",
    rating: 4.8,
    reviews: 312,
    verified: true,
    featured: true,
  },
  {
    id: "2",
    name: "Emirates Dental Clinic",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400",
    location: "DIFC, Dubai",
    rating: 4.5,
    reviews: 190,
    verified: true,
    featured: false,
  },
  {
    id: "3",
    name: "Horizon International School",
    category: "Education",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400",
    location: "Mirdif, Dubai",
    rating: 4.9,
    reviews: 88,
    verified: true,
    featured: false,
  },
  {
    id: "4",
    name: "Oasis Wellness Spa",
    category: "Beauty & Wellness",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400",
    location: "Marina, Dubai",
    rating: 5.0,
    reviews: 224,
    verified: false,
    featured: true,
  },
  {
    id: "5",
    name: "The Coffee Club",
    category: "Cafe",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400",
    location: "Downtown, Dubai",
    rating: 4.6,
    reviews: 156,
    verified: true,
    featured: false,
  },
  {
    id: "6",
    name: "Golden Keys Real Estate",
    category: "Real Estate",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400",
    location: "Business Bay, Dubai",
    rating: 4.7,
    reviews: 98,
    verified: true,
    featured: true,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <HeroSection
        backgroundImage={heroDubai}
        title="Find the Best Businesses Across the UAE"
        subtitle="Restaurants, clinics, salons, schools & more — all verified and reviewed by the community"
        height="full"
        eyebrow="UAE's #1 Business Directory"
        showSearch
        showStats
      />

      {/* Get Listed Steps - Right After Hero */}
      <GetListedSteps />

      {/* Categories Section */}
      <ServicesGrid />

      {/* Cities Section */}
      <DestinationsGrid />

      {/* Featured Listings */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
                Top Rated
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
                Featured <span className="text-coral">Listings</span>
              </h2>
              <p className="text-muted-foreground mt-2 font-light">
                Handpicked businesses with outstanding reviews
              </p>
            </div>
            <a
              href="/listings"
              className="mt-4 md:mt-0 text-sm font-medium text-primary hover:text-coral transition-colors flex items-center gap-1"
            >
              View all listings <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map((listing) => (
              <a
                key={listing.id}
                href={`/listing/${listing.id}`}
                className="group bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
              >
                {/* Image */}
                <div className="relative h-[160px] overflow-hidden">
                  <img
                    src={listing.image}
                    alt={listing.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {listing.featured && (
                      <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        Featured
                      </span>
                    )}
                    {listing.verified && !listing.featured && (
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Verified
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Category */}
                  <span className="text-xs font-semibold uppercase tracking-wide text-coral">
                    {listing.category}
                  </span>

                  {/* Name */}
                  <h3 className="font-semibold text-primary text-lg mt-1 mb-2 group-hover:text-coral transition-colors">
                    {listing.name}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    {listing.location}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="font-medium text-sm">{listing.rating}</span>
                      <span className="text-muted-foreground text-sm">
                        · {listing.reviews} reviews
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                      <ArrowRight className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <HowItWorks />

      {/* CTA Banner */}
      <CTABanner />

      <Footer />
    </div>
  );
};

export default Index;
