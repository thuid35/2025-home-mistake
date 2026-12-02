import { NextResponse } from 'next/server';
import manifest from '@/data/sorted_manifest.json';

// 每次請求隨機挑選，必須保持動態
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const type = request.nextUrl.searchParams.get('type');

  if (!type) {
    return NextResponse.json({ error: '缺少類型參數' }, { status: 400 });
  }

  // 白名單：只允許 manifest 內的資料夾，杜絕路徑穿越
  const files = Object.hasOwn(manifest, type) ? manifest[type] : null;

  if (!files) {
    return NextResponse.json({ error: '找不到指定的資料夾' }, { status: 404 });
  }

  if (files.length === 0) {
    return NextResponse.json({ error: '資料夾中沒有符合格式的圖片' }, { status: 404 });
  }

  // Fisher-Yates 洗牌後取前三張
  const shuffled = [...files];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return NextResponse.json(
    { works: shuffled.slice(0, 3) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
