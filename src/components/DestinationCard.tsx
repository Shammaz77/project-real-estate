import { cn } from "@/lib/utils";

interface DestinationCardProps {
  image: string;
  title: string;
  subtitle: string;
  rating?: number;
  className?: string;
}

const DestinationCard = ({
  image,
  title,
  subtitle,
  rating,
  className,
}: DestinationCardProps) => {
  return (
    <div
      className={cn(
        "relative rounded-xl overflow-hidden cursor-pointer group",
        className
      )}
    >
      <div className="aspect-[3/4] md:aspect-[4/5]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      {/* Rating */}
      {rating && (
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-md px-2 py-1">
          <span className="text-sm font-semibold text-primary">{rating}</span>
        </div>
      )}
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-white font-serif font-semibold text-lg mb-1">
          {title}
        </h3>
        <span className="inline-block bg-coral/90 text-white text-xs font-medium px-2 py-1 rounded">
          {subtitle}
        </span>
      </div>
    </div>
  );
};

export default DestinationCard;
