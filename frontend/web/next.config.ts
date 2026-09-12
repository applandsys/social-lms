import type { NextConfig } from "next";

const nextConfig = {
    images: {
        domains: ['localhost','ogobd.com','api.ogobd.com','240588ae832d6c9bd3565e426bb7e224.r2.cloudflarestorage.com','cloudflarestorage.com','240588ae832d6c9bd3565e426bb7e224.r2.cloudflarestorage.com'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'pub-e9c628df12cb482382bd87102a6f71f6.r2.dev',
                pathname: '/**',
            },
        ],
        unoptimized: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    }
};

export default nextConfig;



