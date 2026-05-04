import { Module } from '@nestjs/common';
import { PlatesService } from './plates.service';
import { PlatesController } from './plates.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Plate } from './entities/plate.entity';
import { CaptchaModule } from '../captcha/captcha.module';
import { ReportService } from './report/report.service';

@Module({
  imports: [TypeOrmModule.forFeature([Plate]), CaptchaModule],
  controllers: [PlatesController],
  providers: [PlatesService, ReportService],
})
export class PlatesModule {}
