import withPWAInit from 'next-pwa';

const withPWA = withPWAInit({
    dest: 'public',
    disable: process.env.NODE_ENV === 'development',
    register: true,
    skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        instrumentationHook: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: false,
    },
    images: {
        formats: ['image/avif', 'image/webp'],
        minimumCacheTTL: 86400,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'dd.dexscreener.com',
            },
            {
                protocol: 'https',
                hostname: 'cdn.dexscreener.com',
            },
            {
                protocol: 'https',
                hostname: 'api.dicebear.com',
            },
            {
                protocol: 'https',
                hostname: 'assets.coingecko.com',
            },
            {
                protocol: 'https',
                hostname: 'coin-images.coingecko.com',
            },
            {
                protocol: 'https',
                hostname: 'raw.githubusercontent.com',
            },
            {
                protocol: 'https',
                hostname: 'openseauserdata.com',
            },
            {
                protocol: 'https',
                hostname: 'i.seadn.io',
            },
            {
                protocol: 'https',
                hostname: 'i.mobula.io',
            },
            {
                protocol: 'https',
                hostname: 'metadata.mobula.io',
            },
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
            {
                protocol: 'https',
                hostname: 'upload.wikimedia.org',
            },
            {
                protocol: 'https',
                hostname: '*.ipfs.nftstorage.link',
            },
            {
                protocol: 'https',
                hostname: 'ipfs.io',
            },
            {
                protocol: 'https',
                hostname: 'gateway.pinata.cloud',
            },
        ],
    },
    webpack: (config, { isServer }) => {
        if (!isServer) {
            config.resolve.fallback = {
                ...config.resolve.fallback,
                fs: false,
                net: false,
                tls: false,
                dns: false,
                dgram: false,
                child_process: false,
                http2: false,
                'fs/promises': false,
                os: false,
                crypto: false,
                stream: false,
                assert: false,
                path: false,
                zlib: false,
                http: false,
                https: false,
            }
        }
        config.resolve.alias = {
            ...config.resolve.alias,
            'pino-pretty': false,
            'encoding': false,
        }
        return config
    }
};

export default withPWA(nextConfig);
