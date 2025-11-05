import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import KeywordChipInput from "@/components/KeywordChipInput";
import { Save, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

interface FilterConfig {
  include: string[];
  exclude: string[];
  priceMin: number | null;
  priceMax: number | null;
}

export default function Filters() {
  const { toast } = useToast();
  const [includeKeywords, setIncludeKeywords] = useState<string[]>([]);
  const [excludeKeywords, setExcludeKeywords] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  const { data: filters, isLoading } = useQuery<FilterConfig>({
    queryKey: ["/api/filters"],
  });

  useEffect(() => {
    if (filters) {
      setIncludeKeywords(filters.include);
      setExcludeKeywords(filters.exclude);
      setPriceMin(filters.priceMin?.toString() || "");
      setPriceMax(filters.priceMax?.toString() || "");
    }
  }, [filters]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/filters", {
        method: "POST",
        body: JSON.stringify({
          include: includeKeywords,
          exclude: excludeKeywords,
          priceMin: priceMin ? parseFloat(priceMin) : null,
          priceMax: priceMax ? parseFloat(priceMax) : null,
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to save filters");
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/filters"] });
      toast({
        title: "Saved",
        description: "Filter settings have been updated",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save filters",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    saveMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
          <div className="px-4 pt-3 pb-4">
            <h1 className="text-[34px] font-bold tracking-tight">Filters</h1>
          </div>
        </header>
        <main className="px-4 py-4">
          <div className="max-w-2xl mx-auto">
            <Card className="p-6 animate-pulse">
              <div className="h-40 bg-muted rounded" />
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="px-4 pt-3 pb-4">
          <h1 className="text-[34px] font-bold tracking-tight">Filters</h1>
        </div>
      </header>

      <main className="px-4 py-4">
        <div className="max-w-2xl mx-auto space-y-4">
          <Card className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Keyword Filters</h2>
              
              <div className="space-y-4">
                <KeywordChipInput
                  keywords={includeKeywords}
                  onChange={setIncludeKeywords}
                  placeholder="e.g., camera, laptop, vintage"
                  label="Include Keywords (match any)"
                />

                <KeywordChipInput
                  keywords={excludeKeywords}
                  onChange={setExcludeKeywords}
                  placeholder="e.g., broken, damaged, parts"
                  label="Exclude Keywords (filter out)"
                />
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold mb-4">Price Range</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price-min">Minimum Price</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="price-min"
                      type="number"
                      value={priceMin}
                      onChange={(e) => setPriceMin(e.target.value)}
                      placeholder="0.00"
                      className="pl-9"
                      data-testid="input-price-min"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price-max">Maximum Price</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="price-max"
                      type="number"
                      value={priceMax}
                      onChange={(e) => setPriceMax(e.target.value)}
                      placeholder="No limit"
                      className="pl-9"
                      data-testid="input-price-max"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <Button
                onClick={handleSave}
                disabled={saveMutation.isPending}
                className="w-full gap-2"
                data-testid="button-save-filters"
              >
                <Save className="h-4 w-4" />
                {saveMutation.isPending ? "Saving..." : "Save Filters"}
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
