import type { AdminSummary, Participant, ParticipantStatus, RegistrationPayload, SoloParticipant, TeamNode, VenueZone } from "./types";

export async function registerParticipant(payload: RegistrationPayload) {
  const response = await fetch("/api/participants", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Registration failed" }));
    throw new Error(error.message ?? "Registration failed");
  }

  return response.json();
}

export async function getParticipants(): Promise<Participant[]> {
  const response = await fetch("/api/participants");
  if (!response.ok) throw new Error("Could not load participants");
  return response.json();
}

export async function adminLogin(login: string, password: string): Promise<string> {
  const response = await fetch("/api/auth/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ login, password })
  });

  if (!response.ok) throw new Error("Invalid admin credentials");
  const data = await response.json();
  return data.token;
}

export async function getAdminSummary(): Promise<AdminSummary> {
  const response = await fetch("/api/admin/summary");
  if (!response.ok) throw new Error("Could not load admin summary");
  return response.json();
}

export async function updateParticipantStatus(id: string, status: ParticipantStatus) {
  const response = await fetch(`/api/admin/participants/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });

  if (!response.ok) throw new Error("Could not update status");
  return response.json();
}

export async function getVenueZones(): Promise<VenueZone[]> {
  const response = await fetch("/api/venue");
  if (!response.ok) throw new Error("Could not load venue zones");
  return response.json();
}

export async function getTeamNetwork(): Promise<{ teams: TeamNode[]; soloParticipants: SoloParticipant[] }> {
  const response = await fetch("/api/teams");
  if (!response.ok) throw new Error("Could not load teams");
  return response.json();
}

export async function getProfileParticipant(): Promise<Participant | null> {
  const response = await fetch("/api/participants");
  if (!response.ok) throw new Error("Could not load profile data");
  const participants = await response.json();
  return participants[0] ?? null;
}
