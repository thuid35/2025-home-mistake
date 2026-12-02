'use client';

import { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import styles from './info.module.css';

// 動態導入 Hero 組件
const Hero = dynamic(() => import('@/components/hero'), {
  loading: () => <div className={styles.hero_loading}>載入中...</div>,
  ssr: false
});

// 展覽資訊資料
const exhibitionInfo = {
  basic: {
    title: '展覽基本資訊',
    content: [
      {
        icon: '📅',
        title: '展期',
        text: '2025年5月17日 (日) - 2025年5月21日 (三)'
      },
      {
        icon: '⏰',
        title: '開放時間',
        text: '09:00-17:00'
      },
      {
        icon: '📍',
        title: '展覽地點',
        text: '東海大學工業設計學系(ID)系館 102教室'
      }
    ]
  },
};

export default function ExhibitionInfoPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      <Suspense fallback={<div className={styles.hero_loading}>載入中...</div>}>
        <Hero subtitle="▸ 展覽資訊" />
      </Suspense>

      <div className={styles.container}>
        
        <div className={styles.infoGrid}>
          {/* 基本資訊區塊 */}
          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>{exhibitionInfo.basic.title}</h3>
            <div className={styles.cardContent}>
              {exhibitionInfo.basic.content.map((item, index) => (
                <div key={index} style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span>{item.icon}</span>
                    <strong>{item.title}</strong>
                  </div>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 地圖區塊 */}
          <div className={styles.infoCard}>
            <h3 className={styles.cardTitle}>展覽地圖</h3>
            <div className={styles.mapDescription}>
              <p>東海大學工業設計學系(ID)系館 102教室</p>
            </div>
            <div className={styles.mapContainer}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3639.7514684030057!2d120.59595717528849!3d24.180447472130812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x34693e1fc2248d49%3A0xad9da883bac850a9!2z5p2x5rW35aSn5a245bel5qWt6Kit6KiI57O76aSoKElEKQ!5e0!3m2!1szh-TW!2stw!4v1747399496590!5m2!1szh-TW!2stw"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 