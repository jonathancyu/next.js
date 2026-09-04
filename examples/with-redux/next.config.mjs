const workspaceService = process.env.WORKSPACE_SERVICE;
const previewOrigins = [
  process.env.SF_PREVIEW_FRONTEND_URL,
  process.env.SF_PREVIEW_BACKEND_URL,
]
  .filter(Boolean)
  .map((url) => new URL(url).hostname);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Each workspace process needs its own build output and dev-server lock.
  distDir: workspaceService ? `.next/${workspaceService}` : ".next",
  turbopack: { root: import.meta.dirname },
  allowedDevOrigins: previewOrigins,
  async rewrites() {
    return {
      // Run before local API routes so the frontend calls the backend process.
      beforeFiles:
        workspaceService === "frontend"
          ? [
              {
                source: "/api/:path*",
                destination: "http://127.0.0.1:3001/api/:path*",
              },
            ]
          : [],
    };
  },
};

export default nextConfig;
