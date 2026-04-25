import { describe, expect, it } from "vitest";
import { loginSchema, registerParticipantSchema } from "./validation.js";

describe("registerParticipantSchema", () => {
  it("accepts a valid participant creating a team", () => {
    const result = registerParticipantSchema.safeParse({
      fullName: "Alex Ivanov",
      email: "alex@example.com",
      organization: "ITMO",
      role: "Frontend",
      skills: "React, Three.js",
      teamMode: "create",
      teamName: "Signal Core"
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = registerParticipantSchema.safeParse({
      fullName: "Alex Ivanov",
      email: "bad-email",
      organization: "ITMO",
      role: "Frontend",
      skills: "React",
      teamMode: "solo"
    });

    expect(result.success).toBe(false);
  });

  it("requires team name when creating or joining a team", () => {
    const result = registerParticipantSchema.safeParse({
      fullName: "Alex Ivanov",
      email: "alex@example.com",
      organization: "ITMO",
      role: "Frontend",
      skills: "React",
      teamMode: "create"
    });

    expect(result.success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("rejects empty admin credentials", () => {
    expect(loginSchema.safeParse({ login: "", password: "" }).success).toBe(false);
  });
});
