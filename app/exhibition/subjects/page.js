'use client';

import { useState, useEffect, Suspense, memo } from 'react';
import dynamic from 'next/dynamic';
import styles from './subjects.module.css';

// 動態導入 Hero 組件
const Hero = dynamic(() => import('@/components/hero'), {
  loading: () => <div className={styles.hero_loading}>載入中...</div>,
  ssr: false
});

// 展覽主題資料
const subjects = [
  {
    id: 1,
    title: '課題一 | 跨領域品牌產品聯名設計',
    description: '本課題聚焦於跨領域品牌產品聯名設計，透過結合不同產業的資源與優勢，創造創新且具競爭力的商業模式。學生將從品牌理念、商業模式、永續性、社會責人到使用體驗等面向進行分析，並探索品牌合作為用戶帶來全新體驗的可能性。',
    features: [
      '命題老師：黃心郁',
    ]
  },
  {
    id: 2,
    title: '課題二 | 下一個十年_未來,進行式',
    description: '本課題以「下一個十年_未來,進行式」為主題,結合2025家電創意加值競賽,聚焦於未來家電的發展趨勢與設計創新。 從白熾燈的誕生到智慧家居的普及,家電產業經歷了多次科技革命。如今,面對永續生活與通用設計的社會需求,家電產品不再僅是生活輔具 ,更肩負起環境與生活永續的責任。 本課程將引導學生從永續概念、通用思維、智慧科技、使用者族群、生活情境、功能創新、材料應用與機能美學等多面向出發,深入探討未來十年家電設計的可能性。 設計目標為創造一款符合未來市場趨勢、具備永續價值並能提升使用者生活品質的創新家電,讓學生思考設計在未來社會中所扮演的角色與責任。',
    features: [
      '命題老師：郭家瑋',
    ]
  }
];

// 主題卡片組件
const SubjectCard = memo(({ subject }) => {
  return (
    <div className={styles.subjectCard}>
      <div className={styles.content}>
        <h3 className={styles.subjectTitle}>{subject.title}</h3>
        <p className={styles.description}>{subject.description}</p>
        <ul className={styles.features}>
          {subject.features.map((feature, index) => (
            <li key={index} className={styles.feature}>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});

SubjectCard.displayName = 'SubjectCard';

export default function ExhibitionSubjectsPage() {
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
        <Hero subtitle="▸ 展覽課題" />
      </Suspense>

      <div className={styles.container}>
         <div className={styles.subjectsGrid}>
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </div>
    </>
  );
} 