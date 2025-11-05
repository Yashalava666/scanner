import { useState } from "react";
import FilterBar, { SortOption } from "../FilterBar";

export default function FilterBarExample() {
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  return <FilterBar sortBy={sortBy} onSortChange={setSortBy} />;
}
