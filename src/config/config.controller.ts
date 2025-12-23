import {
  Controller,
  Get,
  Put,
  Body,
  Headers,
  ValidationPipe,
} from '@nestjs/common';
import { ConfigService } from './config.service';

@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  getConfig() {
    return this.configService.getConfig();
  }

  @Put()
  updateConfig(
    @Body(ValidationPipe) updateConfigDto: any,
    @Headers('x-admin-key') adminKey: string,
  ) {
    return this.configService.updateConfig(updateConfigDto, adminKey);
  }
}
