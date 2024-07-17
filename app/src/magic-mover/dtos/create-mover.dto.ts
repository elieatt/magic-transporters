import { IsNumber, Min } from 'class-validator';

export class CreateMoverDto {
    @IsNumber()
    @Min(1)
    weightLimit: number;
}
