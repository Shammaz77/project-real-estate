import { Facebook, Instagram, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";

interface TeamMemberCardProps {
  image: string;
  name: string;
  role: string;
  description: string;
  className?: string;
}

const TeamMemberCard = ({
  image,
  name,
  role,
  description,
  className,
}: TeamMemberCardProps) => {
  return (
    <div className={cn("text-center", className)}>
      <div className="relative mb-4 inline-block">
        <img
          src={image}
          alt={name}
          className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-lg mx-auto"
        />
      </div>
      <h3 className="font-serif font-semibold text-lg text-foreground mb-1">
        {name}
      </h3>
      <p className="text-primary text-sm font-medium mb-2">{role}</p>
      <p className="text-muted-foreground text-sm mb-4 max-w-xs mx-auto">
        {description}
      </p>
      <div className="flex justify-center gap-3">
        <a
          href="#"
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
        >
          <Facebook className="w-4 h-4" />
        </a>
        <a
          href="#"
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
        >
          <Instagram className="w-4 h-4" />
        </a>
        <a
          href="#"
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
        >
          <Twitter className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default TeamMemberCard;
