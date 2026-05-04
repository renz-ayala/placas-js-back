import { HttpStatus } from '@nestjs/common';

export class PlateResponse {
  numPlaca: string;
  marca: string | null;
  modelo: string | null;
  color: string | null;
  anioFabricacion: number | null;
  propietario: string | null;
  estado: string | null;
  fechaRegistro: Date | null;
  observaciones: string | null;
  response: string;
  status: string;

  static error(
    numero: string,
    mensaje: string,
    status: HttpStatus,
  ): PlateResponse {
    const res = new PlateResponse();
    res.numPlaca = numero;
    res.response = mensaje;
    res.status = HttpStatus[status];
    return res;
  }
}
