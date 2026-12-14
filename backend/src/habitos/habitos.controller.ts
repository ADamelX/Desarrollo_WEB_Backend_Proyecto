// src/habitos/habitos.controller.ts
import { Controller, Get, Post, Patch, Delete, HttpCode, HttpStatus, Param, Body, Req, UseGuards } from '@nestjs/common';
import { HabitosService } from './habitos.service.js';
import { CreateHabitoDto } from './dto/create-habito.dto.js';
import { UpdateHabitoDto } from './dto/update-habito.dto.js';
import { MarcarHabitoDto } from './dto/marcar-habito.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import type { PeticionAutenticada } from '../auth/tipos.js';
import { ApiTags ,ApiBearerAuth} from '@nestjs/swagger';

@ApiTags('Hábitos')
@ApiBearerAuth()
@Controller('habitos')   // Ruta base: /habitos
@UseGuards(AuthGuard)    // Todas las rutas exigen haber iniciado sesión
export class HabitosController {

  constructor(private readonly habitosService: HabitosService) {}

  // GET /habitos - Lee todos los hábitos del usuario
  @Get()
  findAll(@Req() request: PeticionAutenticada) {
    return this.habitosService.findAll(request.user.id);
  }

  // GET /habitos/:id - Lee uno
  @Get(':id')
  findOne(@Param('id') id: string, @Req() request: PeticionAutenticada) {
    return this.habitosService.findOne(+id, request.user.id);
  }

  // POST /habitos - Crea un hábito
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateHabitoDto, @Req() request: PeticionAutenticada) {
    return this.habitosService.create(dto, request.user.id);
  }

  // PATCH /habitos/:id - Actualiza nombre o meta
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateHabitoDto, @Req() request: PeticionAutenticada) {
    return this.habitosService.update(+id, dto, request.user.id);
  }

  // DELETE /habitos/:id - Eliminación lógica
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string, @Req() request: PeticionAutenticada) {
    return this.habitosService.remove(+id, request.user.id);
  }

  // POST /habitos/:id/marcar - Marca el hábito una vez
  @Post(':id/marcar')
  @HttpCode(HttpStatus.OK)
  marcar(@Param('id') id: string, @Body() dto: MarcarHabitoDto, @Req() request: PeticionAutenticada) {
    return this.habitosService.marcar(+id, dto.fecha, request.user.id);
  }
}