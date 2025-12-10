import Fastify from "fastify";
import cors from "@fastify/cors";
import sensible from "@fastify/sensible";
import jwt from "@fastify/jwt";

import { env } from "./config/env.js";

import { authRoutes } from "./modules/auth/auth.routes.js";
import { catalogRoutes } from "./modules/catalogs/catalog.routes.js";
import { examsRoutes } from "./modules/exams/exams.routes.js";

const app = Fastify({
  logger: true
});

await app.register(cors, {
  origin: env.CORS_ORIGIN,
  credentials: true
});

await app.register(sensible);

await app.register(jwt, {
  secret: env.JWT_SECRET
});

await app.register(authRoutes);
await app.register(catalogRoutes);
await app.register(examsRoutes);

// Healthcheck simples
app.get("/health", async () => {
  return {
    ok: true,
    name: "calculo-backend",
    env: env.NODE_ENV
  };
});

app
  .listen({ port: env.PORT, host: "0.0.0.0" })
  .then(() => app.log.info(`HTTP server running on :${env.PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
