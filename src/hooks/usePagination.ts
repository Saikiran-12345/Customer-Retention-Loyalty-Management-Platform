import { useState, useMemo } from 'react';

export interface UsePaginationOptions {
  totalItems: number;
  initialPageSize?: number;
  initialPage?: number;
}

export function usePagination({ totalItems, initialPageSize = 10, initialPage = 1 }: UsePaginationOptions) {
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(totalItems / pageSize));
  }, [totalItems, pageSize]);

  const changePage = (newPage: number) => {
    const valid = Math.min(Math.max(1, newPage), totalPages);
    setPage(valid);
  };

  const changePageSize = (newSize: number) => {
    setPageSize(newSize);
    setPage(1);
  };

  return {
    page,
    pageSize,
    totalPages,
    totalItems,
    changePage,
    changePageSize,
    nextPage: () => changePage(page + 1),
    prevPage: () => changePage(page - 1),
    canNext: page < totalPages,
    canPrev: page > 1,
  };
}
