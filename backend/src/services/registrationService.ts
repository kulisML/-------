import type { PrismaClient } from "@prisma/client";
import type { RegisterParticipantInput } from "../validation.js";

export function normalizeTeamName(name: string): string {
  return name.trim().replace(/\s+/g, " ");
}

export function toLookingForTeam(teamMode: RegisterParticipantInput["teamMode"]): boolean {
  return teamMode === "solo";
}

export async function registerParticipant(db: PrismaClient, input: RegisterParticipantInput) {
  const teamName = input.teamName ? normalizeTeamName(input.teamName) : undefined;
  const team =
    input.teamMode === "solo"
      ? null
      : await db.team.upsert({
          where: { name: teamName },
          update: {},
          create: { name: teamName as string }
        });

  return db.participant.create({
    data: {
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      organization: input.organization.trim(),
      role: input.role.trim(),
      skills: input.skills.trim(),
      lookingForTeam: toLookingForTeam(input.teamMode),
      teamId: team?.id
    },
    include: {
      team: true
    }
  });
}
