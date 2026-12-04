import fastify from "fastify";
import router from "./router.ts";

export function buildApp() {
  const app = fastify({
    logger: process.env.NODE_ENV === "test" ? false : { level: process.env.LOG_LEVEL ?? "info" },
  });

  app.register(router);

  return app;
}
