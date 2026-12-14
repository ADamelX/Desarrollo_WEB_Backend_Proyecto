// src/reportes/reportes.service.ts
import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import { HabitosService } from '../habitos/habitos.service.js';
import { MedicamentosService } from '../medicamentos/medicamentos.service.js';

@Injectable()
export class ReportesService {

  constructor(
    private readonly habitosService: HabitosService,
    private readonly medicamentosService: MedicamentosService,
  ) {}

  // Fecha (AAAA-MM-DD) menos N días, sin problemas de zona horaria
  private restarDias(fecha: string, dias: number): string {
    const dia = new Date(`${fecha}T00:00:00Z`);
    dia.setUTCDate(dia.getUTCDate() - dias);
    return dia.toISOString().slice(0, 10);
  }

  // El PDF usa una letra básica: se quitan los emojis y símbolos raros del texto
  private limpiar(texto: string): string {
    return texto.replace(/[^\p{L}\p{N}\s.,()\-\/]/gu, '').trim();
  }

  // Calcula las estadísticas de los últimos 7 días (termina en "fecha")
  private async calcular(usuarioId: number, fecha: string) {
    const habitos = await this.habitosService.findAll(usuarioId);
    const medicamentos = await this.medicamentosService.findAll(usuarioId);
    const nombresDia = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

    const dias = Array.from({ length: 7 }, (_, i) => {
      const dia = this.restarDias(fecha, 6 - i);

      // Cuántas veces se marcó cualquier hábito ese día
      const registros = habitos.reduce(
        (total, h) => total + h.historial.filter((f) => f === dia).length, 0);

      // Cuántos hábitos llegaron a su meta ese día
      const cumplidos = habitos.filter(
        (h) => h.historial.filter((f) => f === dia).length >= h.meta).length;

      return {
        fecha: dia,
        etiqueta: nombresDia[new Date(`${dia}T00:00:00Z`).getUTCDay()],
        registros,
        cumplidos,
        porcentaje: habitos.length ? Math.round((cumplidos / habitos.length) * 100) : 0,
      };
    });

    const resumen = {
      habitosActivos: habitos.length,
      medicamentosEnCurso: medicamentos.filter((m) => m.pastillasRestantes > 0).length,
      mejorRacha: habitos.reduce((max, h) => Math.max(max, h.mejorRacha), 0),
      registrosSemana: dias.reduce((total, d) => total + d.registros, 0),
      cumplimientoSemana: Math.round(dias.reduce((total, d) => total + d.porcentaje, 0) / 7),
    };

    return { resumen, dias, habitos, medicamentos };
  }

  // Datos para el gráfico estadístico
  async estadisticas(usuarioId: number, fecha: string) {
    const { resumen, dias } = await this.calcular(usuarioId, fecha);
    return { resumen, dias };
  }

  // Dibuja una tabla sencilla en el PDF
  private tabla(
    doc: InstanceType<typeof PDFDocument>,
    columnas: string[],
    filas: string[][],
    anchos: number[],
  ) {
    const inicioX = doc.page.margins.left;
    const ancho = anchos.reduce((a, b) => a + b, 0);
    let y = doc.y + 5;

    // Encabezado de la tabla
    doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000');
    let x = inicioX;
    columnas.forEach((columna, i) => {
      doc.text(columna, x, y, { width: anchos[i] });
      x += anchos[i];
    });
    y += 18;
    doc.moveTo(inicioX, y - 4).lineTo(inicioX + ancho, y - 4).stroke('#999999');

    // Filas
    doc.font('Helvetica').fontSize(10).fillColor('#000000');
    for (const fila of filas) {
      if (y > doc.page.height - 80) {   // si no cabe, nueva página
        doc.addPage();
        y = doc.page.margins.top;
      }
      x = inicioX;
      fila.forEach((celda, i) => {
        doc.text(celda, x, y, { width: anchos[i] });
        x += anchos[i];
      });
      y += 18;
    }

    doc.x = inicioX;
    doc.y = y + 5;
  }

