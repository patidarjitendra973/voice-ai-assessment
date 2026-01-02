import { Injectable, NotFoundException } from "@nestjs/common";
import { SessionRepository } from "../repositories/session.repository";
import { EventRepository } from "../repositories/event.repository";
import { CreateSessionDto } from "../dto/create-session.dto";
import { AddEventDto } from "../dto/add-event.dto";

@Injectable()
export class SessionsService {
  constructor(
    private readonly sessionRepo: SessionRepository,
    private readonly eventRepo: EventRepository,
  ) {}

  createOrGetSession(dto: CreateSessionDto) {
    return this.sessionRepo.upsertSession({
      sessionId: dto.sessionId,
      language: dto.language,
      metadata: dto.metadata,
      status: "initiated",
    });
  }

  async addEvent(sessionId: string, dto: AddEventDto) {
    const session = await this.sessionRepo.findBySessionId(sessionId);
    if (!session) throw new NotFoundException("Session not found");

    const response = await this.eventRepo.insertEvent({
      sessionId,
      timestamp: new Date(),
      ...dto,
    });

    return response;
  }

  async getSession(sessionId: string, limit: number, offset: number) {
    const session = await this.sessionRepo.findBySessionId(sessionId);
    if (!session) throw new NotFoundException("Session not found");

    const { events, total } = await this.eventRepo.getEvents(
      sessionId,
      limit,
      offset,
    );

    return {
      session,
      events,
      pagination: {
        limit,
        offset,
        total,
        hasMore: offset + limit < total,
      },
    };
  }

  async completeSession(sessionId: string) {
    const session = await this.sessionRepo.findBySessionId(sessionId);
    if (!session) throw new NotFoundException("Session not found");

    if (session.status !== "completed") {
      return this.sessionRepo.completeSession(sessionId);
    }
    return session;
  }
}
