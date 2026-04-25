import cors from "cors";
import express from "express";
import helmet from "helmet";
import { adminRouter } from "./routes/admin.js";
import { authRouter } from "./routes/auth.js";
import { experienceRouter } from "./routes/experience.js";
import { participantsRouter } from "./routes/participants.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);
app.use(cors());
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, service: "kod-plus-api" });
});

app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);
app.use("/api", experienceRouter);
app.use("/api/participants", participantsRouter);

app.listen(port, () => {
  console.log(`KOD+ API listening on ${port}`);
});
