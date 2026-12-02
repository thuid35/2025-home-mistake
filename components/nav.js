"use client";

// 載入 React 和 Next.js 套件
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from 'react';
import HamburgerMenu from './hamburger_menu';

// 載入 CSS
import css from "../styles/components_styles/nav.module.css";

export default function Navbar() {
  {/* 滑動偵測 */}
  const [scrolled, setScrolled] = useState(false);
  const threshold = 100; // 滑動 Navbar 距離調整
  useEffect(() => {
    const handleScroll = () => {
      // 只在狀態實際改變時更新（React 會略過相同值）
      setScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  {/* 滑動偵測 End */}

  return (
    <div className={css.nav_container} style={{
        paddingTop: scrolled ? '20px' : '0px',
        paddingBottom: scrolled ? '20px' : '0px',
        paddingLeft: scrolled ? '40px' : '0px',
        paddingRight: scrolled ? '40px' : '0px',
    }}>
      {/* Navbar blur handler */}
      <div className={css.navbar} style={{
        backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
        backgroundColor: scrolled ? 'rgba(240, 240, 240, 0.1)' : 'rgba(240, 240, 240, 0)',
        border: scrolled ? '1.2px solid rgb(104, 122, 96)' : 'none',
        borderRadius: scrolled ? '20px' : 'none'
      }}>
      {/* Navbar blur handler End*/}
        <div className={css.nav_left}>
          <div className={css.nav_left_logo_container}>
            <Link 
              href='/' 
              className={css.nav_left_logo_clicker} 
              draggable='false' 
              title="點我回到主頁"
            >
              <Image
                className={css.nav_left_logo}
                src="/images/houselogo.png"
                alt="puzzle_logo"
                width={100}
                height={100}
                draggable='false'
              />
            </Link>
          </div>
        </div>
        {/* 桌面版導航選單 */}
        <div className={`${css.nav_right} ${css.desktop_only}`}>
          <div className={css.nav_right_selection}>
            {/* Item start */}
            <Link href='/designers' draggable='false'>
              <div className={css.nav_item}>
                關於我們
              </div>
            </Link>
            {/* Item End */}
            {/* Dropdown start */}  
            <div className={css.dropdown_container}>
              <button className={css.dropdown_button}>關於展覽</button>
              <ul className={css.dropdown_menu}>
              <Link href="/exhibition/info" draggable='false'>
                <li className={css.dropdown_item}>
                  展覽資訊
                  <svg viewBox="0 0 16 16" focusable="false"><path fillRule="evenodd" stroke="currentColor" strokeWidth="1.2" d="M8.83123 1.83123L15 8M15 8L8.83123 14.1688M15 8H1"></path></svg>
                </li>
              </Link>
              <Link href="/exhibition/subjects" draggable='false'>
                <li className={css.dropdown_item}>
                  展覽課題
                  <svg viewBox="0 0 16 16" focusable="false"><path fillRule="evenodd" stroke="currentColor" strokeWidth="1.2" d="M8.83123 1.83123L15 8M15 8L8.83123 14.1688M15 8H1"></path></svg>
                </li>
              </Link>
              <Link href="/exhibition/goods" draggable='false'>
                <li className={css.dropdown_item}>
                  展覽周邊
                  <svg viewBox="0 0 16 16" focusable="false"><path fillRule="evenodd" stroke="currentColor" strokeWidth="1.2" d="M8.83123 1.83123L15 8M15 8L8.83123 14.1688M15 8H1"></path></svg>
                </li>
              </Link>
              </ul>
            </div>
            {/* Dropdown End */} 
            {/* Item start */}
            <Link href='/test' draggable='false'>
              <div className={css.nav_item}>
                厝邊好朋友！
              </div>
            </Link>
            {/* Item End */}
          </div>
        </div>
        {/* 手機版漢堡選單 */}
        <div className={css.mobile_only}>
          <HamburgerMenu />
        </div>
      </div>
    </div>
  );
}