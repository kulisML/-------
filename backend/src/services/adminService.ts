type ParticipantMetricInput = {
  teamId: string | null;
  lookingForTeam: boolean;
};

export function calculateMetrics(participants: ParticipantMetricInput[]) {
  const teamIds = new Set(participants.flatMap((participant) => (participant.teamId ? [participant.teamId] : [])));

  return {
    totalParticipants: participants.length,
    totalTeams: teamIds.size,
    lookingForTeam: participants.filter((participant) => participant.lookingForTeam).length
  };
}
