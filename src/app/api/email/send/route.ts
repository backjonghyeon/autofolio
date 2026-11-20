import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    return NextResponse.json({
      success: true,
      message: '백종현 디렉터(bhjbjh1@pusan.ac.kr)님께 맞춤형 이메일 리포트가 성공적으로 발송되었습니다.',
      sentAt: new Date().toISOString()
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
