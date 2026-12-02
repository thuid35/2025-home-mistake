'use client';

import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import style from '@/styles/test/test-starting.module.css';

import ArrowButton from '@/components/buttons/arrow_btn';
import ArrowButtonLeft from '@/components/buttons/arrow_btn_left';

// 註冊 GSAP 插件
gsap.registerPlugin(TextPlugin);

export default function TestStartingPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [displayName, setDisplayName] = useState('神秘的匿名者');
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const buttonContainerRef = useRef(null);  // 新增按鈕容器的 ref

  useEffect(() => {
    const savedName = localStorage.getItem('psych-test-name');
    if (savedName) {
      setDisplayName(savedName);
    }
  }, []);

  const textContent = useMemo(() => [
    `哈囉，${displayName}。`,
    '深呼吸，放鬆下來，',
    '試著想像你的一天會過的怎麼樣？',
    '你準備好進入測驗了嗎？'
  ], [displayName]);

  // 初始化動畫
  useEffect(() => {
    if (!containerRef.current || !buttonContainerRef.current) return;

    // 清除舊的 timeline
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // 創建新的 timeline
    const tl = gsap.timeline({
      paused: true,
      defaults: {
        duration: 1.5,
        ease: "none"
      }
    });

    // 將 HTMLCollection 轉換為陣列
    const textElements = Array.from(containerRef.current.children);
    
    // 確保所有元素都先清空
    textElements.forEach(element => {
      element.textContent = '';
    });

    // 依序添加動畫
    textElements.forEach((element, index) => {
      tl.to(element, {
        text: {
          value: textContent[index],
        }
      }, index === 0 ? 0 : ">");
    });

    // 在所有文字動畫完成後顯示按鈕
    tl.to(buttonContainerRef.current, {
      opacity: 1,
      visibility: "visible",
      duration: 0.5,
      ease: "power2.out"
    }, ">");  // 在最後一個文字動畫完成後執行

    // 儲存並播放 timeline
    timelineRef.current = tl;
    tl.play();

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [textContent]);

  // 在組件卸載時清理
  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  const handleStart = () => {
    if (name.trim()) {
      localStorage.setItem('psych-test-name', name.trim());
    };
    localStorage.removeItem('psych-test-answers');
    router.push('/test/ongoingtest?q=1');
  };

  return (
    <div className={style.test_wrapper}>
      {/* 網格背景 Start */}
      <div className={style.gridBackground}/>
      {/* 網格背景 End */}

      {/* Nav Start */}
      <div className={style.nav_container}>
        <div className={style.nav_up}>
          <div className={style.nav_up_logo_container}>
            <Link className={style.nav_up_logo_clicker} href='/'>
              <Image className={style.nav_up_logo} src='/images/bighouse_logo.png' alt='logo' width={100} height={100} quality={100} loading='eager'/>
            </Link>
          </div>
        </div>
        <div className={style.nav_down}>
          <div className={style.nav_down_title_container}>
            <div className={style.nav_down_title}>
              東海大學工設系35屆 期中展 特設活動網站
            </div>
          </div>
        </div>
      </div>
      {/* Nav End */}

      {/* 測驗開始內容大外包 Start */}
      <div className={style.test_content_container}>
        {/* 測驗開始內容標題nLogo Start */}
        <div className={style.test_content_title_container}>
          <Image className={style.test_content_title_image} src='/images/friends.png' alt='logo' width={500} height={500} draggable={false} quality={100} loading='eager'/>
          <div className={style.test_content_title}>
          </div>
        </div>
        {/* 測驗開始內容標題nLogo End */}
        <div className={style.test_content__small_title_container}>
          <div className={style.test_content_small_title}>
            <div ref={containerRef} className={style.text_container}>
              {textContent.map((_, index) => (
                <div
                  key={index}
                  className={style.animated_text}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 測驗開始內容按鈕 Start */}
        <div className={style.test_content_button_container} ref={buttonContainerRef}>
            <ArrowButton onClick={handleStart}>✦ 進入測驗 ✦</ArrowButton>
            <ArrowButtonLeft href='/test'>返回</ArrowButtonLeft>
        </div>
        {/* 測驗開始內容按鈕 End */}

      </div>
      {/* 測驗開始內容大外包 End */}
    </div>
  );
};