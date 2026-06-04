'use client';

import Image from "next/image";
import { useEffect, useState, use } from "react";
import Confetti from "@/app/components/Confetti";

export default function DetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params);
  const [data, setData] = useState<any>(null);
  const [participationId, setParticipationId] = useState<string>('');
  const [selectedCandidates, setSelectedCandidates] = useState<any[]>([]);
  const [currentRoundCandidates, setCurrentRoundCandidates] = useState<any[]>([]); // 현재 라운드 후보들
  const [winners, setWinners] = useState<any[]>([]); // 현재 라운드 승자들
  const [currentMatchIndex, setCurrentMatchIndex] = useState<number>(0); // 현재 매치 번호 (1부터 시작)
  const [round, setRound] = useState<number>(1); // 현재 라운드
  const [winnerPosition, setWinnerPosition] = useState<'left' | 'right' | null>(null); // 우승자 위치
  const [isTransitioning, setIsTransitioning] = useState(false); // 애니메이션 진행중
  const [showConfetti, setShowConfetti] = useState(false); // 컨페티 표시

  useEffect(() => {
    async function fetchData() {
      // API에서 상세 데이터 가져오기
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tournaments/${id}`, {
        cache: 'no-store'
      });

      if (!res.ok) {
        return;
      }

      const tournamentData = await res.json();
      setData(tournamentData);

      // localStorage에서 저장된 participationId 확인
      const savedParticipationId = localStorage.getItem(`participation_${id}`);
      let participationData;
      let existingProgress = null;

      if (savedParticipationId) {
        // 기존 진행 상황 가져오기
        const progressRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/participation/${savedParticipationId}`);

        if (progressRes.ok) {
          existingProgress = await progressRes.json();
          participationData = existingProgress;
          setParticipationId(savedParticipationId);
        }
      }

      // 기존 진행이 없으면 새로 시작
      if (!existingProgress) {
        const participationRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/participation`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            tournamentId: tournamentData.id
          })
        });

        participationData = await participationRes.json();
        setParticipationId(participationData.id);
      }

      // 진행 상황 복원 또는 새로 시작
      if (existingProgress && existingProgress.tournamentChoices && existingProgress.tournamentChoices.length > 0) {
        // 마지막 선택 정보
        const lastChoice = existingProgress.tournamentChoices[existingProgress.tournamentChoices.length - 1];
        const lastRound = lastChoice.round;
        const lastMatchOrder = lastChoice.matchOrder;

        // 현재(마지막) 라운드에서 승리한 후보들 추출
        const currentRoundWinners = existingProgress.tournamentChoices
          .filter((choice: any) => choice.round === lastRound)
          .map((choice: any) =>
            tournamentData.candidates.find((c: any) => c.id === choice.selectedCandidateId)
          );

        // 현재 라운드에서 이미 매치가 진행된 후보들 ID 추출
        const currentRoundMatchedIds = new Set();
        existingProgress.tournamentChoices
          .filter((choice: any) => choice.round === lastRound)
          .forEach((choice: any) => {
            choice.candidateIds.forEach((candidateId: string) => {
              currentRoundMatchedIds.add(candidateId);
            });
          });

        // 현재 라운드의 전체 후보 결정
        // 1라운드면 전체 candidates, 아니면 이전 라운드 승자들
        let currentRoundAllCandidates;
        if (lastRound === 1) {
          currentRoundAllCandidates = tournamentData.candidates;
        } else {
          // 이전 라운드 승자들
          const prevRoundWinners = existingProgress.tournamentChoices
            .filter((choice: any) => choice.round === lastRound - 1)
            .map((choice: any) =>
              tournamentData.candidates.find((c: any) => c.id === choice.selectedCandidateId)
            );
          currentRoundAllCandidates = prevRoundWinners;
        }

        // 현재 라운드에서 아직 매치 안한 후보들
        const remainingCandidates = currentRoundAllCandidates.filter(
          (candidate: any) => !currentRoundMatchedIds.has(candidate.id)
        );

        // 현재 라운드 총 매치 수와 완료된 매치 수
        const totalMatchesInRound = currentRoundAllCandidates.length / 2;
        const completedMatchCount = currentRoundWinners.length;

        // 현재 라운드가 끝났는지 확인
        if (completedMatchCount >= totalMatchesInRound) {
          // 현재 라운드 완료 → 다음 라운드 시작
          const nextRound = lastRound + 1;
          const shuffled = [...currentRoundWinners].sort(() => Math.random() - 0.5);

          setCurrentRoundCandidates(shuffled);
          setSelectedCandidates(shuffled.slice(0, 2));
          setCurrentMatchIndex(1);
          setWinners([]);
          setRound(nextRound);
        } else {
          // 현재 라운드 계속 진행
          const shuffled = [...remainingCandidates].sort(() => Math.random() - 0.5);

          setCurrentRoundCandidates(currentRoundAllCandidates);
          setSelectedCandidates(shuffled.slice(0, 2));
          setCurrentMatchIndex(lastMatchOrder + 1);
          setWinners(currentRoundWinners);
          setRound(lastRound);
        }
      } else {
        // 새로 시작
        const shuffled = [...tournamentData.candidates].sort(() => Math.random() - 0.5);
        setCurrentRoundCandidates(shuffled);
        setSelectedCandidates(shuffled.slice(0, 2));
        setCurrentMatchIndex(1);
        setWinners([]);
        setRound(1);
      }
    }

    fetchData();
  }, [id]);

  const handleChoice = async (candidate: any) => {
    // 우승자 위치 파악
    const position = candidate.id === selectedCandidates[0].id ? 'left' : 'right';

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/participation/${participationId}/choice`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        "round": round,
        "matchOrder": currentMatchIndex,
        "selectedCandidateId": candidate.id,
        "candidateIds": [selectedCandidates[0].id, selectedCandidates[1].id]
      })
    });

    localStorage.setItem(`participation_${id}`, participationId);

    // 승자를 winners에 추가
    const newWinners = [...winners, candidate];
    setWinners(newWinners);

    // 현재 라운드에서 다음 매치가 있는지 확인
    const nextMatchStartIndex = currentMatchIndex * 2;

    if (nextMatchStartIndex < currentRoundCandidates.length) {
      // 현재 라운드에 아직 매치가 남음
      const nextCandidates = currentRoundCandidates.slice(nextMatchStartIndex, nextMatchStartIndex + 2);
      setSelectedCandidates(nextCandidates);
      setCurrentMatchIndex(currentMatchIndex + 1);
    } else {
      // 현재 라운드 종료, 다음 라운드로
      if (newWinners.length === 1) {
        // 우승자 결정 - 애니메이션 시작
        setWinnerPosition(position);

        localStorage.removeItem(`participation_${id}`)

        // 1단계: 패배자 페이드아웃 (500ms)
        setTimeout(() => {
          setIsTransitioning(true);
        }, 100);

        // 2단계: 우승자 텍스트 표시 및 컨페티 시작 (애니메이션 완료 후)
        setTimeout(() => {
          setShowConfetti(true);
        }, 1600);
      } else if (newWinners.length >= 2) {
        // 다음 라운드 시작
        setCurrentRoundCandidates(newWinners);
        setSelectedCandidates(newWinners.slice(0, 2));
        setCurrentMatchIndex(1);
        setWinners([]);
        setRound(round + 1);
      }
    }
  };

  if (!data || selectedCandidates.length === 0) {
    return <div className="h-dvh bg-[#FAF2E4] flex items-center justify-center">Loading...</div>;
  }

  // 현재 라운드 이름 계산 (8강, 4강, 결승 등)
  const getRoundName = () => {
    const remainingCount = currentRoundCandidates.length;
    if (remainingCount === 2) return '결승';
    return `${remainingCount}강`;
  };

  return (
    <div className="h-dvh bg-[#FAF2E4] relative overflow-hidden">
      {/* VS 대결 영역 - 화면 전체 꽉 차게 */}
      <div className="h-full flex relative">
        {/* 왼쪽 컨테이너 */}
        <div
          className={`h-full transition-all duration-1000 ease-out ${
            winnerPosition === 'left' && isTransitioning
              ? 'w-full flex items-center justify-center'
              : winnerPosition === 'right' && !isTransitioning
              ? 'w-1/2 opacity-100'
              : winnerPosition === 'right' && isTransitioning
              ? 'w-0 opacity-0'
              : 'w-1/2'
          }`}
        >
          <div
            className={`relative bg-gray-300 cursor-pointer ${
              winnerPosition === 'left' && isTransitioning
                ? 'w-full max-w-2xl h-full'
                : 'w-full h-full'
            }`}
            onClick={() => !winnerPosition && handleChoice(selectedCandidates[0])}
          >
            <Image
              src={selectedCandidates[0]?.imageUrl}
              alt={selectedCandidates[0]?.name}
              fill
              className={`object-cover ${winnerPosition === 'left' && isTransitioning ? 'rounded-lg' : ''}`}
            />
            {/* 왼쪽 후보 이름 */}
            {winnerPosition !== 'right' && (
              <div className="absolute bottom-16 left-0 right-0 z-20 pointer-events-none">
                <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-center text-white" style={{
                  textShadow: '2px 2px 0 black, -2px -2px 0 black, 2px -2px 0 black, -2px 2px 0 black, 0 2px 0 black, 0 -2px 0 black, 2px 0 0 black, -2px 0 0 black'
                }}>
                  {selectedCandidates[0]?.name}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* VS 아이콘 */}
        {!winnerPosition && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <Image src="/vs.svg" alt="VS" width={80} height={80} className="sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px]" />
          </div>
        )}

        {/* 오른쪽 컨테이너 */}
        <div
          className={`h-full transition-all duration-1000 ease-out ${
            winnerPosition === 'right' && isTransitioning
              ? 'w-full flex items-center justify-center'
              : winnerPosition === 'left' && !isTransitioning
              ? 'w-1/2 opacity-100'
              : winnerPosition === 'left' && isTransitioning
              ? 'w-0 opacity-0'
              : 'w-1/2'
          }`}
        >
          <div
            className={`relative bg-gray-400 cursor-pointer ${
              winnerPosition === 'right' && isTransitioning
                ? 'w-full max-w-2xl h-full'
                : 'w-full h-full'
            }`}
            onClick={() => !winnerPosition && handleChoice(selectedCandidates[1])}
          >
            <Image
              src={selectedCandidates[1]?.imageUrl}
              alt={selectedCandidates[1]?.name}
              fill
              className={`object-cover ${winnerPosition === 'right' && isTransitioning ? 'rounded-lg' : ''}`}
            />
            {/* 오른쪽 후보 이름 */}
            {winnerPosition !== 'left' && (
              <div className="absolute bottom-16 left-0 right-0 z-20 pointer-events-none">
                <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-center text-white" style={{
                  textShadow: '2px 2px 0 black, -2px -2px 0 black, 2px -2px 0 black, -2px 2px 0 black, 0 2px 0 black, 0 -2px 0 black, 2px 0 0 black, -2px 0 0 black'
                }}>
                  {selectedCandidates[1]?.name}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 타이틀 - 이미지 위에 겹치게 */}
      <div className="absolute top-4 sm:top-6 md:top-8 left-0 right-0 z-30 pointer-events-none">
        <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-center text-black" style={{
          textShadow: '2px 2px 0 white, -2px -2px 0 white, 2px -2px 0 white, -2px 2px 0 white, 0 2px 0 white, 0 -2px 0 white, 2px 0 0 white, -2px 0 0 white'
        }}>
          {data.title} {getRoundName()}
        </h1>
      </div>

      {/* 컨페티 효과 */}
      <Confetti active={showConfetti} />
    </div>
  );
}
