import { SORT_ORDER } from '../constants/index.js';

const parseSortOrder = (sortOrder) => {
  // const isKnowOrder = [SORT_ORDER.ASC, SORT_ORDER.DESC].includes(sortOrder);
  // if (isKnowOrder) return sortOrder;
  // return SORT_ORDER.ASC;
  if(sortOrder === SORT_ORDER.ASC) return 1;
  return -1;
};

const parseSortBy = (sortBy) => {
  const keyOfRecepis = [
    'title',
    'time',
    'area' ,
    'calories' ,
    'createdAt',
    'updatedAt',
  ];
  if (keyOfRecepis.includes(sortBy)) {
    return sortBy;
  }
  return 'createdAt';
};

export const parseSortParams = (query) => {
  const { sortOrder, sortBy } = query;

  const parsedSortOrder = parseSortOrder(sortOrder);
  const parsedSortBy = parseSortBy(sortBy);

  return {
    sortOrder: parsedSortOrder,
    sortBy: parsedSortBy,
  };
};