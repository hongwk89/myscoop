import Image from "next/image";
import { cookies } from "next/headers";
import LogoutButton from "./LogoutButton";

export default async function Header() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('accessToken');
  const isLoggedIn = !!accessToken;

  return (
    <header className="bg-[#2A86FF] text-white p-3 sm:p-4 h-auto sm:h-12 flex justify-between items-center">
      {/* 왼쪽: 로고 + 메뉴 */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
        <a href="/" className="text-xl font-bold text-white flex-shrink-0">
          <Image src="/logo.svg" alt="MYScoop" width={100} height={16} className="sm:w-[120px] sm:h-[20px] md:w-[145px] md:h-[24px]" />
        </a>
        <nav>
          <ul className="flex items-center gap-3 sm:gap-4 md:gap-6">
            <li><a href="/" className="hover:text-blue-200 text-sm sm:text-base whitespace-nowrap">worldcup</a></li>
            <li><a href="/create" className="hover:text-blue-200 text-sm sm:text-base whitespace-nowrap">making</a></li>
          </ul>
        </nav>
      </div>

      {/* 오른쪽: 유저 로그인/로그아웃 */}
      {isLoggedIn ? (
        <LogoutButton />
      ) : (
        <a href="/login" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Image src="/user.svg" alt="User" width={18} height={18} className="sm:w-[20px] sm:h-[20px] md:w-[22px] md:h-[22px]" />
          <span className="text-sm sm:text-base whitespace-nowrap">login</span>
        </a>
      )}
    </header>
  );
}
