import { Router } from "express";
import { soloParticipants, teams, venueZones } from "../data/experienceData.js";

export const experienceRouter = Router();

experienceRouter.get("/venue", (_request, response) => {
  response.json(venueZones);
});

experienceRouter.get("/teams", (_request, response) => {
  response.json({ teams, soloParticipants });
});
