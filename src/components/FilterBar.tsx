import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FilterBarProps {
  resultsCount: number;
  resultsLabel?: string;
}

const FilterBar = ({
  resultsCount,
  resultsLabel = "Regions",
}: FilterBarProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-border p-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <button className="filter-dropdown">
            Price
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="filter-dropdown">
            Languages
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="filter-dropdown">
            Duration
            <ChevronDown className="w-4 h-4" />
          </button>
          <button className="filter-dropdown">
            Time
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Button */}
        <Button variant="outline" size="sm" className="gap-2">
          Filters
          <SlidersHorizontal className="w-4 h-4" />
        </Button>
      </div>

      {/* Results Count and Sort */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{resultsCount}</span>
          {resultsLabel} found
          <span className="w-4 h-4 rounded-full bg-muted flex items-center justify-center text-xs">
            i
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Sort by {resultsLabel}:</span>
          <button className="filter-dropdown py-1.5">
            Recommended
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
