import request from "supertest";
import app from "../server.js";

test("User signup works", async () => {
  const res = await request(app).post("/api/auth/register").send({
    email: "test@example.com",
    password: "123456",
  });
  expect(res.statusCode).toBe(201);
});
