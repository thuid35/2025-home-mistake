'use client';

import { useRouter } from 'next/navigation';
import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import style from '@/styles/test/test-index.module.css';

import ArrowButton from '@/components/buttons/arrow_btn';

export default function TestEntryPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const buttonRef = useRef(null);

  const handleStart = () => {
    localStorage.removeItem('psych-test-name'); // 清除姓名
    localStorage.removeItem('psych-test-answers'); // 重新清除上次作答紀錄
    if (name.trim()) {
      localStorage.setItem('psych-test-name', name.trim());
    }
    router.push('/test/starting');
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

      {/* 測驗開始內容大外包 Start */ }
      <div className={style.test_content_container}>
        {/* 測驗開始內容標題nLogo Start */ }
        <div className={style.test_content_title_container}>
          <Image className={style.test_content_title_image} src='/images/housing_friends.png' alt='logo' width={500} height={500} draggable={false} quality={100} loading='eager' priority/>
          <div className={style.test_content_title}>
          </div>
        </div>
        {/* 測驗開始內容標題nLogo End */ }

        {/* 測驗開始內容輸入框 Start */ }
        <input
            type="text"
            className={style.test_content_input}
            value={name}
            placeholder='輸入你的名字吧！'
            onChange={(e) => setName(e.target.value)}
            maxLength={10}
        />
        <ArrowButton onClick={handleStart}>
          開始測驗
        </ArrowButton>
        {/* 測驗開始內容輸入框 End */ }

        {/* 測驗開始內容注意事項 Start */ }
        <div className={style.test_content_notice_container}>
          <Link className={style.test_content_notice_link} href='/test/readme'>
            <div className={style.test_content_notice_title}>
              免責聲明與注意事項
            </div>
          </Link>
        </div>
        {/* 測驗開始內容注意事項 End */ }

      </div>
      {/* 測驗開始內容大外包 End */ }
    </div>
  );
};