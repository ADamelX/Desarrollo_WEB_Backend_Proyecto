// src/usuarios/usuarios.controller.ts
import { Controller, Get, Post, Patch, Delete, HttpCode, HttpStatus, Param, Body, UseGuards } from '@nestjs/common';
import { UsuariosService } from './usuarios.service.js';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { Usuario } from './entities/usuario.entity.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/guards/roles.decorator.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
// ...
@ApiTags('Usuarios')   // título del grupo en Swagger
@ApiBearerAuth()   
@Controller('usuarios') // Ruta base: /usuarios
export class UsuariosController {

  constructor(private readonly usuariosService: UsuariosService) {}

  // GET /usuarios - Lee todos (solo admin)
  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  findAll(): Promise<Usuario[]> {
    return this.usuariosService.findAll();
  }

  // GET /usuarios/:id - Lee uno (solo admin)
  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  findOne(@Param('id') id: string): Promise<Usuario> {
    return this.usuariosService.findOne(+id);
  }
  @Throttle({ default: { limit: 5, ttl: 60000 } })   // máximo 5 registros por minuto desde la misma IP
  // POST /usuarios - Registra un usuario (libre)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuariosService.create(createUsuarioDto);
  }

  // PATCH /usuarios/:id - Actualiza (solo admin)
  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  update(@Param('id') id: string, @Body() updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario> {
    return this.usuariosService.update(+id, updateUsuarioDto);
  }

  // DELETE /usuarios/:id - Eliminación lógica (solo admin)
  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string): Promise<object> {
    return this.usuariosService.remove(+id);
  }
}