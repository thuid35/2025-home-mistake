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
  title: '大厝特厝 | 設計師們',
  description: '探索參與本次展覽的優秀設計師們，了解他們如何透過設計改變未來生活樣貌。',
  openGraph: {
    title: '大厝特厝 | 設計師們',
    description: '探索參與本次展覽的優秀設計師們，了解他們如何透過設計改變未來生活樣貌。',
  },
};

export default function DesignersLayout({ children }) {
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
