/**
 * Generic search, filter, sorting, and pagination engine for dataset collections
 */

import { SortOrder } from '../types';

/**
 * Filter array by case-insensitive text match against multiple property keys
 */
export function filterBySearchQuery<T extends Record<string, any>>(
  items: T[],
  query: string,
  searchableKeys: Array<keyof T>
): T[] {
  if (!query || !query.trim()) return items;
  const cleanQuery = query.trim().toLowerCase();

  return items.filter(item => {
    return searchableKeys.some(key => {
      const val = item[key];
      if (val === null || val === undefined) return false;
      if (typeof val === 'string' || typeof val === 'number') {
        return String(val).toLowerCase().includes(cleanQuery);
      }
      if (Array.isArray(val)) {
        return val.some((element: any) => String(element).toLowerCase().includes(cleanQuery));
      }
      return false;
    });
  });
}

/**
 * Generic sort function for arrays of objects
 */
export function sortItems<T extends Record<string, any>>(
  items: T[],
  sortField: keyof T,
  sortOrder: SortOrder = 'asc'
): T[] {
  return [...items].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (valA === null || valA === undefined) return sortOrder === 'asc' ? 1 : -1;
    if (valB === null || valB === undefined) return sortOrder === 'asc' ? -1 : 1;

    // Handle date strings
    if (typeof valA === 'string' && typeof valB === 'string' && !isNaN(Date.parse(valA)) && !isNaN(Date.parse(valB))) {
      const dateA = new Date(valA).getTime();
      const dateB = new Date(valB).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    }

    if (typeof valA === 'string' && typeof valB === 'string') {
      const cmp = valA.localeCompare(valB, undefined, { sensitivity: 'base' });
      return sortOrder === 'asc' ? cmp : -cmp;
    }

    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    }

    return 0;
  });
}

/**
 * Paginate an array of items
 */
export function paginateItems<T>(
  items: T[],
  page: number = 1,
  pageSize: number = 10
): {
  paginatedItems: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
} {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedItems = items.slice(startIndex, startIndex + pageSize);

  return {
    paginatedItems,
    totalItems,
    totalPages,
    currentPage,
  };
}
