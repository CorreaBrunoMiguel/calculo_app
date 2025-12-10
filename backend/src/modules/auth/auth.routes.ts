import type { FastifyInstance } from "fastify";
import { registerSchema, loginSchema } from "./auth.schemas.js";
import { registerUser, validateUser } from "./auth.service.js";

export async function authRoutes(app: FastifyInstance) {
  app.post("/auth/register", async (req, reply) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return reply.badRequest("INVALID_BODY");

    const { email, password } = parsed.data;
    const user = await registerUser(email, password);

    const token = app.jwt.sign({ sub: user.id, email: user.email });
    return reply.send({ user, token });
  });

  app.post("/auth/login", async (req, reply) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return reply.badRequest("INVALID_BODY");

    const { email, password } = parsed.data;
    const user = await validateUser(email, password);
    if (!user) return reply.unauthorized("INVALID_CREDENTIALS");

    const token = app.jwt.sign({ sub: user.id, email: user.email });
    return reply.send({ user, token });
  });

  app.get("/auth/me", async (req, reply) => {
    try {
      await req.jwtVerify();
      return reply.send({ user: req.user });
    } catch {
      return reply.unauthorized();
    }
  });
}
