import { Ticket } from "@/lib/models/Ticket";
import { Types } from "mongoose";

// Mock AI classification + reply draft
async function classifyCategory(description: string): Promise<"billing" | "technical" | "shipping" | "other"> {
  if (description.toLowerCase().includes("payment")) return "billing";
  if (description.toLowerCase().includes("error")) return "technical";
  if (description.toLowerCase().includes("delivery")) return "shipping";
  return "other";
}

async function draftReply(category: string, description: string): Promise<string> {
  // Later → integrate with OpenAI or RAG over KB
  return `Dear user, we received your ticket about ${category}. Our team is reviewing it.`;
}

export async function createTicket(data: {
  title: string;
  description: string;
  createdBy: Types.ObjectId;
}) {
  // 1. Classify category
  const category = await classifyCategory(data.description);

  // 2. Draft AI reply
  const aiDraft = await draftReply(category, data.description);

  // 3. Create ticket
  const ticket = await Ticket.create({
    ...data,
    category,
    status: "open",
    auditLog: [
      {
        action: "ticket_created",
        by: data.createdBy,
        at: new Date(),
        note: "Ticket submitted by user",
      },
      {
        action: "ai_draft_generated",
        by: data.createdBy, // system placeholder, later use "System"
        at: new Date(),
        note: aiDraft,
      },
    ],
  });

  return ticket;
}

export async function assignTicket(ticketId: string, agentId: Types.ObjectId) {
  const ticket = await Ticket.findByIdAndUpdate(
    ticketId,
    {
      status: "assigned",
      assignedTo: agentId,
      $push: {
        auditLog: {
          action: "ticket_assigned",
          by: agentId,
          at: new Date(),
          note: "Ticket assigned to agent",
        },
      },
    },
    { new: true }
  );
  return ticket;
}

export async function closeTicket(ticketId: string, agentId: Types.ObjectId, resolution: string) {
  const ticket = await Ticket.findByIdAndUpdate(
    ticketId,
    {
      status: "closed",
      $push: {
        auditLog: {
          action: "ticket_closed",
          by: agentId,
          at: new Date(),
          note: resolution,
        },
      },
    },
    { new: true }
  );
  return ticket;
}
