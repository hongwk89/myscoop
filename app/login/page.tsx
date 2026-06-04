'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '@/app/components/Header';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || '로그인에 실패했습니다.');
        return;
      }

      // 로그인 성공 - 메인 페이지로 이동
      window.location.href = '/';
    } catch (error) {
      console.error('Login error:', error);
      alert('서버 오류가 발생했습니다.');
    }
  };

  const handleAccount = () => {
    // TODO: 회원가입 페이지로 이동
    window.location.href = '/signup';
  };

  return (
    <>
      <div className="min-h-[calc(100vh-48px)] bg-[#FAF2E4] flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* 트로피 일러스트 */}
          <div className="flex justify-center mb-8">
            <Image
              src="/login.svg"
              alt="Welcome"
              width={260}
              height={140}
              className="w-[260px] h-[140px]"
            />
          </div>

          {/* 타이틀 */}
          <h1 className="text-[30px] font-bold text-center mb-2 text-gray-900 tracking-[-1px]">
            Welcome to My Scoop!
          </h1>

          {/* 설명 텍스트 */}
          <div className="text-center mb-6 text-gray-700 text-[12px] space-y-0.5">
            <p>이상형 월드컵을 생성하거나 공유하려면 로그인이 필요합니다.</p>
            <p>이메일 주소만으로 간단히 계정 생성이 가능합니다.</p>
          </div>

          {/* 로그인 폼 */}
          <form onSubmit={handleLogin} className="space-y-3 mb-6 flex flex-col items-center">
            {/* 이메일 입력 */}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e-mail"
              required
              className="w-[300px] h-[30px] px-3 border border-[#2A86FF] rounded-[7px] focus:outline-none focus:ring-2 focus:ring-[#2A86FF] focus:border-transparent text-gray-900 placeholder-gray-400 bg-white text-[12px]"
            />

            {/* 비밀번호 입력 */}
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              required
              className="w-[300px] h-[30px] px-3 border border-[#2A86FF] rounded-[7px] focus:outline-none focus:ring-2 focus:ring-[#2A86FF] focus:border-transparent text-gray-900 placeholder-gray-400 bg-white text-[12px]"
            />

            {/* 버튼 그룹 */}
            <div className="flex gap-4 mt-3">
              <button
                type="submit"
                className="w-[70px] h-[30px] bg-[#2A86FF] text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-[12px] border border-[#000]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={handleAccount}
                className="w-[70px] h-[30px] bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors text-[12px] border border-[#000]"
              >
                Account
              </button>
            </div>
          </form>

          {/* 하단 링크 */}
          <div className="text-center text-[12px] text-gray-600">
            <p>개인정보처리방침</p>
            <p>문의 : e-mail@naver.com</p>
          </div>
        </div>
      </div>
    </>
  );
}
