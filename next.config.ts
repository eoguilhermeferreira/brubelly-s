import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // A otimização de imagem do Vercel estourou a cota paga da conta (erro
    // 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED), deixando fotos não
    // cacheadas quebradas pros visitantes. Desligada: a foto é servida
    // direto da URL de origem (bucket público do Supabase), sem depender
    // desse serviço pago. Como o upload já redimensiona/comprime antes de
    // guardar, o tamanho servido continua razoável mesmo sem a otimização.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
};

export default nextConfig;
