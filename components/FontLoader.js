'use client';

import { useEffect } from 'react';

export default function FontLoader() {
  useEffect(() => {
    // 嘗試加載 Google Fonts
    const googleFontLink = document.createElement('link');
    googleFontLink.rel = 'stylesheet';
    googleFontLink.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&display=swap';
    googleFontLink.crossOrigin = 'anonymous';
    document.head.appendChild(googleFontLink);

    // 加載 Adobe Fonts
    const adobeFontLink = document.querySelector('link[href="https://use.typekit.net/waw1qcg.css"]');
    if (adobeFontLink) {
      adobeFontLink.media = 'all';
    }
  }, []);

  return (
    <>
      {/* Adobe Fonts */}
      <link 
        rel="stylesheet" 
        href="https://use.typekit.net/waw1qcg.css"
        media="print" 
        onError={(e) => {
          console.error('Adobe Fonts 載入失敗:', e);
        }}
      />
      {/* 本地字體備用方案 */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @font-face {
            font-family: 'Noto Sans TC Local';
            font-display: swap;
            src: local('Noto Sans TC'),
                 local('PingFang TC'),
                 local('Microsoft JhengHei');
          }
          @font-face {
            font-family: 'tt-travels-next';
            font-display: swap;
          }
        `
      }} />
    </>
  );
}