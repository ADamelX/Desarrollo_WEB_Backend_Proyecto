// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module.js';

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
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}