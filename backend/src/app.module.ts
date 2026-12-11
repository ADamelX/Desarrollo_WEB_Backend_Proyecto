// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { AuthModule } from './auth/auth.module.js';
import { LogsModule } from './logs/logs.module.js';
import { MedicamentosModule } from './medicamentos/medicamentos.module.js';
import { HabitosModule } from './habitos/habitos.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      database: 'vitahabits',
      username: 'root',
      password: '',
      autoLoadEntities: true, // lee las entidades registradas con forFeature()
      synchronize: true,      // crea las tablas solas. ¡Solo usar en desarrollo!
    }),
    UsuariosModule,
    AuthModule,
    LogsModule,
    MedicamentosModule,
    HabitosModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}