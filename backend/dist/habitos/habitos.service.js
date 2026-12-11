var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Habito } from './entities/habito.entity.js';
import { RegistroHabito } from './entities/registro-habito.entity.js';
let HabitosService = class HabitosService {
    repositorio;
    registros;
    constructor(repositorio, registros) {
        this.repositorio = repositorio;
        this.registros = registros;
    }
    aRespuesta(h) {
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
    async findPropio(id, usuarioId) {
        const habito = await this.repositorio.findOne({
            where: { id, activo: true, usuario: { id: usuarioId } },
            relations: { registros: true },
        });
        if (!habito) {
            throw new NotFoundException(`Hábito con ID ${id} no existe`);
        }
        return habito;
    }
    diaAnterior(fecha) {
        const dia = new Date(`${fecha}T00:00:00Z`);
        dia.setUTCDate(dia.getUTCDate() - 1);
        return dia.toISOString().slice(0, 10);
    }
    async findAll(usuarioId) {
        const habitos = await this.repositorio.find({
            where: { activo: true, usuario: { id: usuarioId } },
            relations: { registros: true },
            order: { id: 'ASC' },
        });
        return habitos.map((h) => this.aRespuesta(h));
    }
    async findOne(id, usuarioId) {
        return this.aRespuesta(await this.findPropio(id, usuarioId));
    }
    async create(dto, usuarioId) {
        if (dto.clave) {
            const existe = await this.repositorio.findOne({
                where: { clave: dto.clave, activo: true, usuario: { id: usuarioId } },
            });
            if (existe) {
                throw new ConflictException('Ese hábito ya está activo');
            }
        }
        const habito = await this.repositorio.save(this.repositorio.create({
            nombre: dto.nombre.trim(),
            clave: dto.clave ?? null,
            esPersonalizado: !dto.clave,
            meta: dto.meta,
            usuario: { id: usuarioId },
        }));
        return this.aRespuesta(await this.findPropio(habito.id, usuarioId));
    }
    async update(id, dto, usuarioId) {
        await this.findPropio(id, usuarioId);
        if (Object.keys(dto).length === 0) {
            throw new BadRequestException('No enviaste nada para actualizar');
        }
        await this.repositorio.update(id, dto);
        return this.aRespuesta(await this.findPropio(id, usuarioId));
    }
    async remove(id, usuarioId) {
        await this.findPropio(id, usuarioId);
        await this.repositorio.update(id, { activo: false });
        return { mensaje: 'Hábito eliminado' };
    }
    async marcar(id, fecha, usuarioId) {
        const habito = await this.findPropio(id, usuarioId);
        const vecesHoy = habito.registros.filter((r) => r.fecha === fecha).length;
        if (vecesHoy >= habito.meta) {
            throw new BadRequestException('Ya cumpliste la meta de hoy');
        }
        await this.registros.save(this.registros.create({ fecha, habito: { id } }));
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
};
HabitosService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Habito)),
    __param(1, InjectRepository(RegistroHabito)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], HabitosService);
export { HabitosService };
//# sourceMappingURL=habitos.service.js.map