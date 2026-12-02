'use client';

import { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { fillGrayOnError } from '@/lib/image-fallback';
import styles from './goods.module.css';

// 動態導入 Hero 組件
const Hero = dynamic(() => import('@/components/hero'), {
  loading: () => <div className={styles.hero_loading}>載入中...</div>,
  ssr: false
});

// 商品資料
const product = {
  title: '大厝特厝 反轉膠片吊飾',
  description: '光與影的魔幻時刻，超級特別的反轉片小卡，在光的照射下，是無可取代的相片質感！',
  price: 'NT$ 60',
  image: '/exhibition/goods/product.png'
};

export default function ExhibitionGoodsPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      <Suspense fallback={<div className={styles.hero_loading}>載入中...</div>}>
        <Hero subtitle="▸ 展覽周邊" />
      </Suspense>

      <div className={styles.container}>
        
        <div className={styles.productContainer}>
          <div className={styles.productGrid}>
            <div className={styles.imageContainer}>
              {!isLoaded && (
                <div className={styles.imagePlaceholder}>
                  <div className={styles.shimmer} />
                </div>
              )}
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`${styles.image} ${isLoaded ? styles.imageLoaded : ''}`}
                quality={75}
                priority
                onLoad={() => setIsLoaded(true)}
                onError={(e) => {
                  fillGrayOnError(e);
                  setIsLoaded(true); // 移除 shimmer，讓灰色底顯示出來
                }}
              />
            </div>
            
            <div className={styles.productInfo}>
              <h2 className={styles.productTitle}>{product.title}</h2>
              <p className={styles.description}>{product.description}</p>
              <div className={styles.price}>{product.price}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 