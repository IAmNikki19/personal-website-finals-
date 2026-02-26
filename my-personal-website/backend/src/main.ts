import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS so your Vue.js frontend can talk to this backend
  app.enableCors();

  // Set a global prefix if you want (optional, e.g., your-url.com/api/comments)
  // app.setGlobalPrefix('api');

  await app.listen(3000);
}
bootstrap();