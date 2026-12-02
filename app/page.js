"use client"; 

// 載入功能
import React from 'react';
import Image from "next/image";
import Lenis from 'lenis';
import { useEffect } from "react";
import { motion } from "framer-motion";
import marqueeData from '@/data/marquee.json';
import Link from 'next/link';

import Navbar from '../components/nav';
import CursorFollower from '../components/parts/cursor_follower';
import Footer from '../components/footer';

// 載入 css
import css from "../styles/index.module.css";
import 'lenis/dist/lenis.css';


export default function Home() {
  // 啟動 Lenis ScrollSmoother
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true });
    return () => lenis.destroy();
  }, []);
  
  // 生成跑馬燈內容
  const renderMarqueeGroup = () => {
    return marqueeData.items.map((item, index) => (
      <React.Fragment key={index}>
        <span className={css.marquee_item}>{item}</span>
        {index < marqueeData.items.length - 1 && <span>{marqueeData.separator}</span>}
      </React.Fragment>
    ));
  };

  // 頁面
  return (
      <div className="mainwrapper">
        <Navbar/>
        <CursorFollower/>
        {/* Hero Start */}
        <div className={css.hero_container}>
          <div className={css.hero_background_container}>
            <Image 
              src={'/images/cover_background_full.png'} 
              fill 
              alt="Background" 
              className={css.herobg} 
              draggable='false'
              priority
              quality={85}
              sizes="100vw"
            />
          </div>
          <div className={css.hero_title_wrap}>
            <div className={css.hero_small_title}>
              東海工設35屆｜期中展
            </div>
            <div className={css.hero_title}>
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
                  width={400}
                  height={100}
                  className={css.hero_logo}
                  draggable='false'
                  priority
                />
              </motion.div>
            </div>
            <div className={css.hero_subtitle}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.4, 0, 0.2, 1],
                  delay: 0.3
                }}
              >
              「用設計改變家的定義，用未來重新詮釋生活。」
              </motion.div>
            </div>
          </div>
          <div className={css.hero_obj_container}>
            <Image 
              src={'/images/fridge.png'} 
              fill 
              alt="fridge" 
              className={css.hero_obj} 
              draggable='false'
              priority
              quality={100}
            />
          </div>
          <div className={css.hero_obj_container_dry}>
            <Image 
              src={'/images/dry.png'} 
              fill 
              alt="dryer" 
              className={css.hero_obj_accessory} 
              draggable='false'
              priority
              quality={100}
            />
          </div>
          <div className={css.hero_obj_container_fan}>
            <Image 
              src={'/images/fan.png'} 
              fill
              alt="fan" 
              className={css.hero_obj_accessory} 
              draggable='false'
              priority
              quality={100}
            />
          </div>
          {/* Hero向下滑動說明欄位 Start */}
          <div className={css.hero_scrolldown}>
                <div className={css.hero_scrolldown_svg_container}>
                  <svg shapeRendering="geometricPrecision" textRendering="geometricPrecision" imageRendering="optimizeQuality" fillRule="evenodd" clipRule="evenodd" viewBox="0 0 512 266.77"><path fillRule="nonzero" d="M493.12 3.22c4.3-4.27 11.3-4.3 15.62-.04a10.85 10.85 0 0 1 .05 15.46L263.83 263.55c-4.3 4.28-11.3 4.3-15.63.05L3.21 18.64a10.85 10.85 0 0 1 .05-15.46c4.32-4.26 11.32-4.23 15.62.04L255.99 240.3 493.12 3.22z"/></svg>
                </div>
                <div className={css.hero_scrolldown_text}>向下滑動看更多內容</div>
          </div>
          {/* Hero向下滑動說明欄位 End */}
        </div>
        {/* Hero End */}
        
        {/* Marquee Start */}
        <div className={css.marquee_container}>
          <div className={css.marquee_content}>
            {[...Array(8)].map((_, index) => (
              <div key={index} className={css.marquee_group}>
                {renderMarqueeGroup()}
              </div>
            ))}
          </div>
        </div>
        {/* Marquee End */}
        
        {/* Content Start */}
        <div className={css.content_container}>
          <div className={css.exhibition_info}>
            <h2 className={css.exhibition_title}>展覽資訊</h2>
            <div className={css.exhibition_details}>
              <div className={css.exhibition_time}>
                <h3>展覽時間</h3>
                <p>2025年5月17日(六) - 5月23日(三)</p>
                <p>9:00 - 17:00</p>
              </div>
              <div className={css.exhibition_location}>
                <h3>展覽地點</h3>
                <p>東海大學 工設館 102教室</p>
                <p>台中市西屯區台灣大道四段1727號 工業設計系館</p>
              </div>
            </div>
          </div>
          <div className={css.exhibition_indexs_container}>
            <div className={css.exhibition_index_wrapper}>
              <Link href="/exhibition/info" className={css.exhibition_index} target='_blank'>
                <span className={css.exhibition_index_text}>展覽資訊</span>
              </Link>
            </div>
            <div className={css.exhibition_index_wrapper}>
              <Link href="/designers" className={css.exhibition_index} target='_blank'>
                <span className={css.exhibition_index_text}>設計師牆</span>
              </Link>
            </div>
            <div className={css.exhibition_index_wrapper}>
              <Link href="/test" className={css.exhibition_index} target='_blank'>
                <span className={css.exhibition_index_text}>厝邊好朋友！心理測驗</span>
              </Link>
            </div>
          </div>
        </div>
        {/* Content End */}
        <Footer/>
      </div>
  );
};
