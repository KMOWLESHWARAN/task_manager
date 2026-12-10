const request = require("supertest");
const app = require("../src/app");

describe("API Health & Validation Tests", () => {
  it("GET /api/health should return 200 and status ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.service).toBe("mern-devops-backend");
  });

  it("POST /api/tasks without title should return 400", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "" });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe("Task title is required");
  });
});