  // Genera el reporte en PDF y lo devuelve como Buffer
  async generarPdf(usuario: { id: number; correo: string }, fecha: string): Promise<Buffer> {
    const { resumen, dias, habitos, medicamentos } = await this.calcular(usuario.id, fecha);

    return new Promise((resolve) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const partes: Buffer[] = [];
      doc.on('data', (parte: Buffer) => partes.push(parte));
      doc.on('end', () => resolve(Buffer.concat(partes)));

      const margen = doc.page.margins.left;

      // ---------- Encabezado ----------
      doc.fontSize(24).fillColor('#0d7d5a').font('Helvetica-Bold').text('VitaHabits', { align: 'center' });
      doc.fontSize(14).fillColor('#000000').font('Helvetica').text('Reporte de hábitos y medicación', { align: 'center' });
      doc.moveDown(0.5);
      doc.fontSize(10).fillColor('#555555').text(
        `Usuario: ${usuario.correo}   |   Generado el: ${fecha}`, { align: 'center' });
      doc.moveDown(1.5);

      // ---------- Resumen ----------
      doc.fontSize(13).fillColor('#0d7d5a').font('Helvetica-Bold').text('Resumen de la semana');
      doc.moveDown(0.3);
      doc.fontSize(11).fillColor('#000000').font('Helvetica');
      doc.text(`Hábitos activos: ${resumen.habitosActivos}`);
      doc.text(`Tratamientos en curso: ${resumen.medicamentosEnCurso}`);
      doc.text(`Mejor racha: ${resumen.mejorRacha} días`);
      doc.text(`Registros de los últimos 7 días: ${resumen.registrosSemana}`);
      doc.text(`Cumplimiento promedio: ${resumen.cumplimientoSemana}%`);
      doc.moveDown(1);

      // ---------- Gráfico de barras: registros por día ----------
      doc.fontSize(13).fillColor('#0d7d5a').font('Helvetica-Bold').text('Registros por día');
      const baseY = doc.y + 100;
      const maximo = Math.max(...dias.map((d) => d.registros), 1);
      dias.forEach((d, i) => {
        const alto = (d.registros / maximo) * 70;
        const x = margen + 10 + i * 70;
        doc.rect(x, baseY - alto, 40, alto).fill('#16a97b');
        doc.fillColor('#000000').font('Helvetica').fontSize(9);
        doc.text(String(d.registros), x, baseY - alto - 12, { width: 40, align: 'center' });
        doc.text(d.etiqueta, x, baseY + 4, { width: 40, align: 'center' });
      });
      doc.x = margen;
      doc.y = baseY + 30;

      // ---------- Tabla de hábitos ----------
      doc.fontSize(13).fillColor('#0d7d5a').font('Helvetica-Bold').text('Hábitos');
      if (habitos.length === 0) {
        doc.fontSize(10).fillColor('#000000').font('Helvetica').text('No hay hábitos activos.');
      } else {
        this.tabla(
          doc,
          ['Hábito', 'Meta', 'Racha', 'Mejor racha', 'Registros (7 días)'],
          habitos.map((h) => [
            this.limpiar(h.nombre),
            String(h.meta),
            String(h.racha),
            String(h.mejorRacha),
            String(h.historial.filter((f) => dias.some((d) => d.fecha === f)).length),
          ]),
          [195, 50, 60, 85, 105],
        );
      }
      doc.moveDown(1);

      // ---------- Tabla de medicamentos ----------
      doc.fontSize(13).fillColor('#0d7d5a').font('Helvetica-Bold').text('Medicación');
      if (medicamentos.length === 0) {
        doc.fontSize(10).fillColor('#000000').font('Helvetica').text('No hay medicamentos registrados.');
      } else {
        this.tabla(
          doc,
          ['Medicamento', 'Frecuencia', 'Pastillas restantes', 'Termina'],
          medicamentos.map((m) => [
            this.limpiar(m.marca ? `${m.nombre} (${m.marca})` : m.nombre),
            `Cada ${m.frecuenciaHoras} h`,
            `${m.pastillasRestantes} de ${m.pastillasTotales}`,
            m.fechaFin,
          ]),
          [185, 80, 100, 130],
        );
      }

      doc.end();
    });
  }
}