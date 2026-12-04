// src/usuarios/usuarios.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosService } from './usuarios.service.js';
import { UsuariosController } from './usuarios.controller.js';
import { Usuario } from './entities/usuario.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario])], // registra la entidad y crea su repositorio
  controllers: [UsuariosController],
  providers: [UsuariosService],
  exports: [UsuariosService], // lo usará el módulo de Auth
})
export class UsuariosModule {}