import { Expose, Transform } from 'class-transformer';

export class MagicMoverDto {
	@Expose()
	@Transform(({ obj }) => obj._id)
	id: string;

	@Expose()
	weightLimit: number;

	@Expose()
	questState: string;

	@Expose()
	totalCarriedWeight: number;

	@Expose()
	missionsCompleted: number;

	@Expose()
	createdAt: string;

	@Expose()
	updatedAt: string;
}
