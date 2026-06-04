'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import StartModal from './StartModal';

interface Candidate {
  imageUrl: string;
  name: string;
}

interface WorldCupCardProps {
  id: string;
  title: string;
  candidates: Candidate[];
}

export default function WorldCupCard({ id, title, candidates }: WorldCupCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-[10px] border border-black overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="aspect-[4/3] bg-gray-100 flex">
          <div className="relative w-1/2 h-full">
            <Image
              src={candidates[0]?.imageUrl || '/placeholder.png'}
              alt={candidates[0]?.name || 'Candidate 1'}
              fill
              className="object-cover"
            />
          </div>
          <div className="relative w-1/2 h-full">
            <Image
              src={candidates[1]?.imageUrl || '/placeholder.png'}
              alt={candidates[1]?.name || 'Candidate 2'}
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="p-3">
          <p className="text-black text-m font-bold pb-3 text-center">{title}</p>
          <div className="flex gap-1">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex-1 bg-[#FF5863] text-black text-xs px-2 py-2 rounded-[7px] flex items-center justify-center gap-1 transition-colors border border-black hover:bg-[#e54d57]"
            >
              <Image src="/start.svg" alt="start" width={17} height={17} />
              Start
            </button>
            <Link
              href={`/rank/${id}`}
              className="flex-1 bg-[#FFD413] text-black text-xs px-2 py-2 rounded-[7px] flex items-center justify-center gap-1 transition-colors border border-black"
            >
              <Image src="/rank.svg" alt="rank" width={17} height={17} />
              Rank
            </Link>
            <button className="flex-1 bg-[#95FC35] text-black text-xs px-2 py-2 rounded-[7px] flex items-center justify-center gap-1 transition-colors border border-black">
              <Image src="/share.svg" alt="share" width={17} height={17} />
              Share
            </button>
          </div>
        </div>
      </div>

      <StartModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tournamentId={id}
        title={title}
        candidateCount={candidates.length}
      />
    </>
  );
}
