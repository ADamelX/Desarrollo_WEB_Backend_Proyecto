// src/medicamentos/medicamentos.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicamento } from './entities/medicamento.entity.js';
import { TomaMedicamento } from './entities/toma-medicamento.entity.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';

@Injectable()
export class MedicamentosService {

  constructor(
    @InjectRepository(Medicamento) private repositorio: Repository<Medicamento>,
    @InjectRepository(TomaMedicamento) private tomas: Repository<TomaMedicamento>,
  ) {}

  // Convierte el medicamento al formato que usa el frontend
  private aRespuesta(m: Medicamento) {
    return {
      id: m.id,
      nombre: m.nombre,
      marca: m.marca,
      frecuenciaHoras: m.frecuenciaHoras,
      horaRecordatorio: m.horaRecordatorio,
      pastillasTotales: m.pastillasTotales,
      pastillasRestantes: m.pastillasRestantes,
      fechaInicio: m.fechaInicio,
      fechaFin: m.fechaFin,
      historialTomas: [...(m.tomas ?? [])].sort((a, b) => a.id - b.id).map((t) => t.fechaHora),
    };
  }

  // Busca un medicamento activo que sea de ESTE usuario
  private async findPropio(id: number, usuarioId: number): Promise<Medicamento> {
    const medicamento = await this.repositorio.findOne({
      where: { id, activo: true, usuario: { id: usuarioId } },
      relations: { tomas: true },
    });
    if (!medicamento) {
      throw new NotFoundException(`Medicamento con ID ${id} no existe`);
    }
    return medicamento;
  }

  // Lee todos los medicamentos activos del usuario
  async findAll(usuarioId: number) {
    const medicamentos = await this.repositorio.find({
      where: { activo: true, usuario: { id: usuarioId } },
      relations: { tomas: true },
      order: { id: 'ASC' },
    });
    return medicamentos.map((m) => this.aRespuesta(m));
  }

  // Lee uno
  async findOne(id: number, usuarioId: number) {
    return this.aRespuesta(await this.findPropio(id, usuarioId));
  }

  // Registra un medicamento y calcula cuándo termina el tratamiento
  async create(dto: CreateMedicamentoDto, usuarioId: number) {
    const dosisPorDia = 24 / dto.frecuenciaHoras;
    const dias = Math.ceil(dto.pastillasTotales / dosisPorDia);

    const fin = new Date(`${dto.fechaInicio}T00:00:00Z`);
    fin.setUTCDate(fin.getUTCDate() + dias);

    const medicamento = await this.repositorio.save(
      this.repositorio.create({
        nombre: dto.nombre.trim(),
        marca: (dto.marca ?? '').trim(),
        frecuenciaHoras: dto.frecuenciaHoras,
        horaRecordatorio: dto.horaRecordatorio,
        pastillasTotales: dto.pastillasTotales,
        pastillasRestantes: dto.pastillasTotales,
        fechaInicio: dto.fechaInicio,
        fechaFin: fin.toISOString().slice(0, 10),
        usuario: { id: usuarioId },
      })
    );
    return this.aRespuesta(await this.findPropio(medicamento.id, usuarioId));
  }

  // Registra una toma: resta una pastilla y guarda la fecha y hora
  async tomar(id: number, usuarioId: number) {
    const medicamento = await this.findPropio(id, usuarioId);
    if (medicamento.pastillasRestantes <= 0) {
      throw new BadRequestException('El tratamiento ya terminó');
    }

    await this.tomas.save(this.tomas.create({ medicamento: { id } }));
    await this.repositorio.update(id, { pastillasRestantes: medicamento.pastillasRestantes - 1 });

    return this.aRespuesta(await this.findPropio(id, usuarioId));
  }

  // Eliminación LÓGICA
  async remove(id: number, usuarioId: number) {
    await this.findPropio(id, usuarioId);
    await this.repositorio.update(id, { activo: false });
    return { mensaje: 'Medicamento eliminado' };
  }
}