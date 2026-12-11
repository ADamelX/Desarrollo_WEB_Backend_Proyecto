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
import * as bcrypt from 'bcryptjs';
import { Usuario } from './entities/usuario.entity.js';
let UsuariosService = class UsuariosService {
    repositorio;
    constructor(repositorio) {
        this.repositorio = repositorio;
    }
    nivelContrasena(contrasena) {
        let puntos = 0;
        if (contrasena.length >= 8)
            puntos++;
        if (contrasena.length >= 12)
            puntos++;
        if (/[a-z]/.test(contrasena) && /[A-Z]/.test(contrasena))
            puntos++;
        if (/\d/.test(contrasena))
            puntos++;
        if (/[^A-Za-z0-9]/.test(contrasena))
            puntos++;
        if (puntos <= 2)
            return 'débil';
        if (puntos <= 4)
            return 'intermedio';
        return 'fuerte';
    }
    async findAll() {
        return await this.repositorio.find({ where: { activo: true } });
    }
    async findOne(id) {
        const usuario = await this.repositorio.findOne({ where: { id, activo: true } });
        if (!usuario) {
            throw new NotFoundException(`Usuario con ID ${id} no existe`);
        }
        return usuario;
    }
    async create(createUsuarioDto) {
        const nivel = this.nivelContrasena(createUsuarioDto.contrasena);
        if (nivel === 'débil') {
            throw new BadRequestException('La contraseña es débil. Usa mayúsculas, minúsculas, números y símbolos.');
        }
        const correo = createUsuarioDto.correo.trim().toLowerCase();
        const existe = await this.repositorio.findOneBy({ correo });
        if (existe) {
            throw new ConflictException('Ya existe un usuario con ese correo');
        }
        const hash = await bcrypt.hash(createUsuarioDto.contrasena, 10);
        const usuario = await this.repositorio.save(this.repositorio.create({ ...createUsuarioDto, correo, contrasena: hash }));
        return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, nivelContrasena: nivel };
    }
    async update(id, updateUsuarioDto) {
        const usuario = await this.findOne(id);
        Object.assign(usuario, updateUsuarioDto);
        return await this.repositorio.save(usuario);
    }
    async remove(id) {
        const usuario = await this.findOne(id);
        usuario.activo = false;
        await this.repositorio.save(usuario);
        return { mensaje: 'Usuario eliminado' };
    }
    findParaLogin(correo) {
        return this.repositorio.findOne({
            where: { correo: correo.trim().toLowerCase(), activo: true },
            select: {
                id: true, nombre: true, correo: true, rol: true,
                contrasena: true, intentosFallidos: true, bloqueadoHasta: true,
            },
        });
    }
    async guardarIntentos(id, intentosFallidos, bloqueadoHasta) {
        await this.repositorio.update(id, { intentosFallidos, bloqueadoHasta });
    }
    async guardarTokenRecuperacion(id, tokenHash, expira) {
        await this.repositorio.update(id, { tokenRecuperacion: tokenHash, tokenExpira: expira });
    }
    findPorToken(tokenHash) {
        return this.repositorio.findOne({
            where: { tokenRecuperacion: tokenHash, activo: true },
            select: { id: true, correo: true, tokenExpira: true },
        });
    }
    async cambiarContrasena(id, contrasena) {
        if (this.nivelContrasena(contrasena) === 'débil') {
            throw new BadRequestException('La contraseña es débil. Usa mayúsculas, minúsculas, números y símbolos.');
        }
        const hash = await bcrypt.hash(contrasena, 10);
        await this.repositorio.update(id, {
            contrasena: hash,
            intentosFallidos: 0,
            bloqueadoHasta: null,
            tokenRecuperacion: null,
            tokenExpira: null,
        });
    }
};
UsuariosService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Usuario)),
    __metadata("design:paramtypes", [Repository])
], UsuariosService);
export { UsuariosService };
//# sourceMappingURL=usuarios.service.js.map