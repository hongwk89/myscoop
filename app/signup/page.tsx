'use client';

import { useState } from 'react';
import Image from 'next/image';
import Header from '@/app/components/Header';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || '회원가입에 실패했습니다.');
        return;
      }

      // 회원가입 성공 - 메인 페이지로 이동
      alert('회원가입 성공')
      window.location.href = '/login';
    } catch (error) {
      console.error('Signup error:', error);
      alert('서버 오류가 발생했습니다.');
    }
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

          {/* 회원가입 폼 */}
          <form onSubmit={handleSignup} className="space-y-3 mb-4 flex flex-col items-center">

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

            {/* 버튼 */}
            <div className="flex justify-center mt-3">
              <button
                type="submit"
                className="w-[70px] h-[30px] bg-[#2A86FF] text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors text-[12px] border border-[#000]"
              >
                Account
              </button>
            </div>
          </form>

          {/* 하단 링크 */}
          <div className="text-center text-[12px] text-gray-600">
            <p className="cursor-pointer hover:underline" onClick={() => window.location.href = '/login'}>
              뒤로가기
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
