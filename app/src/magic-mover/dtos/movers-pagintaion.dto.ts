import { Expose, Type } from 'class-transformer';
import { BasePaginationDto } from '../../common/dtos/base-pagination.dto';
import { MagicMoverDto } from './magic-mover.dto';

export class MoversPaginationDto extends BasePaginationDto {
	@Expose()
	@Type(() => MagicMoverDto)
	docs: MagicMoverDto[];
}
