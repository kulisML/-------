import { Router } from "express";
import { prisma } from "../db.js";
import { registerParticipant } from "../services/registrationService.js";
import { registerParticipantSchema } from "../validation.js";

export const participantsRouter = Router();

participantsRouter.get("/", async (_request, response) => {
  const participants = await prisma.participant.findMany({
    orderBy: { createdAt: "desc" },
    include: { team: true }
  });

  response.json(
    participants.map((participant) => ({
      id: participant.id,
      fullName: participant.fullName,
      email: participant.email,
      organization: participant.organization,
      role: participant.role,
      skills: participant.skills,
      lookingForTeam: participant.lookingForTeam,
      status: participant.status,
      createdAt: participant.createdAt.toISOString(),
      teamId: participant.teamId,
      teamName: participant.team?.name ?? null
    }))
  );
});

participantsRouter.post("/", async (request, response) => {
  const parsed = registerParticipantSchema.safeParse(request.body);

  if (!parsed.success) {
    response.status(400).json({ message: "Invalid registration data", issues: parsed.error.flatten() });
    return;
  }

  try {
    const participant = await registerParticipant(prisma, parsed.data);
    response.status(201).json({
      id: participant.id,
      fullName: participant.fullName,
      email: participant.email,
      teamName: participant.team?.name ?? null,
      lookingForTeam: participant.lookingForTeam,
      status: participant.status
    });
  } catch {
    response.status(409).json({ message: "Participant with this email may already exist" });
  }
});
