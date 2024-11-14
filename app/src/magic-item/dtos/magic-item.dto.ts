import { Expose, Transform } from 'class-transformer';

export class MagicItemDto {
	@Expose()
	@Transform(({ obj }) => obj._id)
	id: string;

	@Expose()
	name: string;

	@Expose()
	weight: number;

	@Expose()
	createdAt: string;

	@Expose()
	updatedAt: string;
}
