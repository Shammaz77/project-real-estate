import { Link } from "react-router-dom";

interface City {
  name: string;
  listings: string;
  image: string;
  gradient: string;
}

const cities: City[] = [
  {
    name: "Dubai",
    listings: "4,800+ listings",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=300&fit=crop&q=80",
    gradient: "from-blue-900/90 via-blue-900/50 to-transparent",
  },
  {
    name: "Abu Dhabi",
    listings: "3,200+ listings",
    image: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=400&h=300&fit=crop&q=80",
    gradient: "from-emerald-900/90 via-emerald-900/50 to-transparent",
  },
  {
    name: "Sharjah",
    listings: "2,100+ listings",
    image: "https://images.unsplash.com/photo-1578681041175-9717c638d0b1?w=400&h=300&fit=crop&q=80",
    gradient: "from-purple-900/90 via-purple-900/50 to-transparent",
  },
  {
    name: "Ajman",
    listings: "850+ listings",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=400&h=300&fit=crop&q=80",
    gradient: "from-amber-900/90 via-amber-900/50 to-transparent",
  },
  {
    name: "Ras Al Khaimah",
    listings: "620+ listings",
    image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=400&h=300&fit=crop&q=80",
    gradient: "from-rose-900/90 via-rose-900/50 to-transparent",
  },
];

const DestinationsGrid = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
            Explore by Location
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
            Browse by <span className="text-coral">City</span>
          </h2>
          <p className="text-muted-foreground mt-2 font-light">
            Find the best businesses in your city
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {cities.map((city) => (
            <Link
              key={city.name}
              to={`/city/${city.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="group relative h-[200px] md:h-[240px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Background Image */}
              <img
                src={city.image}
                alt={city.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${city.gradient}`} />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="block text-xl font-bold text-white mb-1">
                  {city.name}
                </span>
                <span className="text-sm text-white/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-coral rounded-full" />
                  {city.listings}
                </span>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationsGrid;
