import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://biswas.me/photos", images: ["https://biswas.me/anshuman-biswas-autumn-portrait.jpg", "https://biswas.me/me_new.jpg", "https://biswas.me/profile-cutout.png", "https://biswas.me/me.jpg"], changeFrequency: "monthly", priority: 0.7 },
    {
      url: "https://biswas.me/",
     
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://biswas.me/blog",
     
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: "https://biswas.me/resume",
     
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}

