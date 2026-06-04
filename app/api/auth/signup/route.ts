import { NextRequest, NextResponse } from 'next/server';

const API_URL = process.env.API_URL || 'http://localhost:3002';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // 백엔드 회원가입 API 호출
    const response = await fetch(`${API_URL}/auth/sign-up`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: errorData.message || '회원가입에 실패했습니다.' },
        { status: response.status }
      );
    }

    const data = await response.json();
    const { accessToken, refreshToken } = data;

    // 응답 생성
    const res = NextResponse.json({ success: true });

    // Access Token 쿠키 설정 (짧은 만료 시간)
    res.cookies.set('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60, // 1시간 (백엔드 JWT_ACCESS_TIME과 동일)
      path: '/',
    });

    // Refresh Token 쿠키 설정 (긴 만료 시간)
    res.cookies.set('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7일
      path: '/',
    });

    return res;
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
