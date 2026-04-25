import { z } from "zod";

export const teamModeSchema = z.enum(["create", "join", "solo"]);

export const registerParticipantSchema = z
  .object({
    fullName: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(160),
    organization: z.string().trim().min(2).max(160),
    role: z.string().trim().min(2).max(80),
    skills: z.string().trim().min(2).max(400),
    teamMode: teamModeSchema,
    teamName: z.string().trim().min(2).max(80).optional()
  })
  .superRefine((value, context) => {
    if ((value.teamMode === "create" || value.teamMode === "join") && !value.teamName) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["teamName"],
        message: "Team name is required for this team mode"
      });
    }
  });

export const statusSchema = z.enum(["pending", "approved", "rejected"]);

export const loginSchema = z.object({
  login: z.string().trim().min(1).max(80),
  password: z.string().min(1).max(160)
});

export type RegisterParticipantInput = z.infer<typeof registerParticipantSchema>;
export type ParticipantStatus = z.infer<typeof statusSchema>;
