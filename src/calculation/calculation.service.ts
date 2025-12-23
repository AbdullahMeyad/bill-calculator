import { Injectable } from '@nestjs/common';
import { ConfigService } from '../config/config.service';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class CalculationService {
  constructor(
    private readonly configService: ConfigService,
    private readonly supabaseService: SupabaseService,
  ) {}

  async calculateBill(calculateDto: any) {
    const { units } = calculateDto;
    const config = await this.configService.getConfig();

    const subtotal = units * config.ratePerUnit;
    const vatAmount = subtotal * (config.vatPercentage / 100);
    const total = subtotal + vatAmount + config.serviceCharge;

    const result = {
      units,
      ratePerUnit: config.ratePerUnit,
      subtotal: parseFloat(subtotal.toFixed(2)),
      vatPercentage: config.vatPercentage,
      vatAmount: parseFloat(vatAmount.toFixed(2)),
      serviceCharge: config.serviceCharge,
      total: parseFloat(total.toFixed(2)),
    };

    // Save calculation to database
    const supabase = this.supabaseService.getClient();
    await supabase
      .from('calculations')
      .insert([
        {
          units: units,
          result: result,
        },
      ]);

    return result;
  }
}
