import { describe, expect, it } from "vitest";
import { normalizeTeamName, toLookingForTeam } from "./registrationService.js";

describe("registrationService helpers", () => {
  it("normalizes team names", () => {
    expect(normalizeTeamName("  Signal   Core  ")).toBe("Signal Core");
  });

  it("marks solo mode as looking for team", () => {
    expect(toLookingForTeam("solo")).toBe(true);
    expect(toLookingForTeam("create")).toBe(false);
    expect(toLookingForTeam("join")).toBe(false);
  });
});
