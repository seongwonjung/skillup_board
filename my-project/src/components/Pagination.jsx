export default function Pagination({ currentPage, totalPages, onPageChange }) {
  /*
  페이지 번호 클릭 시 URL 변경
  onPageChange로 부모의 setSearchParams 호출
  */
  const getPageNumbers = () => {
    const pages = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (endPage - startPage < 4) {
      if (startPage === 1) {
        endPage = Math.min(5, totalPages);
      } else if (endPage === totalPages) {
        startPage = Math.max(1, totalPages - 4);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      {/* PREV 버튼 */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className={`retro-font text-xs px-3 py-2 btn-90s ${
          currentPage === 1
            ? "bg-gray-500 text-gray-300 cursor-not-allowed opacity-50"
            : "bg-[#a8ffd9] text-[#0b0e13] hover:brightness-95"
        }`}
      >
        PREV
      </button>

      {/* 페이지 번호 */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`retro-font text-xs px-3 py-2 btn-90s ${
            page === currentPage
              ? "bg-[#ffe66d] text-[#0b0e13]" // 현재 페이지 (노란색)
              : "bg-[#a8ffd9] text-[#0b0e13] hover:brightness-95"
          }`}
        >
          {page}
        </button>
      ))}

      {/* NEXT 버튼 */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`retro-font text-xs px-3 py-2 btn-90s ${
          currentPage === totalPages
            ? "bg-gray-500 text-gray-300 cursor-not-allowed opacity-50"
            : "bg-[#a8ffd9] text-[#0b0e13] hover:brightness-95"
        }`}
      >
        NEXT
      </button>
    </div>
  );
}
