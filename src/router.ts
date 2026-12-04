import type { FastifyInstance } from "fastify";
import healthController from "./controller/healthController.ts";
import indexController from "./controller/indexController.ts";
import userController from "./controller/userController.ts";

export default async function router(app: FastifyInstance) {
  app.register(healthController, { prefix: "/health" });
  app.register(userController, { prefix: "/api/v1/user" });
  app.register(indexController);
}
