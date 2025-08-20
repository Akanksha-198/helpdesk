import { Schema, model, models, Document, Types } from "mongoose";

export interface IAudit {
  action: string;
  by: Types.ObjectId;
  at: Date;
  note?: string;
}

export interface ITicket extends Document {
  title: string;
  description: string;
  category: "billing" | "technical" | "shipping" | "other";
  status: "open" | "assigned" | "closed";
  createdBy: Types.ObjectId;
  assignedTo?: Types.ObjectId;
  auditLog: IAudit[];
}

const AuditSchema = new Schema<IAudit>({
  action: { type: String, required: true },
  by: { type: Schema.Types.ObjectId, ref: "User", required: true },
  at: { type: Date, default: Date.now },
  note: String,
});

const TicketSchema = new Schema<ITicket>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["billing", "technical", "shipping", "other"],
      default: "other",
    },
    status: {
      type: String,
      enum: ["open", "assigned", "closed"],
      default: "open",
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    auditLog: [AuditSchema],
  },
  { timestamps: true }
);

export const Ticket = models.Ticket || model<ITicket>("Ticket", TicketSchema);
