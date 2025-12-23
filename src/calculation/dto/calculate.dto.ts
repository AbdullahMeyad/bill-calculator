import { IsNumber, Min } from 'class-validator';

export class CalculateDto {
  @IsNumber()
  @Min(0)
  units: number;
}
