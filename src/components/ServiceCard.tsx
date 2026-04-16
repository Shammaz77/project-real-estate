import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import BookingDialog from "@/components/BookingDialog";
import { IndianRupee } from "lucide-react";

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  price?: number;
  priceLabel?: string;
  features?: string[];
  badge?: string;
  badgeColor?: string;
  ctaText?: string;
  className?: string;
}

const ServiceCard = ({
  image,
  title,
  description,
  price,
  priceLabel = "Starting from",
  features = [],
  badge,
  badgeColor = "bg-primary",
  ctaText = "Enquire Now",
  className,
}: ServiceCardProps) => {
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
        {badge && (
          <span
            className={cn(
              "absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white",
              badgeColor
            )}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif font-semibold text-foreground text-lg mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {description}
        </p>

        {/* Features */}
        {features.length > 0 && (
          <ul className="mb-3 space-y-1">
            {features.slice(0, 3).map((feature, index) => (
              <li
                key={index}
                className="text-sm text-muted-foreground flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Price and CTA */}
        <div className="flex items-center justify-between mt-4">
          {price !== undefined && (
            <div>
              <span className="text-xs text-muted-foreground block">
                {priceLabel}
              </span>
              <div className="flex items-center">
                <IndianRupee className="w-4 h-4 text-primary" />
                <span className="text-xl font-bold text-primary">{price}</span>
              </div>
            </div>
          )}
          <BookingDialog tourTitle={title}>
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "text-primary border-primary hover:bg-primary hover:text-primary-foreground",
                !price && "ml-auto"
              )}
            >
              {ctaText}
            </Button>
          </BookingDialog>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
