export type ParticipantStatus = "pending" | "approved" | "rejected";

export type Participant = {
  id: string;
  fullName: string;
  email: string;
  organization: string;
  role: string;
  skills: string;
  lookingForTeam: boolean;
  status: ParticipantStatus;
  createdAt: string;
  teamId: string | null;
  teamName: string | null;
};

export type RegistrationPayload = {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  skills: string;
  teamMode: "create" | "join" | "solo";
  teamName?: string;
};

export type AdminSummary = {
  metrics: {
    totalParticipants: number;
    totalTeams: number;
    lookingForTeam: number;
  };
  participants: Participant[];
  teams: Array<{
    id: string;
    name: string;
    createdAt: string;
    participants: number;
  }>;
};
