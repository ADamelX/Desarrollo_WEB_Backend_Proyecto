// src/medicamentos/medicamentos.controller.ts
import { Controller, Get, Post, Delete, HttpCode, HttpStatus, Param, Body, Req, UseGuards } from '@nestjs/common';
import { MedicamentosService } from './medicamentos.service.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import type { PeticionAutenticada } from '../auth/tipos.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
// ...
@ApiTags('Medicamentos')   // título del grupo en Swagger
@ApiBearerAuth()   
@Controller('medicamentos')   // Ruta base: /medicamentos
@UseGuards(AuthGuard)         // Todas las rutas exigen haber iniciado sesión
export class MedicamentosController {

  constructor(private readonly medicamentosService: MedicamentosService) {}

  // GET /medicamentos
  @Get()
  findAll(@Req() request: PeticionAutenticada) {
    return this.medicamentosService.findAll(request.user.id);
  }

  // GET /medicamentos/:id
  @Get(':id')
  findOne(@Param('id') id: string, @Req() request: PeticionAutenticada) {
    return this.medicamentosService.findOne(+id, request.user.id);
  }

  // POST /medicamentos
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateMedicamentoDto, @Req() request: PeticionAutenticada) {
    return this.medicamentosService.create(dto, request.user.id);
  }

  // POST /medicamentos/:id/tomar - registra una toma
  @Post(':id/tomar')
  @HttpCode(HttpStatus.OK)
  tomar(@Param('id') id: string, @Req() request: PeticionAutenticada) {
    return this.medicamentosService.tomar(+id, request.user.id);
  }

  // DELETE /medicamentos/:id - Eliminación lógica
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string, @Req() request: PeticionAutenticada) {
    return this.medicamentosService.remove(+id, request.user.id);
  }
}