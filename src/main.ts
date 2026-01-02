import "dotenv/config";
import "tsconfig-paths/register";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { NestExpressApplication } from "@nestjs/platform-express";
import { ValidationPipe } from "@nestjs/common";

(async () => {

  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ["log", "error", "warn", "debug", "verbose"],
    abortOnError: true,
  });

  app.setGlobalPrefix("/api/voice-ai/v1");

  /**
   * Configures the Swagger API documentation for CRUD Operations.
   * @class
   */
  const config = new DocumentBuilder()
    .setTitle("Voice AI")
    .setDescription("The Voice AI Service")
    .setVersion("1.0")
    .addTag("APIs list")
    .build();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("/api/voice-ai-service", app, document);

  const PORT = Number.parseInt(process.env.PORT, 10);
  await app.listen(PORT);

  // Console log important URLs for easy access
  const baseUrl = `http://localhost:${PORT}`;
  console.log("\n" + "=".repeat(60));
  console.log("🚀 Voice AI API Server Started Successfully!");
  console.log("=".repeat(60));
  console.log(`📚 Swagger Docs:         ${baseUrl}/api/voice-ai-service`);
  console.log("=".repeat(60) + "\n");
})();
