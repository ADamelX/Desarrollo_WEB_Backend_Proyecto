import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        transform: true
    }));
    app.enableCors({
        origin: 'http://localhost:3000',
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