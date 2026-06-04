'use client';

import Image from "next/image";

export default function LogoutButton() {
  const handleLogout = async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
    });
    window.location.href = '/';
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 hover:opacity-80 transition-opacity"
    >
      <Image src="/user.svg" alt="User" width={18} height={18} className="sm:w-[20px] sm:h-[20px] md:w-[22px] md:h-[22px]" />
      <span className="text-sm sm:text-base whitespace-nowrap">logout</span>
    </button>
  );
}
