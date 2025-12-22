import request from "supertest";
import express from "express";
import mongoose from "mongoose";
import User from "../models/User.model.js";
import authRoutes from "../routes/auth.routes.js";
import { errorHandler } from "../middleware/errorHandler.js";

// Create test app
const createApp = () => {
  const app = express();
  app.use(express.json());
  app.use("/api/auth", authRoutes);
  app.use(errorHandler);
  return app;
};

describe("Auth Endpoints", () => {
  let app;

  beforeAll(() => {
    app = createApp();
  });

  describe("POST /api/auth/register", () => {
    it("should register a new user successfully", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("token");
      expect(res.body.data.user).toHaveProperty("email", "test@example.com");
      expect(res.body.data.user).not.toHaveProperty("password");
    });

    it("should fail with duplicate email", async () => {
      // Create first user
      await User.create({
        name: "First User",
        email: "duplicate@example.com",
        password: "password123",
      });

      // Try to create second user with same email
      const res = await request(app).post("/api/auth/register").send({
        name: "Second User",
        email: "duplicate@example.com",
        password: "password123",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("should fail with validation errors (missing fields)", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Test User",
        // missing email and password
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("should fail with invalid email format", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "invalid-email",
        password: "password123",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("should fail with short password", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "short@example.com",
        password: "123", // less than 6 characters
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe("POST /api/auth/login", () => {
    beforeEach(async () => {
      // Create a test user for login tests
      const user = new User({
        name: "Login Test User",
        email: "login@example.com",
        password: "password123",
      });
      await user.save();
    });

    it("should login successfully with correct credentials", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "login@example.com",
        password: "password123",
      });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("token");
      expect(res.body.data.user).toHaveProperty("email", "login@example.com");
    });

    it("should fail with wrong password", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "login@example.com",
        password: "wrongpassword",
      });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it("should fail with non-existent email", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "nonexistent@example.com",
        password: "password123",
      });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it("should fail with missing fields", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "login@example.com",
        // missing password
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe("GET /api/auth/me", () => {
    let token;

    beforeEach(async () => {
      // Register and get token
      const res = await request(app).post("/api/auth/register").send({
        name: "Me Test User",
        email: "me@example.com",
        password: "password123",
      });
      token = res.body.data.token;
    });

    it("should get current user with valid token", async () => {
      const res = await request(app)
        .get("/api/auth/me")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("email", "me@example.com");
    });

    it("should fail with no token", async () => {
      const res = await request(app).get("/api/auth/me");

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it("should fail with invalid token", async () => {
      const res = await request(app)
        .get("/api/auth/me")
        .set("Authorization", "Bearer invalid-token-here");

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it("should fail with expired/malformed token", async () => {
      const res = await request(app)
        .get("/api/auth/me")
        .set(
          "Authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMzQ1Njc4OTAiLCJpYXQiOjE1MTYyMzkwMjJ9.invalid"
        );

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe("PUT /api/auth/password", () => {
    let token;

    beforeEach(async () => {
      // Register and get token
      const res = await request(app).post("/api/auth/register").send({
        name: "Password Test User",
        email: "password@example.com",
        password: "oldpassword123",
      });
      token = res.body.data.token;
    });

    it("should change password successfully", async () => {
      const res = await request(app)
        .put("/api/auth/password")
        .set("Authorization", `Bearer ${token}`)
        .send({
          currentPassword: "oldpassword123",
          newPassword: "newpassword123",
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      // Verify new password works
      const loginRes = await request(app).post("/api/auth/login").send({
        email: "password@example.com",
        password: "newpassword123",
      });

      expect(loginRes.status).toBe(200);
    });

    it("should fail with wrong current password", async () => {
      const res = await request(app)
        .put("/api/auth/password")
        .set("Authorization", `Bearer ${token}`)
        .send({
          currentPassword: "wrongpassword",
          newPassword: "newpassword123",
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it("should fail without authentication", async () => {
      const res = await request(app).put("/api/auth/password").send({
        currentPassword: "oldpassword123",
        newPassword: "newpassword123",
      });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });
});
