// src/logs/logs.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { LogsService } from './logs.service.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/guards/roles.decorator.js';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
// ...
@ApiTags('Logs')
@ApiBearerAuth()   
@Controller('logs')
export class LogsController {

  constructor(private readonly logsService: LogsService) {}

  // GET /logs - solo el administrador puede ver el log
  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  findAll() {
    return this.logsService.findAll();
  }
}