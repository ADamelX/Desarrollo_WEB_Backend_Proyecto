// src/logs/logs.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LogAcceso } from './entities/log-acceso.entity.js';

@Injectable()
export class LogsService {

  constructor(@InjectRepository(LogAcceso) private repositorio: Repository<LogAcceso>) {}

  // Guarda un evento en el log
  registrar(datos: {
    correo: string;
    usuarioId: number | null;
    evento: string;
    ip: string;
    navegador: string;
  }) {
    return this.repositorio.save(this.repositorio.create(datos));
  }

  // Los últimos 200 eventos, del más nuevo al más antiguo
  findAll(): Promise<LogAcceso[]> {
    return this.repositorio.find({ order: { fecha: 'DESC' }, take: 200 });
  }
}