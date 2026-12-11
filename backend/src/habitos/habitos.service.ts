// src/habitos/habitos.service.ts
import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Habito } from './entities/habito.entity.js';
import { RegistroHabito } from './entities/registro-habito.entity.js';
import { CreateHabitoDto } from './dto/create-habito.dto.js';
import { UpdateHabitoDto } from './dto/update-habito.dto.js';

@Injectable()
export class HabitosService {

  constructor(
    @InjectRepository(Habito) private repositorio: Repository<Habito>,
    @InjectRepository(RegistroHabito) private registros: Repository<RegistroHabito>,
  ) {}

  // Convierte el hábito al formato que usa el frontend
  private aRespuesta(h: Habito) {
    return {
      id: h.id,
      nombre: h.nombre,
      clave: h.clave,
      esPersonalizado: h.esPersonalizado,
      meta: h.meta,
      racha: h.racha,
      mejorRacha: h.mejorRacha,
      ultimaFechaCompletado: h.ultimaFechaCompletado,
      creadoEn: h.creadoEn,
      historial: (h.registros ?? []).map((r) => r.fecha),
    };
  }

  // Busca un hábito activo que sea de ESTE usuario
  private async findPropio(id: number, usuarioId: number): Promise<Habito> {
    const habito = await this.repositorio.findOne({
      where: { id, activo: true, usuario: { id: usuarioId } },
      relations: { registros: true },
    });
    if (!habito) {
      throw new NotFoundException(`Hábito con ID ${id} no existe`);
    }
    return habito;
  }

  // Día anterior (AAAA-MM-DD) calculado sin problemas de zona horaria
  private diaAnterior(fecha: string): string {
    const dia = new Date(`${fecha}T00:00:00Z`);
    dia.setUTCDate(dia.getUTCDate() - 1);
    return dia.toISOString().slice(0, 10);
  }

  // Lee todos los hábitos activos del usuario
  async findAll(usuarioId: number) {
    const habitos = await this.repositorio.find({
      where: { activo: true, usuario: { id: usuarioId } },
      relations: { registros: true },
      order: { id: 'ASC' },
    });
    return habitos.map((h) => this.aRespuesta(h));
  }

  // Lee un hábito
  async findOne(id: number, usuarioId: number) {
    return this.aRespuesta(await this.findPropio(id, usuarioId));
  }

  // Crea un hábito
  async create(dto: CreateHabitoDto, usuarioId: number) {
    if (dto.clave) {
      const existe = await this.repositorio.findOne({
        where: { clave: dto.clave, activo: true, usuario: { id: usuarioId } },
      });
      if (existe) {
        throw new ConflictException('Ese hábito ya está activo');
      }
    }

    const habito = await this.repositorio.save(
      this.repositorio.create({
        nombre: dto.nombre.trim(),
        clave: dto.clave ?? null,
        esPersonalizado: !dto.clave,
        meta: dto.meta,
        usuario: { id: usuarioId },
      })
    );
    return this.aRespuesta(await this.findPropio(habito.id, usuarioId));
  }

  // Actualiza el nombre y/o la meta
  async update(id: number, dto: UpdateHabitoDto, usuarioId: number) {
    await this.findPropio(id, usuarioId); // comprueba que existe y es suyo
    if (Object.keys(dto).length === 0) {
      throw new BadRequestException('No enviaste nada para actualizar');
    }
    await this.repositorio.update(id, dto);
    return this.aRespuesta(await this.findPropio(id, usuarioId));
  }

  // Eliminación LÓGICA: no se borra, se marca como inactivo
  async remove(id: number, usuarioId: number) {
    await this.findPropio(id, usuarioId);
    await this.repositorio.update(id, { activo: false });
    return { mensaje: 'Hábito eliminado' };
  }

  // Marca el hábito una vez (un vaso, una sesión...) y actualiza la racha
  async marcar(id: number, fecha: string, usuarioId: number) {
    const habito = await this.findPropio(id, usuarioId);

    const vecesHoy = habito.registros.filter((r) => r.fecha === fecha).length;
    if (vecesHoy >= habito.meta) {
      throw new BadRequestException('Ya cumpliste la meta de hoy');
    }

    await this.registros.save(this.registros.create({ fecha, habito: { id } }));

    // Si con este registro se completa la meta del día por primera vez, cambia la racha
    if (vecesHoy + 1 >= habito.meta && habito.ultimaFechaCompletado !== fecha) {
      const racha = habito.ultimaFechaCompletado === this.diaAnterior(fecha) ? habito.racha + 1 : 1;
      await this.repositorio.update(id, {
        racha,
        mejorRacha: Math.max(habito.mejorRacha, racha),
        ultimaFechaCompletado: fecha,
      });
    }

    return this.aRespuesta(await this.findPropio(id, usuarioId));
  }
}