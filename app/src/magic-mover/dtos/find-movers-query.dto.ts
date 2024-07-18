import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional, IsPositive, Max } from 'class-validator';

export class FindMoversQueryDto {
    @IsOptional()
    @IsPositive()
    @Transform(({ value }) => +value)
    @Max(100)
    limit: number = 10;

    @IsOptional()
    @IsPositive()
    @Transform(({ value }) => +value)
    page: number = 1;

    @IsOptional()
    @IsBoolean()
    @Transform(({ value }) => value === 'true')
    sortByCompletedMission?: boolean;

    @IsOptional()
    @IsIn(['asc', 'desc'])
    order: 'asc' | 'desc' = 'desc';
}
