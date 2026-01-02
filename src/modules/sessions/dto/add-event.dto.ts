import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsIn, IsObject } from "class-validator";

export class AddEventDto {
  @ApiProperty({
    example: "event-001",
    description: "Unique event id per session",
  })
  @IsString()
  eventId: string;

  @ApiProperty({
    enum: ["user_speech", "bot_speech", "system"],
    example: "user_speech",
  })
  @IsIn(["user_speech", "bot_speech", "system"])
  type: "user_speech" | "bot_speech" | "system";

  @ApiProperty({
    example: { text: "Hello, how are you?" },
    description: "Event payload",
  })
  @IsObject()
  payload: Record<string, object>;
}
