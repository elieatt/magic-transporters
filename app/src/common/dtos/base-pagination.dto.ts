import { Expose } from 'class-transformer';

class Meta {
	@Expose()
	totalCount: number;

	@Expose()
	totalPages: number;

	@Expose()
	currentPage: number;

	@Expose()
	limit: number;
}
export class BasePaginationDto {
	@Expose()
	meta: Meta;
}
