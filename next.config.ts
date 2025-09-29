import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "picsum.photos",
      "i.pravatar.cc",
      "www.winscloudmatrix.com", // WordPress featured images
      "secure.gravatar.com",      // Author avatars
    ],
  },
};

export default nextConfig;
