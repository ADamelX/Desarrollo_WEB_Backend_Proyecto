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
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicamento } from './entities/medicamento.entity.js';
import { TomaMedicamento } from './entities/toma-medicamento.entity.js';
let MedicamentosService = class MedicamentosService {
    repositorio;
    tomas;
    constructor(repositorio, tomas) {
        this.repositorio = repositorio;
        this.tomas = tomas;
    }
    aRespuesta(m) {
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
    async findPropio(id, usuarioId) {
        const medicamento = await this.repositorio.findOne({
            where: { id, activo: true, usuario: { id: usuarioId } },
            relations: { tomas: true },
        });
        if (!medicamento) {
            throw new NotFoundException(`Medicamento con ID ${id} no existe`);
        }
        return medicamento;
    }
    async findAll(usuarioId) {
        const medicamentos = await this.repositorio.find({
            where: { activo: true, usuario: { id: usuarioId } },
            relations: { tomas: true },
            order: { id: 'ASC' },
        });
        return medicamentos.map((m) => this.aRespuesta(m));
    }
    async findOne(id, usuarioId) {
        return this.aRespuesta(await this.findPropio(id, usuarioId));
    }
    async create(dto, usuarioId) {
        const dosisPorDia = 24 / dto.frecuenciaHoras;
        const dias = Math.ceil(dto.pastillasTotales / dosisPorDia);
        const fin = new Date(`${dto.fechaInicio}T00:00:00Z`);
        fin.setUTCDate(fin.getUTCDate() + dias);
        const medicamento = await this.repositorio.save(this.repositorio.create({
            nombre: dto.nombre.trim(),
            marca: (dto.marca ?? '').trim(),
            frecuenciaHoras: dto.frecuenciaHoras,
            horaRecordatorio: dto.horaRecordatorio,
            pastillasTotales: dto.pastillasTotales,
            pastillasRestantes: dto.pastillasTotales,
            fechaInicio: dto.fechaInicio,
            fechaFin: fin.toISOString().slice(0, 10),
            usuario: { id: usuarioId },
        }));
        return this.aRespuesta(await this.findPropio(medicamento.id, usuarioId));
    }
    async tomar(id, usuarioId) {
        const medicamento = await this.findPropio(id, usuarioId);
        if (medicamento.pastillasRestantes <= 0) {
            throw new BadRequestException('El tratamiento ya terminó');
        }
        await this.tomas.save(this.tomas.create({ medicamento: { id } }));
        await this.repositorio.update(id, { pastillasRestantes: medicamento.pastillasRestantes - 1 });
        return this.aRespuesta(await this.findPropio(id, usuarioId));
    }
    async remove(id, usuarioId) {
        await this.findPropio(id, usuarioId);
        await this.repositorio.update(id, { activo: false });
        return { mensaje: 'Medicamento eliminado' };
    }
};
MedicamentosService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Medicamento)),
    __param(1, InjectRepository(TomaMedicamento)),
    __metadata("design:paramtypes", [Repository,
        Repository])
], MedicamentosService);
export { MedicamentosService };
//# sourceMappingURL=medicamentos.service.js.map