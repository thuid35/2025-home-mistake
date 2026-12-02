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
  title: '大厝特厝 | 展覽資訊',
  description: '探索本次展覽的資訊，包含展期、地點等詳細資訊。',
  openGraph: {
    title: '大厝特厝 | 展覽資訊',
    description: '探索本次展覽的資訊，包含展期、地點等詳細資訊。',
  },
};

export default function ExhibitionInfoLayout({ children }) {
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