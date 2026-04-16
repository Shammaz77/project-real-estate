import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import TourCard from "@/components/TourCard";

// Import images
import heroDubai from "@/assets/hero-dubai.jpg";

// Static Data
const packages = [
  { id: "1", name: "Dubai Explorer Package", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400", reviews: 312, days: 5, nights: 4, rate: 45000 },
  { id: "2", name: "Maldives Honeymoon", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400", reviews: 245, days: 6, nights: 5, rate: 85000 },
  { id: "3", name: "Thailand Adventure", image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=400", reviews: 189, days: 7, nights: 6, rate: 55000 },
  { id: "4", name: "India Golden Triangle", image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400", reviews: 156, days: 8, nights: 7, rate: 35000 },
  { id: "5", name: "Abu Dhabi City Tour", image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=400", reviews: 98, days: 3, nights: 2, rate: 25000 },
  { id: "6", name: "Bali Paradise Escape", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400", reviews: 267, days: 7, nights: 6, rate: 65000 },
];

const activitiesList = [
  { id: "1", title: "Desert Safari", image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=400" },
  { id: "2", title: "Dhow Cruise Dinner", image: "https://images.unsplash.com/photo-1580541631950-7282082b53ce?w=400" },
  { id: "3", title: "Skydiving", image: "https://images.unsplash.com/photo-1601024445121-e5b82f060f86?w=400" },
  { id: "4", title: "Jet Ski Adventure", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400" },
  { id: "5", title: "Hot Air Balloon", image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=400" },
  { id: "6", title: "Scuba Diving", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400" },
  { id: "7", title: "Mountain Hiking", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400" },
  { id: "8", title: "City Walking Tour", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400" },
];

const Regions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <HeroSection
        backgroundImage={heroDubai}
        title="Explore World with FR Travels"
        subtitle="Bringing your dream tour to reality with our expertise!"
        height="medium"
      />

      {/* Packages Section */}
      <section className="py-12 md:py-16 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
              Explore Our Collection
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
              Tour <span className="text-coral">Packages</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {packages.map((pkg) => (
              <TourCard
                key={pkg.id}
                image={pkg.image}
                title={pkg.name}
                duration={`${pkg.days} days ${pkg.nights} nights`}
                guests="4-6 guest"
                price={pkg.rate}
                rating={4.96}
                reviews={pkg.reviews}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
              Things to Do
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
              Popular <span className="text-coral">Activities</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {activitiesList.map((activity) => (
              <div
                key={activity.id}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold text-lg">{activity.title}</h3>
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

export default Regions;
