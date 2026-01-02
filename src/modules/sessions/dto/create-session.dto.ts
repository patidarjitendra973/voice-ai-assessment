import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsString, IsOptional } from "class-validator";

export class CreateSessionDto {
  @ApiProperty({ example: "session-123" })
  @IsString()
  sessionId: string;

  @ApiProperty({ example: "en" })
  @IsString()
  language: string;

  @ApiPropertyOptional({
    example: { caller: "user-42", platform: "web" },
  })
  @IsOptional()
  metadata?: Record<string, object>;
}
