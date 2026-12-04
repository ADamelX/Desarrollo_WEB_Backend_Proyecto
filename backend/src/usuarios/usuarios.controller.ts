// src/usuarios/usuarios.controller.ts
import { Controller, Get, Post, Patch, Delete, HttpCode, HttpStatus, Param, Body } from '@nestjs/common';
import { UsuariosService } from './usuarios.service.js';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { Usuario } from './entities/usuario.entity.js';

@Controller('usuarios') // Ruta base: /usuarios
export class UsuariosController {

  constructor(private readonly usuariosService: UsuariosService) {}

  // GET /usuarios - Lee todos
  @Get()
  findAll(): Promise<Usuario[]> {
    return this.usuariosService.findAll();
  }

  // GET /usuarios/:id - Lee uno
  @Get(':id')
  findOne(@Param('id') id: string): Promise<Usuario> {
    return this.usuariosService.findOne(+id);
  }

  // POST /usuarios - Registra un usuario
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuariosService.create(createUsuarioDto);
  }

  // PATCH /usuarios/:id - Actualiza
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario> {
    return this.usuariosService.update(+id, updateUsuarioDto);
  }

  // DELETE /usuarios/:id - Eliminación lógica
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string): Promise<object> {
    return this.usuariosService.remove(+id);
  }
}