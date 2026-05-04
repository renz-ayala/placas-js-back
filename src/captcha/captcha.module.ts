import { Module } from '@nestjs/common';
import { CaptchaService } from './captcha.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [CaptchaService],
  exports: [CaptchaService],
})
export class CaptchaModule {}
