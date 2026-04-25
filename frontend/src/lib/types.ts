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

export type VenueZone = {
  id: string;
  name: string;
  category: "service" | "work" | "stage" | "food" | "rest";
  color: string;
  position: [number, number, number];
  size: [number, number, number];
  description: string;
  capacity: string;
  hours: string;
};

export type TeamNode = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  needed: string[];
  members: Array<{ name: string; role: string; university: string; skills: string[] }>;
  capacity: number;
  inviteCode: string;
};

export type SoloParticipant = {
  name: string;
  university: string;
  role: string;
  skills: string[];
  level: string;
  bio: string;
};
