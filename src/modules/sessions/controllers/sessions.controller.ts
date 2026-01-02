import { Controller, Post, Get, Param, Body, Query } from "@nestjs/common";
import { SessionsService } from "../services/sessions.service";
import { CreateSessionDto } from "../dto/create-session.dto";
import { AddEventDto } from "../dto/add-event.dto";
import { ApiParam, ApiQuery } from "@nestjs/swagger";

@Controller("sessions")
export class SessionsController {
  constructor(private readonly service: SessionsService) {}

  @Post()
  createSession(@Body() dto: CreateSessionDto) {
    return this.service.createOrGetSession(dto);
  }

  @Post(":sessionId/events")
  addEvent(@Param("sessionId") sessionId: string, @Body() dto: AddEventDto) {
    return this.service.addEvent(sessionId, dto);
  }

  @Get(":sessionId")
  @ApiParam({
    name: "sessionId",
    example: "session-123",
  })
  @ApiQuery({
    name: "limit",
    required: false,
    example: 20,
    description: "Number of events to return",
  })
  @ApiQuery({
    name: "offset",
    required: false,
    example: 0,
    description: "Number of events to skip",
  })
  getSession(
    @Param("sessionId") sessionId: string,
    @Query("limit") limit = 20,
    @Query("offset") offset = 0,
  ) {
    return this.service.getSession(sessionId, Number(limit), Number(offset));
  }

  @Post(":sessionId/complete")
  async complete(@Param("sessionId") sessionId: string) {
    return await this.service.completeSession(sessionId);
  }
}
