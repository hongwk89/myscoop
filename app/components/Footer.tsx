export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-auto">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">&copy; 2025 이상형 월드컵. All rights reserved.</p>
          </div>
          <div className="flex space-x-4">
            <a href="/privacy" className="text-sm hover:text-gray-300">개인정보처리방침</a>
            <a href="/terms" className="text-sm hover:text-gray-300">이용약관</a>
            <a href="/contact" className="text-sm hover:text-gray-300">문의하기</a>
          </div>
        </div>
      </div>
    </footer>
  );
}