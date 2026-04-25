import type { ParticipantStatus } from "../validation.js";

type TournamentInput = {
  teamName: string | null;
  status: ParticipantStatus;
  createdAt: string;
};

export function buildTournamentRows(participants: TournamentInput[]) {
  const grouped = new Map<string, TournamentInput[]>();

  for (const participant of participants) {
    if (!participant.teamName) continue;
    grouped.set(participant.teamName, [...(grouped.get(participant.teamName) ?? []), participant]);
  }

  return [...grouped.entries()]
    .map(([teamName, teamParticipants]) => ({
      teamName,
      participants: teamParticipants.length,
      approved: teamParticipants.filter((participant) => participant.status === "approved").length,
      firstCreatedAt: teamParticipants.map((participant) => participant.createdAt).sort()[0],
      status: teamParticipants.length >= 2 ? "ready" : "forming"
    }))
    .sort((left, right) => right.approved - left.approved || left.firstCreatedAt.localeCompare(right.firstCreatedAt))
    .map((row, index) => ({
      rank: index + 1,
      teamName: row.teamName,
      participants: row.participants,
      approved: row.approved,
      status: row.status
    }));
}
