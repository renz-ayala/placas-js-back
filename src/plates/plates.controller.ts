import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { PlatesService } from './plates.service';
import { PlateRequest } from './dto/plate-request.dto';
import { PlateResponse } from './dto/plate-response.dto';
import express from 'express';

@Controller('placas')
export class PlatesController {
  constructor(private readonly platesService: PlatesService) {}

  @Post('verificar')
  async verify(@Body() data: PlateRequest, @Res() res: express.Response) {
    const response: PlateResponse = await this.platesService.findOne(
      data.numPlaca,
    );
    switch (response.status) {
      case HttpStatus.OK:
        return res.status(HttpStatus.OK).json(response);
      case HttpStatus.NOT_FOUND:
        return res.status(HttpStatus.NOT_FOUND).json(response);
      case HttpStatus.BAD_REQUEST:
        return res.status(HttpStatus.BAD_REQUEST).json(response);
      case HttpStatus.INTERNAL_SERVER_ERROR:
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(response);
      default:
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(response);
    }
  }
}
