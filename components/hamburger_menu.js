"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import css from '../styles/components_styles/hamburger_menu.module.css';

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // 選單項目
  const menuItems = [
    { name: '關於我們', href: '/designers' },
    { 
      name: '關於展覽', 
      subItems: [
        { name: '展覽資訊', href: '/exhibition/info' },
        { name: '展覽課題', href: '/exhibition/subjects' },
        { name: '展覽周邊', href: '/exhibition/goods' }
      ]
    },
    { name: '厝邊好朋友！', href: '/test' }
  ];

  return (
    <>
      {/* 漢堡按鈕 */}
      <button 
        className={`${css.hamburger_button} ${isOpen ? css.open : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="選單"
        style={{ position: 'relative', zIndex: 1001 }}
      >
        <span className={css.hamburger_line}></span>
        <span className={css.hamburger_line}></span>
      </button>

      {/* 選單背景遮罩 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={css.menu_overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* 選單內容 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={css.menu_container}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className={css.menu_content}>
              <nav className={css.menu_nav}>
                {menuItems.map((item, index) => (
                  <div key={index} className={css.menu_item_wrapper}>
                    {item.subItems ? (
                      <div className={css.menu_dropdown}>
                        <button className={css.menu_dropdown_button}>
                          {item.name}
                          <svg 
                            className={css.menu_dropdown_arrow} 
                            viewBox="0 0 16 16"
                          >
                            <path 
                              fillRule="evenodd" 
                              d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
                            />
                          </svg>
                        </button>
                        <div className={css.menu_dropdown_content}>
                          {item.subItems.map((subItem, subIndex) => (
                            <Link 
                              key={subIndex} 
                              href={subItem.href}
                              onClick={() => setIsOpen(false)}
                              className={css.menu_dropdown_item}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link 
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={css.menu_item}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                
                {/* Instagram 圖標 */}
                <div className={css.menu_item_wrapper} style={{ marginTop: '40px' }}>
                  <a 
                    href="https://www.instagram.com/thuid_35" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={css.instagram_link}
                  >
                    <svg 
                      viewBox="0 0 24 24" 
                      className={css.instagram_icon}
                      fill="currentColor"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
} 