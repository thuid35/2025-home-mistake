'use client'

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import clsx from 'clsx'; // optional
import styles from '@/styles/components_styles/arrow_btn.module.css'; // <-- 請建立此 CSS module
import Image from 'next/image';

export default function FlairButtonLeft({ children, onClick, href, className = '', ...props }) {
  const buttonRef = useRef(null)

  useEffect(() => {
    const button = buttonRef.current
    if (!button) return

    const flair = button.querySelector(`.${styles.button__flair}`)

    const xSet = gsap.quickSetter(flair, 'xPercent')
    const ySet = gsap.quickSetter(flair, 'yPercent')

    const getXY = (e) => {
      const { left, top, width, height } = button.getBoundingClientRect()
      const xTransformer = gsap.utils.pipe(
        gsap.utils.mapRange(0, width, 0, 100),
        gsap.utils.clamp(0, 100)
      )
      const yTransformer = gsap.utils.pipe(
        gsap.utils.mapRange(0, height, 0, 100),
        gsap.utils.clamp(0, 100)
      )
      return { x: xTransformer(e.clientX - left), y: yTransformer(e.clientY - top) }
    }

    const handleEnter = (e) => {
      const { x, y } = getXY(e)
      xSet(x)
      ySet(y)
      gsap.to(flair, { scale: 1, duration: 0.4, ease: 'power2.out' })
    }

    const handleLeave = (e) => {
      const { x, y } = getXY(e)
      gsap.killTweensOf(flair)
      gsap.to(flair, {
        xPercent: x > 90 ? x + 20 : x < 10 ? x - 20 : x,
        yPercent: y > 90 ? y + 20 : y < 10 ? y - 20 : y,
        scale: 0,
        duration: 0.3,
        ease: 'power2.out'
      })
    }

    const handleMove = (e) => {
      const { x, y } = getXY(e)
      gsap.to(flair, { xPercent: x, yPercent: y, duration: 0.4, ease: 'power2' })
    }

    button.addEventListener('mouseenter', handleEnter)
    button.addEventListener('mouseleave', handleLeave)
    button.addEventListener('mousemove', handleMove)

    return () => {
      button.removeEventListener('mouseenter', handleEnter)
      button.removeEventListener('mouseleave', handleLeave)
      button.removeEventListener('mousemove', handleMove)
    }
  }, [])

  const combinedClass = clsx(styles.button, styles['button--stroke'], className)

  const content = (
    <>
      <span className={styles.button__flair}>
        <span />
      </span>
      <Image className={styles.button_arrow} src='/icons/svg/arrow_left.svg' alt='arrow' width={20} height={20} draggable={false}/>
      <span className={styles.button__label}>{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClass} ref={buttonRef} {...props}>
        {content}
      </Link>
    )
  } else {
    return (
      <button onClick={onClick} className={combinedClass} ref={buttonRef} {...props}>
        {content}
      </button>
    );
  };
};