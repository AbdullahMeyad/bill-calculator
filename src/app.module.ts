import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ConfigController } from './config/config.controller';
import { ConfigService } from './config/config.service';
import { CalculationController } from './calculation/calculation.controller';
import { CalculationService } from './calculation/calculation.service';
import { SupabaseService } from './supabase/supabase.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [ConfigController, CalculationController],
  providers: [SupabaseService, ConfigService, CalculationService],
})
export class AppModule {}
