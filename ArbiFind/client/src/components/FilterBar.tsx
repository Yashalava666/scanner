import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type SortOption = "newest" | "oldest" | "price-low" | "price-high";

interface FilterBarProps {
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const sortLabels: Record<SortOption, string> = {
  newest: "Newest First",
  oldest: "Oldest First",
  "price-low": "Price: Low to High",
  "price-high": "Price: High to Low",
};

export default function FilterBar({ sortBy, onSortChange }: FilterBarProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[13px] text-muted-foreground font-medium">
        Sort by
      </span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            data-testid="button-sort"
          >
            <span className="text-[15px]">{sortLabels[sortBy]}</span>
            <ArrowUpDown className="h-3.5 w-3.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem
            onClick={() => onSortChange("newest")}
            data-testid="option-sort-newest"
          >
            Newest First
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onSortChange("oldest")}
            data-testid="option-sort-oldest"
          >
            Oldest First
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onSortChange("price-low")}
            data-testid="option-sort-price-low"
          >
            Price: Low to High
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onSortChange("price-high")}
            data-testid="option-sort-price-high"
          >
            Price: High to Low
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
