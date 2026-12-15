import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { validarEntorno } from './entorno.js';
async function bootstrap() {
    validarEntorno();
    const app = await NestFactory.create(AppModule);
    app.set('trust proxy', 1);
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        transform: true
    }));
    app.enableCors({
        origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
        allowedHeaders: 'Content-Type, Accept, Authorization'
    });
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
//# sourceMappingURL=main.js.map