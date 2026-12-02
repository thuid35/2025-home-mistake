'use client';

// 載入 React 和 Next.js 套件
import Image from "next/image";
import Link from "next/link";

// 載入 CSS
import css from "../styles/components_styles/footer.module.css";

// 載入配件
import BackToTopButton from "../components/parts/backtotop_btn";

export default function Footer() {
    
  return (
    <div className={css.footer_container}>
        <div className={css.footer}>
            <div className={css.footer_banner}>
                <div className={css.footer_banner_left}>
                    <div className={css.footer_banner_left_logo_container}>
                        <Link href={'/'}  className={css.footer_banner_left_logo_clicker} draggable='false' title="點我回到主頁">
                            <Image className={css.footer_banner_left_logo} src={'/images/bighouse_logo.png'} alt="logo" width={100} height={100} draggable='false' />
                        </Link>
                    </div>
                </div>
                <div className={css.footer_banner_right}>
                    <BackToTopButton/>
                </div>
            </div>
            <div className={css.footer_end}>
                東海大學工業設計學系 第35屆期中展
            </div>
        </div>
    </div>
  );
};