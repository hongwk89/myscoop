'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface StartModalProps {
  isOpen: boolean;
  onClose: () => void;
  tournamentId: string;
  title: string;
  candidateCount: number;
}

export default function StartModal({ isOpen, onClose, tournamentId, title, candidateCount }: StartModalProps) {
  const router = useRouter();

  // 가능한 라운드 옵션 계산 (후보자 수에 따라)
  const getRoundOptions = () => {
    const options = [];
    let round = 2;
    while (round <= candidateCount) {
      options.push(round);
      round *= 2;
    }
    return options.reverse(); // 큰 수부터 표시
  };

  const roundOptions = getRoundOptions();
  const [selectedRound, setSelectedRound] = useState(roundOptions[0] || 16);

  if (!isOpen) return null;

  const handleStart = () => {
    router.push(`/detail/${tournamentId}?round=${selectedRound}`);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-[20px] p-6 w-[90%] max-w-[360px] relative">
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
        >
          ×
        </button>

        {/* 트로피 이미지 */}
        <div className="flex justify-center mb-4">
          <Image
            src="/trophy.svg"
            alt="Trophy"
            width={160}
            height={100}
            className="w-[160px] h-[100px]"
          />
        </div>

        {/* 월드컵 제목 */}
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          {title}
        </h2>

        {/* Select starting round */}
        <p className="text-sm text-center text-gray-600 mb-4">
          Select starting round
        </p>

        {/* 라운드 선택 셀렉트 박스 */}
        <div className="mb-3">
          <select
            value={selectedRound}
            onChange={(e) => setSelectedRound(Number(e.target.value))}
            className="w-full h-[40px] px-4 border border-[#FF5863] rounded-[10px] text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5863] appearance-none cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23FF5863' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center',
            }}
          >
            {roundOptions.map((round) => (
              <option key={round} value={round}>
                Round {round}
              </option>
            ))}
          </select>
        </div>

        {/* 설명 텍스트 */}
        <p className="text-xs text-center text-gray-500 mb-6">
          Randomly pick {selectedRound} of the {candidateCount} candidates to face off.
        </p>

        {/* Start 버튼 */}
        <div className="flex justify-center">
          <button
            onClick={handleStart}
            className="flex items-center gap-2 bg-[#FF5863] text-white px-6 py-2 rounded-full hover:bg-[#e54d57] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Start
          </button>
        </div>
      </div>
    </div>
  );
}
