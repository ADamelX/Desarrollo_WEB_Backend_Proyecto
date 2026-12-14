// src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,   // ignora campos que no están en el DTO
    transform: true    // convierte los tipos automáticamente
  }));
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',   //frontend React
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
    allowedHeaders: 'Content-Type, Accept, Authorization'
  });

  // Documentación de la API con Swagger: http://localhost:3001/docs
  const config = new DocumentBuilder()
    .setTitle('API de VitaHabits')
    .setDescription('Control de hábitos saludables y medicación')
    .setVersion('1.0')
    .addBearerAuth()   // agrega el botón "Authorize" para pegar el token
    .build();
  const documento = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documento);

  await app.listen(process.env.PORT ?? 3001);
}
await bootstrap();