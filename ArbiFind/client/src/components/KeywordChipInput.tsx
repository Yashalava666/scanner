import { useState } from "react";
import { X, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface KeywordChipInputProps {
  keywords: string[];
  onChange: (keywords: string[]) => void;
  placeholder?: string;
  label?: string;
}

export default function KeywordChipInput({
  keywords,
  onChange,
  placeholder = "Add keyword",
  label,
}: KeywordChipInputProps) {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !keywords.includes(trimmed)) {
      onChange([...keywords, trimmed]);
      setInputValue("");
    }
  };

  const handleRemove = (keyword: string) => {
    onChange(keywords.filter((k) => k !== keyword));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="text-sm font-medium">{label}</label>
      )}
      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1"
          data-testid="input-keyword"
        />
        <Button
          onClick={handleAdd}
          size="icon"
          variant="outline"
          data-testid="button-add-keyword"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      {keywords.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {keywords.map((keyword) => (
            <Badge
              key={keyword}
              variant="secondary"
              className="gap-1.5 pr-1"
              data-testid={`chip-${keyword}`}
            >
              <span>{keyword}</span>
              <button
                onClick={() => handleRemove(keyword)}
                className="hover-elevate active-elevate-2 rounded-sm p-0.5"
                data-testid={`button-remove-${keyword}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
