import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const core = await prisma.team.upsert({
    where: { name: "Signal Core" },
    update: {},
    create: { name: "Signal Core" }
  });

  const pulse = await prisma.team.upsert({
    where: { name: "Docker Pulse" },
    update: {},
    create: { name: "Docker Pulse" }
  });

  await prisma.participant.upsert({
    where: { email: "demo@kodplus.local" },
    update: {},
    create: {
      fullName: "Demo Participant",
      email: "demo@kodplus.local",
      organization: "ITMO",
      role: "Frontend Engineer",
      skills: "React, Three.js, UI",
      status: "approved",
      teamId: core.id
    }
  });

  await prisma.participant.upsert({
    where: { email: "devops@kodplus.local" },
    update: {},
    create: {
      fullName: "DevOps Navigator",
      email: "devops@kodplus.local",
      organization: "SPbGMTU",
      role: "DevOps",
      skills: "Docker, Nginx, PostgreSQL",
      status: "pending",
      teamId: pulse.id
    }
  });
}

main().finally(async () => {
  await prisma.$disconnect();
});
