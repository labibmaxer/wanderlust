/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
 images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "cdn.pixabay.com",
      port: "",
      pathname: "/**",
    },
    {
      protocol: "https",
      hostname: "imgs.search.brave.com",
      port: "",
      pathname: "/**",
    },
  ],
},
};

export default nextConfig;