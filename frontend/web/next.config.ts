import type { NextConfig } from "next";

const nextConfig = {
    images: {
        domains: ['localhost', 'ogobd.com', 'api.ogobd.com', '70869dc0f76cce8e8c10711bfa344c84.r2.cloudflarestorage.com', 'cloudflarestorage.com',],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'pub-5206ba131ec944889956b30fbaf64fc9.r2.dev',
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



