"use client";
import React, { useEffect, useRef } from "react";

export default function CursorFollower() {
  const ref = useRef(null);

  useEffect(() => {
    let frame = 0;
    let x = 0;
    let y = 0;

    // 直接寫入 DOM，並以 requestAnimationFrame 節流，避免每次滑鼠移動都觸發 React 重新渲染
    function handleMouseMove(e) {
      x = e.clientX;
      y = e.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (ref.current) {
          ref.current.style.top = `${y}px`;
          ref.current.style.left = `${x}px`;
        }
      });
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
        <div
            ref={ref}
            id="cursor_follower"
            style={
              { 
                top: 0, 
                left: 0,
                position: "fixed",
                width: "350px",
                height: "350px",
                backgroundColor: "rgba(228, 228, 228, 0.1)",
                borderRadius: "50%",
                pointerEvents: "none",
                transform: "translate(-50%, -50%)",
                zIndex: "0",
                filter: "blur(60px)"
              }
            }
        />
  );
};
