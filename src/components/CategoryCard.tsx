import { cn } from "@/lib/utils";

interface CategoryCardProps {
  image: string;
  title: string;
  count?: string;
  className?: string;
}

const CategoryCard = ({ image, title, count, className }: CategoryCardProps) => {
  return (
    <div
      className={cn(
        "flex-shrink-0 flex flex-col items-center gap-3 cursor-pointer group p-4 rounded-2xl hover:bg-secondary/50 transition-all duration-300",
        className
      )}
    >
      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-3 border-secondary group-hover:border-primary/50 transition-all duration-300 shadow-md group-hover:shadow-xl">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
      </div>
      <div className="text-center">
        <span className="text-sm font-semibold text-foreground text-center group-hover:text-primary transition-colors block">
          {title}
        </span>
        {count && (
          <span className="text-xs text-muted-foreground">{count}</span>
        )}
      </div>
    </div>
  );
};

export default CategoryCard;
