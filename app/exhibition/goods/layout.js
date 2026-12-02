import { Noto_Sans_TC } from 'next/font/google';
import Navbar from '@/components/nav';
import Footer from '@/components/footer';
import "@/styles/globals.css";

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial']
});

// 設定頁面 metadata
export const metadata = {
  title: '大厝特厝 | 展覽周邊',
  description: '探索這次展覽的限定商品，帶回展覽的美好回憶吧！',
  openGraph: {
    title: '大厝特厝 | 展覽周邊',
    description: '探索這次展覽的限定商品，帶回展覽的美好回憶吧！',
    images: [
      {
        url: '/exhibition/goods/product.png',
        width: 1200,
        height: 630,
        alt: '大厝特厝 - 展覽周邊',
      },
    ],
  },
};

export default function ExhibitionGoodsLayout({ children }) {
  return (
    <div className={`${notoSansTC.className} mainwrapper`}>
      <Navbar />
      {/* 頁面內容 */}
      <main className="relative">
        {children}
      </main>
      <Footer />
    </div>
  );
} 