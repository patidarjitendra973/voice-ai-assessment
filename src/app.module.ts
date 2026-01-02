import { Module } from "@nestjs/common";
import { SessionsModule } from "./modules/sessions/sessions.module";
import { MongoModule } from "./database/mongo.module";

@Module({
  imports: [MongoModule, SessionsModule],
})
export class AppModule {}
