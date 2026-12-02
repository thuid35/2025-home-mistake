'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from '@/app/designers/designers.module.css';

export default function Hero({ 
  subtitle = "▸ 設計師們"
}) {
  return (
    <div className={styles.hero_container}>
      <div className={styles.hero_background_container}>
        <Image 
          src={'/images/cover_background_full.png'} 
          fill 
          alt="Background" 
          className={styles.herobg} 
          draggable='false'
          priority
          quality={85}
          sizes="100vw"
        />
      </div>
      <div className={styles.hero_title_wrap}>
        <div className={styles.hero_small_title}>
          東海工設35屆｜期中展
        </div>
        <div className={styles.hero_title}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.2,
              ease: [0.4, 0, 0.2, 1],
              delay: 0.1
            }}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%'
            }}
          >
            <Image 
              src="/logo/big_logo.svg"
              alt="大厝特厝"
              width={300}
              height={75}
              className={styles.hero_logo}
              draggable='false'
              priority
            />
          </motion.div>
        </div>
        <div className={styles.hero_subtitle}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.4, 0, 0.2, 1],
              delay: 0.3
            }}
          >
            {subtitle}
          </motion.div>
        </div>
      </div>
      {/* Hero向下滑動說明欄位 */}
      <div className={styles.hero_scrolldown}>
        <div className={styles.hero_scrolldown_svg_container}>
          <svg 
            shapeRendering="geometricPrecision" 
            textRendering="geometricPrecision" 
            imageRendering="optimizeQuality" 
            fillRule="evenodd" 
            clipRule="evenodd" 
            viewBox="0 0 512 266.77"
          >
            <path 
              fillRule="nonzero" 
              d="M493.12 3.22c4.3-4.27 11.3-4.3 15.62-.04a10.85 10.85 0 0 1 .05 15.46L263.83 263.55c-4.3 4.28-11.3 4.3-15.63.05L3.21 18.64a10.85 10.85 0 0 1 .05-15.46c4.32-4.26 11.32-4.23 15.62.04L255.99 240.3 493.12 3.22z"
            />
          </svg>
        </div>
        <div className={styles.hero_scrolldown_text}>
          向下滑動看更多內容
        </div>
      </div>
    </div>
  );
} 