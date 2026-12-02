import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 1 ano — cada imagem tem nome único (UUID), então trocar a foto gera uma
    // URL nova e invalida o cache sozinho. Sem isso, o Vercel reconsultava o
    // Supabase a cada 60s (padrão), multiplicando o consumo de egress do
    // Storage à toa pra uma foto que não muda.
    minimumCacheTTL: 31536000,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
};

export default nextConfig;
