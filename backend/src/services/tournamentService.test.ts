import { describe, expect, it } from "vitest";
import { buildTournamentRows } from "./tournamentService.js";

describe("buildTournamentRows", () => {
  it("creates team standings ordered by approved participants and registration order", () => {
    const rows = buildTournamentRows([
      { teamName: "Core", status: "approved", createdAt: "2026-04-25T08:00:00.000Z" },
      { teamName: "Core", status: "pending", createdAt: "2026-04-25T08:10:00.000Z" },
      { teamName: "Pulse", status: "approved", createdAt: "2026-04-25T07:00:00.000Z" },
      { teamName: null, status: "pending", createdAt: "2026-04-25T09:00:00.000Z" }
    ]);

    expect(rows).toEqual([
      { rank: 1, teamName: "Core", participants: 2, approved: 1, status: "ready" },
      { rank: 2, teamName: "Pulse", participants: 1, approved: 1, status: "forming" }
    ]);
  });
});
