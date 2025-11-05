import { storage } from "./storage";

export async function seedMockData() {
  const mockPosts = [
    {
      title: "Premium Wireless Bluetooth Speaker - Excellent Sound Quality",
      description: "High-quality bluetooth speaker with 12 hours battery life",
      price: 8999,
      imageUrl: "/attached_assets/generated_images/Bluetooth_speaker_product_photo_d66290a6.png",
      postUrl: "https://example.com/post/1",
      location: "San Francisco, CA",
      source: "Craigslist",
    },
    {
      title: "Vintage Leather Messenger Bag - Genuine Leather",
      description: "Handcrafted leather bag with brass hardware",
      price: 12500,
      imageUrl: "/attached_assets/generated_images/Leather_bag_product_photo_96d86d66.png",
      postUrl: "https://example.com/post/2",
      location: "Brooklyn, NY",
      source: "Facebook Marketplace",
    },
    {
      title: "Ergonomic Office Chair - Like New Condition",
      description: "Adjustable office chair with lumbar support",
      price: 24999,
      imageUrl: "/attached_assets/generated_images/Office_chair_product_photo_4a2c3b6c.png",
      postUrl: "https://example.com/post/3",
      location: "Austin, TX",
      source: "OfferUp",
    },
    {
      title: "Professional Mirrorless Camera with Lens Kit",
      description: "Camera in excellent condition with 24-70mm lens",
      price: 89999,
      imageUrl: "/attached_assets/generated_images/Camera_product_photo_af10c4c8.png",
      postUrl: "https://example.com/post/4",
      location: "Seattle, WA",
      source: "Craigslist",
    },
    {
      title: "Designer Sneakers - Limited Edition Colorway",
      description: "Rare sneakers in pristine condition, size 10",
      price: 15999,
      imageUrl: "/attached_assets/generated_images/Sneakers_product_photo_76bc5197.png",
      postUrl: "https://example.com/post/5",
      location: "Los Angeles, CA",
      source: "Mercari",
    },
    {
      title: "Vintage Vinyl Record Player Turntable",
      description: "Restored turntable with new needle and belt",
      price: 18500,
      imageUrl: "/attached_assets/generated_images/Turntable_product_photo_6768b412.png",
      postUrl: "https://example.com/post/6",
      location: "Portland, OR",
      source: "eBay",
    },
  ];

  for (const post of mockPosts) {
    await storage.createPost(post);
  }

  console.log("✓ Seeded mock data");
}
