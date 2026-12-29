
"use client";

import { useMemo, useState } from "react";

type UsePaginationProps = {
  totalItems: number;
  initialPageSize?: number;
};

export function usePagination({
  totalItems,
  initialPageSize = 5,
}: UsePaginationProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const paginationRange = useMemo(() => {
    return {
      startIndex,
      endIndex,
    };
  }, [startIndex, endIndex]);

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(Math.max(1, page), totalPages));
  };

  const changePageSize = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  return {
    currentPage,
    pageSize,
    totalPages,
    startIndex: paginationRange.startIndex,
    endIndex: paginationRange.endIndex,
    goToPage,
    changePageSize,
  };
}
