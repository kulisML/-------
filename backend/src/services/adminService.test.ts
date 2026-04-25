import { describe, expect, it } from "vitest";
import { calculateMetrics } from "./adminService.js";

describe("calculateMetrics", () => {
  it("calculates participant, team, and solo counts", () => {
    const metrics = calculateMetrics([
      { teamId: "team-1", lookingForTeam: false },
      { teamId: "team-1", lookingForTeam: false },
      { teamId: "team-2", lookingForTeam: false },
      { teamId: null, lookingForTeam: true }
    ]);

    expect(metrics).toEqual({
      totalParticipants: 4,
      totalTeams: 2,
      lookingForTeam: 1
    });
  });
});
