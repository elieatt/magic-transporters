import { IsNumber, IsString, Length, Min } from 'class-validator';

export class CreateItemDto {
  @IsString()
  @Length(1, 256)
  name: string;

  @IsNumber()
  @Min(1)
  weight: number;
}
