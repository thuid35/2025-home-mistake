import { NextResponse } from 'next/server';
import questions from '@/data/questions.json';

// 題目為靜態資料：建置時即產生，由 CDN 快取，不需每次觸發 Serverless Function
export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json(questions);
}
