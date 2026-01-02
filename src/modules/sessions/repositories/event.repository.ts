import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  ConversationEvent,
  ConversationEventDocument,
} from "../schemas/conversation-event.schema";

@Injectable()
export class EventRepository {
  constructor(
    @InjectModel(ConversationEvent.name)
    private readonly model: Model<ConversationEventDocument>,
  ) {}

  async insertEvent(event: ConversationEvent) {
    try {
      await this.model.create(event);
      return "CREATED";
    } catch (err) {
      if (err && err.code === 11000) {
        // Duplicate event → idempotent behavior
        return "DUPLICATE";
      }
      throw err;
    }
  }

  async getEvents(sessionId: string, limit: number, offset: number) {
    const [events, total] = await Promise.all([
      this.model
        .find({ sessionId })
        .sort({ timestamp: 1 })
        .skip(offset)
        .limit(limit),
      this.model.countDocuments({ sessionId }),
    ]);

    return { events, total };
  }
}
