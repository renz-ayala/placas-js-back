export class CaptchaResponse {
  success: boolean;
  'error-codes': string[];
  challenge_ts: string;
  hostname: string;
}
