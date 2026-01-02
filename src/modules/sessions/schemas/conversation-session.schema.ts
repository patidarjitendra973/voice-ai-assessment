import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type ConversationSessionDocument = ConversationSession & Document;

@Schema({ timestamps: true })
export class ConversationSession {
  @Prop({ required: true, unique: true, index: true })
  sessionId: string;

  @Prop({
    enum: ["initiated", "active", "completed", "failed"],
    default: "initiated",
  })
  status: string;

  @Prop({ required: true })
  language: string;

  @Prop({ required: true })
  startedAt: Date;

  @Prop({ default: null })
  endedAt: Date | null;

  @Prop({ type: Object })
  metadata?: Record<string, object>;
}

export const ConversationSessionSchema =
  SchemaFactory.createForClass(ConversationSession);

ConversationSessionSchema.set("toJSON", {
  versionKey: false,
  transform: (_, ret) => {
    delete ret._id;
    return ret;
  },
});

ConversationSessionSchema.set("toObject", {
  versionKey: false,
  transform: (_, ret) => {
    delete ret._id;
    return ret;
  },
});
