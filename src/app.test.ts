import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { buildApp } from "./app.ts";

const app = buildApp();

beforeAll(() => app.ready());
afterAll(() => app.close());

describe("routes", () => {
  it("GET /health returns ok", async () => {
    const response = await app.inject({ method: "GET", url: "/health" });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ok" });
  });

  it("GET /api/v1/user returns the sample user", async () => {
    const response = await app.inject({ method: "GET", url: "/api/v1/user" });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({ name: "Leonor Cross" });
  });

  it("GET / serves the HTML page", async () => {
    const response = await app.inject({ method: "GET", url: "/" });
    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toContain("text/html");
  });

  it("returns 404 for an unknown route", async () => {
    const response = await app.inject({ method: "GET", url: "/nope" });
    expect(response.statusCode).toBe(404);
  });
});
