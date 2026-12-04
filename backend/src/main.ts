// src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,   // ignora campos que no están en el DTO
    transform: true    // convierte los tipos automáticamente
  }));
  app.enableCors({
    origin: 'http://localhost:3000',   // tu frontend React (CRA)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
    allowedHeaders: 'Content-Type, Accept, Authorization'
  });
  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();