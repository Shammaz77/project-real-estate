import { Link } from "react-router-dom";
import { Utensils, Coffee, Stethoscope, GraduationCap, Building2, Sparkles, Scissors, ShoppingBag } from "lucide-react";

const categories = [
  {
    icon: Utensils,
    name: "Restaurants",
    count: "2,380 listings",
    path: "/listings/restaurants",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    borderColor: "group-hover:border-orange-300",
  },
  {
    icon: Coffee,
    name: "Cafes",
    count: "1,850 listings",
    path: "/listings/cafes",
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "group-hover:border-amber-300",
  },
  {
    icon: Stethoscope,
    name: "Healthcare & Clinics",
    count: "1,140 listings",
    path: "/listings/healthcare",
    color: "text-red-500",
    bgColor: "bg-red-50",
    borderColor: "group-hover:border-red-300",
  },
  {
    icon: GraduationCap,
    name: "Education & Schools",
    count: "870 listings",
    path: "/listings/education",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    borderColor: "group-hover:border-blue-300",
  },
  {
    icon: Building2,
    name: "Real Estate",
    count: "3,210 listings",
    path: "/listings/real-estate",
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
    borderColor: "group-hover:border-emerald-300",
  },
  {
    icon: Sparkles,
    name: "Beauty & Wellness",
    count: "1,650 listings",
    path: "/listings/beauty",
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    borderColor: "group-hover:border-pink-300",
  },
  {
    icon: Scissors,
    name: "Salons & Spas",
    count: "980 listings",
    path: "/listings/salons",
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    borderColor: "group-hover:border-purple-300",
  },
  {
    icon: ShoppingBag,
    name: "Shopping & Retail",
    count: "2,100 listings",
    path: "/listings/shopping",
    color: "text-cyan-500",
    bgColor: "bg-cyan-50",
    borderColor: "group-hover:border-cyan-300",
  },
];

const ServicesGrid = () => {
  return (
    <section className="py-16 md:py-20 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-coral mb-3 block">
            Browse by Category
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">
            Explore <span className="text-coral">Categories</span>
          </h2>
          <p className="text-muted-foreground mt-2 font-light">
            Discover the best businesses across various categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className={`group relative bg-white rounded-2xl border border-border p-6 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${category.borderColor} overflow-hidden`}
            >
              {/* Bottom border animation */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${category.color.replace('text-', 'bg-')} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />

              {/* Icon */}
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${category.bgColor} flex items-center justify-center transition-all duration-300 group-hover:scale-110`}>
                <category.icon className={`w-8 h-8 ${category.color}`} />
              </div>

              {/* Name */}
              <h3 className="font-semibold text-primary mb-1 text-sm">
                {category.name}
              </h3>

              {/* Count */}
              <span className="text-xs text-muted-foreground">
                {category.count}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
