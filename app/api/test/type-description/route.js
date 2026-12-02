import { NextResponse } from 'next/server';
import descriptions from '@/data/type_explain.json';

export async function GET(request) {
  const type = request.nextUrl.searchParams.get('type');

  if (!type) {
    return NextResponse.json({ error: '缺少類型參數' }, { status: 400 });
  }

  // 只接受 JSON 本身擁有的 key，避免取到 prototype 上的屬性
  const description = Object.hasOwn(descriptions, type) ? descriptions[type] : null;

  if (!description) {
    return NextResponse.json({ error: '找不到該類型的描述' }, { status: 404 });
  }

  return NextResponse.json(
    { description },
    { headers: { 'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800' } }
  );
}
