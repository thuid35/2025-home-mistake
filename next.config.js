/** @type {import('next').NextConfig} */
const nextConfig = {
  // 啟用 React 嚴格模式
  reactStrictMode: true,
  // 移除 X-Powered-By 標頭
  poweredByHeader: false,
  // 允許開發環境中的跨域請求（只填主機名稱，不含協定與連接埠）
  allowedDevOrigins: ['10.0.0.55'],
  images: {
    // 最佳化後的圖片在 CDN 快取 31 天，減少重複轉檔（Vercel 依轉檔次數計費）
    minimumCacheTTL: 2678400,
  },
  async headers() {
    // public/ 內的靜態圖檔：瀏覽器快取 1 天、背景再驗證 7 天
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }];
    // 全站安全標頭（不限制 script/style 來源，不影響 Typekit、Google Fonts、地圖 iframe）
    const security = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
    ];
    return [
      { source: '/:path*', headers: security },
      { source: '/images/:path+', headers: cache },
      { source: '/designers/:path+', headers: cache },
      { source: '/sorted/:path+', headers: cache },
      { source: '/results/:path+', headers: cache },
      { source: '/icons/:path+', headers: cache },
      { source: '/logo/:path+', headers: cache },
      { source: '/exhibition/goods/:path+', headers: cache },
    ];
  },
};

module.exports = nextConfig;
