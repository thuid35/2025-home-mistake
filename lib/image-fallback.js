// 圖片載入失敗時，以灰色填滿原本的圖片區域
// （next/image 會輸出 srcset，必須先移除，否則瀏覽器仍會使用 srcset 而忽略新的 src）
const TRANSPARENT_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

export const PLACEHOLDER_GRAY = '#d9d9d9';

export function fillGrayOnError(event) {
  const img = event.currentTarget;
  if (!img || img.dataset.fallback) return; // 只處理一次，避免迴圈
  img.dataset.fallback = 'true';
  img.removeAttribute('srcset');
  img.src = TRANSPARENT_PIXEL;
  img.style.backgroundColor = PLACEHOLDER_GRAY;
}
