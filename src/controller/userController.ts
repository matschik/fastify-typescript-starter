import type { FastifyInstance } from "fastify";

export default async function userController(app: FastifyInstance) {
  // GET /api/v1/user
  app.get("/", async () => ({
    balance: "$3,277.32",
    picture: "http://placehold.it/32x32",
    age: 30,
    name: "Leonor Cross",
    gender: "female",
    company: "GRONK",
    email: "leonorcross@gronk.com",
  }));
}
