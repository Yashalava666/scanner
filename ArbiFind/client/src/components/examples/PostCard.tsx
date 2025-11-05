import { useState } from "react";
import PostCard from "../PostCard";
import speakerImg from "@assets/generated_images/Bluetooth_speaker_product_photo_d66290a6.png";

export default function PostCardExample() {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <PostCard
      id="1"
      title="Premium Wireless Bluetooth Speaker"
      price={8999}
      imageUrl={speakerImg}
      postUrl="https://example.com"
      location="San Francisco, CA"
      createdAt={new Date(Date.now() - 1000 * 60 * 45)}
      isLiked={isLiked}
      onLikeToggle={() => setIsLiked(!isLiked)}
    />
  );
}
