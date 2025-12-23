import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class ConfigService {
  constructor(private readonly supabaseService: SupabaseService) {
    this.initializeDefaultConfig();
  }

  private async initializeDefaultConfig() {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('config')
      .select('*')
      .limit(1);

    if (error) {
      throw new Error(`Database error: ${error.message}`);
    }

    if (!data || data.length === 0) {
      const { error: insertError } = await supabase
        .from('config')
        .insert([
          {
            rate_per_unit: 0.15,
            vat_percentage: 19.0,
            service_charge: 10.0,
          },
        ]);

      if (insertError) {
        throw new Error(`Insert error: ${insertError.message}`);
      }
    }
  }

  async getConfig() {
    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('config')
      .select('*')
      .order('id', { ascending: false })
      .limit(1)
      .single();

    if (error) {
      throw new Error(`Database error: ${error.message}`);
    }

    if (!data) {
      throw new Error('Configuration not found');
    }

    return {
      id: data.id,
      ratePerUnit: parseFloat(data.rate_per_unit),
      vatPercentage: parseFloat(data.vat_percentage),
      serviceCharge: parseFloat(data.service_charge),
      createdAt: data.created_at,
    };
  }

  async updateConfig(updateConfigDto: any, adminKey: string) {
    if (adminKey !== process.env.ADMIN_KEY) {
      throw new UnauthorizedException('Invalid admin key');
    }

    const supabase = this.supabaseService.getClient();
    
    const { data, error } = await supabase
      .from('config')
      .insert([
        {
          rate_per_unit: updateConfigDto.ratePerUnit,
          vat_percentage: updateConfigDto.vatPercentage,
          service_charge: updateConfigDto.serviceCharge,
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(`Database error: ${error.message}`);
    }

    return {
      id: data.id,
      ratePerUnit: parseFloat(data.rate_per_unit),
      vatPercentage: parseFloat(data.vat_percentage),
      serviceCharge: parseFloat(data.service_charge),
      createdAt: data.created_at,
    };
  }
}
