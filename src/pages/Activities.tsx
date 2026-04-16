import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import TourCard from "@/components/TourCard";
import FilterBar from "@/components/FilterBar";
import LocationCard from "@/components/LocationCard";
import DestinationCard from "@/components/DestinationCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import images
import cableCar from "@/assets/cable-car.jpg";
import infinityPool from "@/assets/infinity-pool.jpg";
import tajMahal from "@/assets/taj-mahal.jpg";
import sunsetCruise from "@/assets/sunset-cruise.jpg";
import grandMosque from "@/assets/grand-mosque.jpg";
import ferrariWorld from "@/assets/ferrari-world.jpg";
import snorkeling from "@/assets/snorkeling.jpg";
import colorfulCity from "@/assets/colorful-city.jpg";
import dubaiMarina from "@/assets/dubai-marina.jpg";

const tourCards = [
  {
    image: cableCar,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
  {
    image: infinityPool,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
  {
    image: tajMahal,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
  {
    image: sunsetCruise,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
  {
    image: cableCar,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
  {
    image: infinityPool,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
  {
    image: tajMahal,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
  {
    image: sunsetCruise,
    title: "California Sunset/Twilight Boat Cruise",
    duration: "2 days 3 nights",
    guests: "4-6 guest",
    price: 48.25,
    rating: 4.96,
    reviews: 672,
  },
];

const locationCards = [
  { image: cableCar, title: "Yas Island", activities: 1329 },
  { image: ferrariWorld, title: "Yas Island", activities: 1329 },
  { image: snorkeling, title: "Yas Island", activities: 1329 },
  { image: grandMosque, title: "Yas Island", activities: 1329 },
];

const destinations = [
  { image: colorfulCity, title: "Vientam", subtitle: "Waterfall", rating: 3.5 },
  { image: dubaiMarina, title: "Vientam", subtitle: "Waterfall", rating: 3.5 },
  { image: grandMosque, title: "Vientam", subtitle: "Waterfall", rating: 3.5 },
  { image: colorfulCity, title: "Vientam", subtitle: "Waterfall", rating: 3.5 },
  { image: dubaiMarina, title: "Vientam", subtitle: "Waterfall", rating: 3.5 },
  { image: grandMosque, title: "Vientam", subtitle: "Waterfall", rating: 3.5 },
];

const tabs = ["London", "Bangkok", "England", "Singapore", "Italy"];

const Activities = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <HeroSection
        backgroundImage={cableCar}
        title="Sky Drive Packages"
        subtitle="Bringing your dream tour to reality with our expertise!"
        height="medium"
      >
        <div className="flex items-center gap-4">
          <SearchBar />
          <div className="hidden md:flex gap-2">
            <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
        <div className="mt-4">
          <span className="text-white/80 text-lg">Activities</span>
        </div>
      </HeroSection>

      {/* Filters and Tours */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <FilterBar resultsCount={41} resultsLabel="activities" />

          {/* Tour Cards */}
          <div className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
              {tourCards.map((tour, index) => (
                <TourCard key={index} {...tour} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Sights Near Ferrari World */}
      <section className="py-8 md:py-12 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="section-title mb-6">
            Top Sights Near Ferrari World Abu Dhabi
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {locationCards.map((location, index) => (
              <LocationCard key={index} {...location} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Destinations */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="section-title mb-4">Trending Destinations</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Sost brilliant reasons Entrada should be your one-stop-shop!
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Destination Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 stagger-children">
            {destinations.map((destination, index) => (
              <DestinationCard key={index} {...destination} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Activities;
