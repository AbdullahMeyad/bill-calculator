import { Controller, Post, Body, ValidationPipe } from '@nestjs/common';
import { CalculationService } from './calculation.service';

@Controller('calculate')
export class CalculationController {
  constructor(private readonly calculationService: CalculationService) {}

  @Post()
  calculateBill(
    @Body(ValidationPipe) calculateDto: any,
  ) {
    return this.calculationService.calculateBill(calculateDto);
  }
}
