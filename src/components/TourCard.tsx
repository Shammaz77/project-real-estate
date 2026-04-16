import { Heart, Star, Clock, Users, IndianRupee, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import BookingDialog from "@/components/BookingDialog";

interface TourCardProps {
  image: string;
  title: string;
  duration: string;
  guests: string;
  price: number;
  rating: number;
  reviews: number;
  isTopRated?: boolean;
  isFeatured?: boolean;
  isVerified?: boolean;
  className?: string;
}

const TourCard = ({
  image,
  title,
  duration,
  guests,
  price,
  rating,
  reviews,
  isTopRated = false,
  isFeatured = false,
  isVerified = false,
  className,
}: TourCardProps) => {
  return (
    <div
      className={cn(
        "group tour-card bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30",
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isFeatured && (
            <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              Featured
            </span>
          )}
          {isVerified && (
            <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Verified
            </span>
          )}
          {isTopRated && !isFeatured && !isVerified && (
            <span className="badge-top-rated">
              Top Rated
            </span>
          )}
        </div>
        {/* Heart Icon */}
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors">
          <Heart className="w-4 h-4 text-muted-foreground hover:text-coral transition-colors" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category Tag */}
        <span className="text-xs font-semibold uppercase tracking-wide text-coral mb-1.5">
          Tour Package
        </span>
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center gap-4 text-muted-foreground text-sm mb-3">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {guests}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-sm font-medium">{rating}</span>
            <span className="text-xs text-muted-foreground">· {reviews} reviews</span>
          </div>
          <div className="w-7 h-7 rounded-full bg-secondary border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
            <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:text-white transition-colors" />
          </div>
        </div>

        {/* Price & Book */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center">
            <IndianRupee className="w-4 h-4 text-primary" />
            <span className="text-xl font-bold text-primary">{price}</span>
            <span className="text-muted-foreground text-sm ml-1">/ person</span>
          </div>
          <BookingDialog tourTitle={title}>
            <Button
              variant="outline"
              size="sm"
              className="text-primary border-primary hover:bg-primary hover:text-primary-foreground rounded-full"
            >
              Book Now
            </Button>
          </BookingDialog>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
