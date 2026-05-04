import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { PlatesService } from './plates.service';
import { PlateRequest } from './dto/plate-request.dto';
import { PlateResponse } from './dto/plate-response.dto';
import express from 'express';
import { CaptchaService } from '../captcha/captcha.service';
import { ReportService } from './report/report.service';

@Controller('placas')
export class PlatesController {
  constructor(
    private readonly platesService: PlatesService,
    private readonly captchaService: CaptchaService,
    private readonly reportService: ReportService,
  ) {}

  @Post('verificar')
  async verify(@Body() data: PlateRequest, @Res() res: express.Response) {
    if (!(await this.captchaService.verifyCaptcha(data.idTransaction))) {
      const resp = PlateResponse.error(
        data.numPlaca,
        'El captcha es inválido/expirado',
        HttpStatus.BAD_REQUEST,
      );
      return res.status(HttpStatus.BAD_REQUEST).json(resp);
    }
    const response: PlateResponse = await this.platesService.findOne(
      data.numPlaca,
    );
    switch (response.status) {
      case 'OK':
        return res.status(HttpStatus.OK).json(response);
      case 'NOT_FOUND':
        return res.status(HttpStatus.NOT_FOUND).json(response);
      case 'BAD_REQUEST':
        return res.status(HttpStatus.BAD_REQUEST).json(response);
      case 'INTERNAL_SERVER_ERROR':
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(response);
      default:
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(response);
    }
  }

  @Post('obtener-reporte')
  async downloadReport(
    @Body() body: { numPlaca: string },
    @Res() res: express.Response,
  ) {
    try {
      const plateData = await this.platesService.findOne(body.numPlaca);

      if (!plateData || plateData.status !== 'OK') {
        return res.status(HttpStatus.NOT_FOUND).json({
          message: 'No se encontraron datos para generar el reporte',
        });
      }

      const pdfBuffer = await this.reportService.generateReport(plateData);

      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Reporte-${body.numPlaca}.pdf"`,
        'Content-Length': pdfBuffer.length,
        'Access-Control-Expose-Headers': 'Content-Disposition',
      });

      return res.status(HttpStatus.OK).send(pdfBuffer);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Error desconocido';
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Error al generar el reporte',
        error: errorMessage,
      });
    }
  }
}
