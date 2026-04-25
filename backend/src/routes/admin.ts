import { Router } from "express";
import { prisma } from "../db.js";
import { calculateMetrics } from "../services/adminService.js";
import { statusSchema } from "../validation.js";

export const adminRouter = Router();

adminRouter.get("/summary", async (_request, response) => {
  const participants = await prisma.participant.findMany({
    orderBy: { createdAt: "desc" },
    include: { team: true }
  });

  const teams = await prisma.team.findMany({
    orderBy: { createdAt: "desc" },
    include: { participants: true }
  });

  response.json({
    metrics: calculateMetrics(participants),
    participants: participants.map((participant) => ({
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
    })),
    teams: teams.map((team) => ({
      id: team.id,
      name: team.name,
      createdAt: team.createdAt.toISOString(),
      participants: team.participants.length
    }))
  });
});

adminRouter.patch("/participants/:id/status", async (request, response) => {
  const parsed = statusSchema.safeParse(request.body?.status);

  if (!parsed.success) {
    response.status(400).json({ message: "Invalid status" });
    return;
  }

  const participant = await prisma.participant.update({
    where: { id: request.params.id },
    data: { status: parsed.data }
  });

  response.json(participant);
});
