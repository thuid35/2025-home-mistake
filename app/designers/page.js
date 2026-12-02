'use client';

import { useState, useEffect, useRef, useCallback, Suspense, memo } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { fillGrayOnError } from '@/lib/image-fallback';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './designers.module.css';

// 動態導入 Hero 組件
const Hero = dynamic(() => import('@/components/hero'), {
  loading: () => <div className={styles.hero_loading}>載入中...</div>,
  ssr: false
});

// 使用 memo 優化設計師卡片組件
const DesignerCard = memo(({ designer, index, columnIndex, isMobile }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // 根據裝置類型決定圖片尺寸
  const getImageSizes = () => {
    if (isMobile) {
      return "(max-width: 640px) 100vw, 50vw";
    }
    return "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw";
  };

  return (
    <motion.div
      key={`designer-${designer.id}-${columnIndex}-${index}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={styles.designerCard}
    >
      <div className={styles.imageContainer}>
        {!isLoaded && (
          <div className={styles.imagePlaceholder}>
            <div className={styles.shimmer} />
          </div>
        )}
        <Image
          src={designer.image}
          alt={`設計師 ${designer.id}`}
          fill
          sizes={getImageSizes()}
          className={`${styles.image} ${isLoaded ? styles.imageLoaded : ''}`}
          quality={isMobile ? 60 : 75}
          priority={index < (isMobile ? 3 : 6)}
          onLoad={() => setIsLoaded(true)}
          onError={(e) => {
            fillGrayOnError(e);
            setIsLoaded(true); // 移除 shimmer，讓灰色底顯示出來
          }}
        />
      </div>
    </motion.div>
  );
});

DesignerCard.displayName = 'DesignerCard';

// 使用 memo 優化列組件
const Column = memo(({ column, columnIndex, getColumns, isMobile }) => (
  <div key={`column-${columnIndex}`} className={styles.column}>
    <AnimatePresence mode="wait">
      {column.map((designer, index) => (
        <DesignerCard
          key={`designer-${designer.id}-${columnIndex}-${index}`}
          designer={designer}
          index={index}
          columnIndex={columnIndex}
          isMobile={isMobile}
        />
      ))}
    </AnimatePresence>
  </div>
));

Column.displayName = 'Column';

// 設計師資料
const designers = Array.from({ length: 53 }, (_, i) => ({
  id: i + 1,
  image: `/designers/大二-2形象照-已挑選-已編輯-Final-${i + 1}.jpg`,
  name: `設計師 ${i + 1}`,
}));

// 每頁顯示的卡片數量
const ITEMS_PER_PAGE = 8;
const MOBILE_ITEMS_PER_PAGE = 6;
// 固定參考，避免 IntersectionObserver 每次渲染都被重建
const OBSERVER_OPTIONS = { threshold: 0.1 };

// 使用 Intersection Observer 的 hook
const useIntersectionObserver = (callback, options = {}) => {
  const observerRef = useRef(null);
  const targetRef = useCallback(node => {
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        callback();
      }
    }, options);

    if (node) observerRef.current.observe(node);
  }, [callback, options]);

  return targetRef;
};

export default function DesignersPage() {
  const [windowWidth, setWindowWidth] = useState(0);
  const [visibleItems, setVisibleItems] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // 使用自定義 hook 處理無限滾動
  const handleLoadMore = useCallback(() => {
    if (!isLoading) {
      setPage(prev => prev + 1);
    }
  }, [isLoading]);
  
  const loadingRef = useIntersectionObserver(handleLoadMore, OBSERVER_OPTIONS);

  // 使用 ResizeObserver 優化視窗大小監聽
  useEffect(() => {
    const checkMobile = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      setWindowWidth(width);
    };

    const resizeObserver = new ResizeObserver(entries => {
      checkMobile();
    });
    
    checkMobile(); // 初始檢查
    resizeObserver.observe(document.documentElement);
    return () => resizeObserver.disconnect();
  }, []);

  // 優化載入更多項目的邏輯
  useEffect(() => {
    const loadMoreItems = async () => {
      const itemsPerPage = isMobile ? MOBILE_ITEMS_PER_PAGE : ITEMS_PER_PAGE;
      if (page * itemsPerPage > designers.length) return;
      
      setIsLoading(true);
      try {
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const newItems = designers.slice(start, end);
        
        // 使用 requestAnimationFrame 優化渲染
        await new Promise(resolve => requestAnimationFrame(resolve));
        
        setVisibleItems(prev => [...prev, ...newItems]);
      } finally {
        setIsLoading(false);
      }
    };

    loadMoreItems();
  }, [page, isMobile]);

  // 根據視窗寬度決定列數
  const getColumns = useCallback(() => {
    if (windowWidth >= 1536) return 4;
    if (windowWidth >= 1280) return 3;
    if (windowWidth >= 768) return 2;
    return 1;
  }, [windowWidth]);

  // 將可見項目分組到不同列
  const columns = Array.from({ length: getColumns() }, (_, i) => 
    visibleItems.filter((_, index) => index % getColumns() === i)
  );

  return (
    <>
      <Suspense fallback={<div className={styles.hero_loading}>載入中...</div>}>
        <Hero />
      </Suspense>

      <div className={styles.container}>
        <div className={styles.gridContainer}>
          {columns.map((column, columnIndex) => (
            <Column
              key={`column-${columnIndex}`}
              column={column}
              columnIndex={columnIndex}
              getColumns={getColumns}
              isMobile={isMobile}
            />
          ))}
        </div>

        {page * (isMobile ? MOBILE_ITEMS_PER_PAGE : ITEMS_PER_PAGE) < designers.length && (
          <div ref={loadingRef} className={styles.loadingTrigger}>
            {isLoading && (
              <div className={styles.loadingSpinner}>
                <div className={styles.spinner}></div>
                <div className={styles.loadingText}>載入更多設計師...</div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
