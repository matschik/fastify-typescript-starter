import type { FastifyInstance } from "fastify";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const indexHtmlPath = resolve(import.meta.dirname, "../../static/index.html");

export default async function indexController(app: FastifyInstance) {
  // GET /
  app.get("/", async (_request, reply) => {
    const html = await readFile(indexHtmlPath);
    return reply.type("text/html; charset=utf-8").send(html);
  });
}
