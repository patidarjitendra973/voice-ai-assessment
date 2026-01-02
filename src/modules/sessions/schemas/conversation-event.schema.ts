import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ConversationEventDocument = ConversationEvent & Document;

@Schema({ timestamps: false })
export class ConversationEvent {
  @Prop({ required: true })
  sessionId: string;

  @Prop({ required: true })
  eventId: string;

  @Prop({ enum: ["user_speech", "bot_speech", "system"], required: true })
  type: string;

  @Prop({ type: Object, required: true })
  payload: Record<string, object>;

  @Prop({ required: true })
  timestamp: Date;
}

export const ConversationEventSchema =
  SchemaFactory.createForClass(ConversationEvent);

/**
 * Prevent duplicate events per session
 */
ConversationEventSchema.index({ sessionId: 1, eventId: 1 }, { unique: true });

ConversationEventSchema.index({ sessionId: 1, timestamp: 1 });

ConversationEventSchema.set("toJSON", {
  versionKey: false,
  transform: (_, ret) => {
    delete ret._id;
    return ret;
  },
});

ConversationEventSchema.set("toObject", {
  versionKey: false,
  transform: (_, ret) => {
    delete ret._id;
    return ret;
  },
});
