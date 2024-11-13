import { Document } from 'mongoose';

export interface Pagination<T extends Document> {
  meta: {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };

  docs: T[];
}
