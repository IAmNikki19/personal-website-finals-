import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS so your frontend can call the API
  app.enableCors();

  // Start server on port (Vercel will override with its own handler)
  await app.listen(3000);
}
bootstrap();