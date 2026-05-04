import { Injectable, Logger } from '@nestjs/common';
//import * as PDFDocument from 'pdfkit';
import { PlateResponse } from '../dto/plate-response.dto';

@Injectable()
export class ReportService {
  private readonly log = new Logger(ReportService.name);

  async generateReport(data: PlateResponse): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-require-imports
      const PDFDocument = require('pdfkit');

      // eslint-disable-next-line @typescript-eslint/no-unsafe-call
      const doc = new PDFDocument({
        size: 'A4',
        margin: 50,
      }) as PDFKit.PDFDocument;

      const buffers: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', (err) => {
        this.log.error('Error en PDFKit:', err);
        reject(err);
      });

      // Encabezado
      doc
        .fillColor('#1A5276')
        .fontSize(16)
        .text('CONSULTA DE PLACAS', { align: 'center' });
      doc.moveDown(0.5);
      doc.moveTo(50, doc.y).lineTo(550, doc.y).strokeColor('#1A5276').stroke();
      doc.moveDown(1);

      // Secciones
      const addSection = (title: string) => {
        doc.rect(50, doc.y, 500, 20).fill('#F2F2F2');
        doc
          .fillColor('#000000')
          .fontSize(12)
          .text(` ${title}`, 55, doc.y - 15);
        doc.moveDown(0.5);
      };

      const addRow = (label: string, value: any) => {
        const currentY = doc.y;
        const displayValue =
          value instanceof Date
            ? value.toLocaleDateString('es-PE')
            : value !== null && value !== undefined
              ? String(value)
              : '---';

        doc
          .fillColor('#000000')
          .fontSize(10)
          .font('Helvetica-Bold')
          .text(label, 50, currentY);
        doc.font('Helvetica').text(displayValue, 200, currentY);
        doc
          .moveTo(50, doc.y + 2)
          .lineTo(550, doc.y + 2)
          .strokeColor('#EEEEEE')
          .stroke();
        doc.moveDown(0.8);
      };

      addSection('DETALLES DEL VEHÍCULO');
      addRow('Número de Placa:', data.numPlaca);
      addRow('Marca:', data.marca);
      addRow('Modelo:', data.modelo);
      addRow('Color:', data.color);
      addRow('Año de Fabricación:', data.anioFabricacion);
      doc.moveDown(1);

      addSection('INFORMACIÓN EXTRA');
      addRow('Propietario:', data.propietario);
      addRow('Estado:', data.estado);
      addRow('Fecha de Registro:', data.fechaRegistro);

      const fecha = new Date().toLocaleString('es-PE');
      doc
        .fontSize(8)
        .fillColor('#787878')
        .text(fecha, 50, 780, { align: 'center' });

      doc.end();
    });
  }
}
