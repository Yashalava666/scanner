import { ExternalLink, Clock, MapPin, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

interface PostCardProps {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  postUrl: string;
  location?: string | null;
  createdAt: Date;
  isLiked?: boolean;
  onLikeToggle?: (id: string) => void;
}

export default function PostCard({
  id,
  title,
  price,
  imageUrl,
  postUrl,
  location,
  createdAt,
  isLiked = false,
  onLikeToggle,
}: PostCardProps) {
  const handleLinkClick = () => {
    window.open(postUrl, "_blank", "noopener,noreferrer");
  };

  const handleLikeClick = () => {
    if (onLikeToggle) {
      onLikeToggle(id);
    }
  };

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4 space-y-3">
        <h3
          className="font-semibold text-[17px] leading-snug line-clamp-2"
          data-testid={`text-title`}
        >
          {title}
        </h3>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className="text-[20px] font-bold text-foreground"
              data-testid={`text-price`}
            >
              ${(price / 100).toFixed(2)}
            </span>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleLikeClick}
              data-testid={`button-like-${id}`}
              className={`h-8 w-8 ${isLiked ? "text-destructive" : ""}`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={handleLinkClick}
              data-testid={`button-view-post`}
              className="h-8 w-8"
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[13px] text-muted-foreground">
          <div className="flex items-center gap-1" data-testid={`text-time`}>
            <Clock className="h-3.5 w-3.5" />
            <span>{formatDistanceToNow(createdAt, { addSuffix: true })}</span>
          </div>
          {location && (
            <div className="flex items-center gap-1" data-testid={`text-location`}>
              <MapPin className="h-3.5 w-3.5" />
              <span>{location}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
