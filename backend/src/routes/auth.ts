import { Router } from "express";
import { loginSchema } from "../validation.js";

export const authRouter = Router();

authRouter.post("/admin/login", (request, response) => {
  const parsed = loginSchema.safeParse(request.body);

  if (!parsed.success) {
    response.status(400).json({ message: "Invalid credentials payload" });
    return;
  }

  const login = process.env.ADMIN_LOGIN ?? "admin";
  const password = process.env.ADMIN_PASSWORD ?? "kodplus2027";

  if (parsed.data.login === login && parsed.data.password === password) {
    response.json({ token: "local-admin" });
    return;
  }

  response.status(401).json({ message: "Invalid admin credentials" });
});
