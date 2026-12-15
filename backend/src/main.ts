// src/main.ts
import 'dotenv/config'; // carga backend/.env (solo existe en tu PC; no se sube a GitHub)
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { validarEntorno } from './entorno.js';

async function bootstrap() {
  validarEntorno(); // si falta una variable obligatoria, la aplicación no arranca

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.set('trust proxy', 1); // detrás de Render o nginx: toma la IP real del cliente
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,   // ignora campos que no están en el DTO
    transform: true    // convierte los tipos automáticamente
  }));
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
    allowedHeaders: 'Content-Type, Accept, Authorization'
  });

  // Documentación de la API con Swagger: /docs
  const config = new DocumentBuilder()
    .setTitle('API de VitaHabits')
    .setDescription('Control de hábitos saludables y medicación')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const documento = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documento);

  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();