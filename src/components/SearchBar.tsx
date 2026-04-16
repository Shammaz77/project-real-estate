import { Search } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
}

const SearchBar = ({ placeholder = "Search locations" }: SearchBarProps) => {
  return (
    <div className="relative inline-block">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      <input
        type="text"
        placeholder={placeholder}
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;
