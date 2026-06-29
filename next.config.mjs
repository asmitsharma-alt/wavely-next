/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // the legacy app manipulates the DOM directly; avoid double-invoke
  // Allow remote album art / audio assets the original app loads at runtime.
  images: { unoptimized: true },
};
export default nextConfig;
