import { MapPin, Clock, Check, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import BookingDialog from "@/components/BookingDialog";

interface HolidayCardProps {
  image: string;
  title: string;
  description: string;
  destination: string;
  duration: string;
  price: number;
  inclusions?: string[];
  highlights?: string[];
  className?: string;
}

const HolidayCard = ({
  image,
  title,
  description,
  destination,
  duration,
  price,
  inclusions = [],
  highlights = [],
  className,
}: HolidayCardProps) => {
  return (
    <div
      className={cn(
        "bg-card rounded-xl overflow-hidden border border-border shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        {/* Destination Badge */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white bg-primary flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {destination}
        </span>
        {/* Duration Badge */}
        <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-gray-800 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {duration}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif font-semibold text-foreground text-lg mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {description}
        </p>

        {/* Highlights */}
        {highlights.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">
              Highlights
            </p>
            <div className="flex flex-wrap gap-1">
              {highlights.slice(0, 3).map((highlight, index) => (
                <span
                  key={index}
                  className="text-xs bg-muted px-2 py-0.5 rounded-full"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Inclusions */}
        {inclusions.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">
              Inclusions
            </p>
            <ul className="space-y-1">
              {inclusions.slice(0, 3).map((inclusion, index) => (
                <li
                  key={index}
                  className="text-sm text-muted-foreground flex items-center gap-2"
                >
                  <Check className="w-3 h-3 text-green-600" />
                  {inclusion}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Price and CTA */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t">
          <div>
            <span className="text-xs text-muted-foreground block">
              Starting from
            </span>
            <div className="flex items-center">
              <IndianRupee className="w-4 h-4 text-primary" />
              <span className="text-xl font-bold text-primary">{price}</span>
              <span className="text-muted-foreground text-sm ml-1">/ person</span>
            </div>
          </div>
          <BookingDialog tourTitle={title}>
            <Button
              size="sm"
              className="bg-primary text-white hover:bg-primary/90"
            >
              Book Now
            </Button>
          </BookingDialog>
        </div>
      </div>
    </div>
  );
};

export default HolidayCard;
