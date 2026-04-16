import { cn } from "@/lib/utils";

interface LocationCardProps {
  image: string;
  title: string;
  activities: number;
  className?: string;
}

const LocationCard = ({
  image,
  title,
  activities,
  className,
}: LocationCardProps) => {
  return (
    <div
      className={cn(
        "relative rounded-xl overflow-hidden cursor-pointer group h-48 md:h-56",
        className
      )}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      {/* Content */}
      <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
        <span className="bg-primary text-white text-xs font-medium px-3 py-1 rounded-md">
          {title}
        </span>
        <span className="bg-white text-primary text-xs font-medium px-3 py-1 rounded-md">
          {activities} Activities
        </span>
      </div>
    </div>
  );
};

export default LocationCard;
