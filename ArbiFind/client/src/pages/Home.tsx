import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import PostCard from "@/components/PostCard";
import SearchBar from "@/components/SearchBar";
import FilterBar, { SortOption } from "@/components/FilterBar";
import { Package, Heart } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import type { Post } from "@shared/schema";

interface FilterConfig {
  include: string[];
  exclude: string[];
  priceMin: number | null;
  priceMax: number | null;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [likedPostIds, setLikedPostIds] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState("all");

  const { data: rawPosts = [], isLoading: postsLoading } = useQuery<Post[]>({
    queryKey: ["/api/alerts"],
  });

  // Convert createdAt strings to Date objects
  const posts = useMemo(() => {
    return rawPosts.map((post) => ({
      ...post,
      createdAt: new Date(post.createdAt),
    }));
  }, [rawPosts]);

  const { data: filterConfig } = useQuery<FilterConfig>({
    queryKey: ["/api/filters"],
  });

  const handleLikeToggle = (postId: string) => {
    setLikedPostIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const applyFilters = (post: Post): boolean => {
    if (!filterConfig) return true;

    const searchText = `${post.title} ${post.description}`.toLowerCase();

    // Include keywords filter (must match at least one if any are specified)
    if (filterConfig.include.length > 0) {
      const matchesInclude = filterConfig.include.some((keyword) =>
        searchText.includes(keyword.toLowerCase())
      );
      if (!matchesInclude) return false;
    }

    // Exclude keywords filter (must not match any)
    if (filterConfig.exclude.length > 0) {
      const matchesExclude = filterConfig.exclude.some((keyword) =>
        searchText.includes(keyword.toLowerCase())
      );
      if (matchesExclude) return false;
    }

    // Price range filter
    const priceInDollars = post.price / 100;
    if (filterConfig.priceMin !== null && priceInDollars < filterConfig.priceMin) {
      return false;
    }
    if (filterConfig.priceMax !== null && priceInDollars > filterConfig.priceMax) {
      return false;
    }

    return true;
  };

  const filteredAndSortedPosts = useMemo(() => {
    let filtered = posts;

    // Apply global filters from filter config
    filtered = filtered.filter(applyFilters);

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.description.toLowerCase().includes(query) ||
          (post.location?.toLowerCase() || "").includes(query)
      );
    }

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case "newest":
        sorted.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
      case "oldest":
        sorted.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
        break;
      case "price-low":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        sorted.sort((a, b) => b.price - a.price);
        break;
    }

    return sorted;
  }, [posts, searchQuery, sortBy, filterConfig]);

  const likedPosts = useMemo(() => {
    return filteredAndSortedPosts.filter((post) => likedPostIds.has(post.id));
  }, [filteredAndSortedPosts, likedPostIds]);

  const postsToDisplay = activeTab === "liked" ? likedPosts : filteredAndSortedPosts;

  if (postsLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
          <div className="px-4 pt-3 pb-2">
            <h1 className="text-[34px] font-bold tracking-tight mb-3">Deals</h1>
          </div>
        </header>
        <main className="px-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-card rounded-lg animate-pulse" />
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* iOS-style Navigation Bar */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="px-4 pt-3 pb-2">
          <h1 className="text-[34px] font-bold tracking-tight mb-3">
            Deals
          </h1>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search items..."
          />
        </div>
      </header>

      {/* Tabs */}
      <div className="sticky top-[115px] z-40 bg-background/95 backdrop-blur-md border-b">
        <div className="px-4 py-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full grid grid-cols-2 h-10">
              <TabsTrigger value="all" data-testid="tab-all">
                All Posts
              </TabsTrigger>
              <TabsTrigger value="liked" data-testid="tab-liked" className="gap-2">
                <Heart className="h-4 w-4" />
                Liked
                {likedPostIds.size > 0 && (
                  <Badge variant="secondary" className="ml-1 h-5 min-w-5 px-1.5">
                    {likedPostIds.size}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-[171px] z-40 bg-background/95 backdrop-blur-md border-b">
        <div className="px-4 py-3">
          <FilterBar sortBy={sortBy} onSortChange={setSortBy} />
        </div>
      </div>

      {/* Posts Feed */}
      <main className="px-4 py-4">
        {postsToDisplay.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {postsToDisplay.map((post) => (
              <PostCard
                key={post.id}
                {...post}
                isLiked={likedPostIds.has(post.id)}
                onLikeToggle={handleLikeToggle}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            {activeTab === "liked" ? (
              <>
                <Heart className="h-16 w-16 text-muted-foreground/40 mb-4" />
                <h3 className="text-lg font-semibold mb-1">No liked posts</h3>
                <p className="text-sm text-muted-foreground">
                  Posts you like will appear here
                </p>
              </>
            ) : (
              <>
                <Package className="h-16 w-16 text-muted-foreground/40 mb-4" />
                <h3 className="text-lg font-semibold mb-1">No posts found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search or filters
                </p>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
