// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { AuthModule } from './auth/auth.module.js';
import { LogsModule } from './logs/logs.module.js';
import { MedicamentosModule } from './medicamentos/medicamentos.module.js';
import { HabitosModule } from './habitos/habitos.module.js';
import { ReportesModule } from './reportes/reportes.module.js';

@Module({
  imports: [
        TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 3306),
      database: process.env.DB_NAME ?? 'vitahabits',
      username: process.env.DB_USER ?? 'root',
      password: process.env.DB_PASSWORD ?? '',
      ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined, // la base en la nube exige conexión segura
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsuariosModule,
    AuthModule,
    LogsModule,
    MedicamentosModule,
    HabitosModule,
    ReportesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}