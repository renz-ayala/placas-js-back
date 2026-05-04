import { HttpStatus, Injectable } from '@nestjs/common';
import { Plate } from './entities/plate.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlateResponse } from './dto/plate-response.dto';

@Injectable()
export class PlatesService {
  constructor(
    @InjectRepository(Plate)
    private readonly PlateRepository: Repository<Plate>,
  ) {}

  async findOne(numPlaca: string): Promise<PlateResponse> {
    const validators: string = '^[A-Z0-9Ñ]{6,7}$';

    if (!numPlaca || !numPlaca.match(validators)) {
      return PlateResponse.error(
        numPlaca,
        'El formato de placa es inválido',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      const plate = await this.PlateRepository.findOne({
        where: { numero_placa: numPlaca },
      });

      if (!plate)
        return PlateResponse.error(
          numPlaca,
          'La placa no existe en los registros',
          HttpStatus.NOT_FOUND,
        );

      const res = new PlateResponse();
      res.numPlaca = plate.numero_placa;
      res.marca = plate.marca;
      res.modelo = plate.modelo;
      res.color = plate.color;
      res.anioFabricacion = plate.anio_fabricacion;
      res.propietario = plate.propietario_dni;
      res.estado = plate.estado;
      res.fechaRegistro = plate.fecha_registro;
      res.observaciones = plate.observaciones;
      res.status = HttpStatus[HttpStatus.OK];
      res.response = 'Operación Correcta';
      return res;
    } catch (error) {
      console.error('Error crítico al consultar placa ', numPlaca, error);
      return PlateResponse.error(
        numPlaca,
        'Hubo un error en la operación',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
