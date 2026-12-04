import type { FastifyInstance } from "fastify";

export default async function healthController(app: FastifyInstance) {
  // GET /health
  app.get("/", async () => ({ status: "ok" }));
}
