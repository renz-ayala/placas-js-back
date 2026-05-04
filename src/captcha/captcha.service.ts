import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { CaptchaResponse } from './dto/captcha.dto';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CaptchaService {
  private readonly secretKey: string;
  private readonly log = new Logger(CaptchaService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.secretKey = this.configService.get<string>(
      'CLOUDFLARE_SECRET_KEY',
      '',
    );
  }

  async verifyCaptcha(token: string): Promise<boolean> {
    if (!this.secretKey) {
      this.log.error('Cloudflare no configurado');
      return false;
    }

    try {
      const url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
      const params = new URLSearchParams();
      params.append('secret', this.secretKey);
      params.append('response', token);

      const { data } = await firstValueFrom(
        this.httpService.post<CaptchaResponse>(url, params),
      );

      return data && data.success;
    } catch (err) {
      this.log.error('Error verificando captcha ', err);
      return false;
    }
  }
}
