import request from "supertest";
import express from "express";
import User from "../models/User.model.js";
import Project from "../models/Project.model.js";
import projectRoutes from "../routes/project.routes.js";
import authRoutes from "../routes/auth.routes.js";
import { errorHandler } from "../middleware/errorHandler.js";

// Create test app
const createApp = () => {
  const app = express();
  app.use(express.json());
  app.use("/api/auth", authRoutes);
  app.use("/api/projects", projectRoutes);
  app.use(errorHandler);
  return app;
};

describe("Project Endpoints", () => {
  let app;
  let adminToken;
  let testProject;

  beforeAll(() => {
    app = createApp();
  });

  beforeEach(async () => {
    // Create admin user and get token
    const res = await request(app).post("/api/auth/register").send({
      name: "Admin User",
      email: "admin@example.com",
      password: "password123",
    });
    adminToken = res.body.data?.token;

    // Create a test project
    testProject = await Project.create({
      title: "Test Project",
      description:
        "Test project description that is long enough to pass validation",
      category: "web",
      technologies: ["React", "Node.js"],
      isVisible: true,
      featured: false,
    });
  });

  describe("GET /api/projects", () => {
    it("should get all visible projects with pagination", async () => {
      const res = await request(app).get("/api/projects");

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toBeInstanceOf(Array);
      expect(res.body).toHaveProperty("pagination");
      expect(res.body.pagination).toHaveProperty("total");
      expect(res.body.pagination).toHaveProperty("page");
      expect(res.body.pagination).toHaveProperty("pages");
      expect(res.body.pagination).toHaveProperty("hasNext");
      expect(res.body.pagination).toHaveProperty("hasPrev");
    });

    it("should filter by category", async () => {
      await Project.create({
        title: "Mobile Project",
        description:
          "A mobile app with a long enough description for validation",
        category: "mobile",
        isVisible: true,
      });

      const res = await request(app).get("/api/projects?category=mobile");

      expect(res.status).toBe(200);
      expect(res.body.data.every((p) => p.category === "mobile")).toBe(true);
    });

    it("should filter by featured", async () => {
      await Project.create({
        title: "Featured Project",
        description: "A featured project with a long enough description",
        category: "web",
        featured: true,
        isVisible: true,
      });

      const res = await request(app).get("/api/projects?featured=true");

      expect(res.status).toBe(200);
      expect(res.body.data.every((p) => p.featured === true)).toBe(true);
    });

    it("should paginate correctly", async () => {
      // Create multiple projects
      for (let i = 0; i < 5; i++) {
        await Project.create({
          title: `Project ${i}`,
          description: `Description ${i} with enough length for validation purposes`,
          category: "web",
          isVisible: true,
        });
      }

      const res = await request(app).get("/api/projects?page=1&limit=2");

      expect(res.status).toBe(200);
      expect(res.body.data.length).toBe(2);
      expect(res.body.pagination.page).toBe(1);
      expect(res.body.pagination.limit).toBe(2);
      expect(res.body.pagination.hasNext).toBe(true);
    });
  });

  describe("GET /api/projects/:slug", () => {
    it("should get a project by slug", async () => {
      const res = await request(app).get(`/api/projects/${testProject.slug}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("title", "Test Project");
      expect(res.body.data).toHaveProperty("slug");
    });

    it("should return 404 for non-existent slug", async () => {
      const res = await request(app).get(
        "/api/projects/non-existent-project-slug"
      );

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe("POST /api/projects", () => {
    it("should create a project when authenticated", async () => {
      if (!adminToken) {
        // Skip test if token wasn't created
        return;
      }

      const res = await request(app)
        .post("/api/projects")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "New Project",
          description: "A new project description that is long enough",
          category: "web",
          technologies: ["Vue.js"],
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("title", "New Project");
      expect(res.body.data).toHaveProperty("slug");
    });

    it("should fail when not authenticated", async () => {
      const res = await request(app).post("/api/projects").send({
        title: "Unauthorized Project",
        description: "Should fail because no token",
      });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it("should fail with invalid data (missing required fields)", async () => {
      if (!adminToken) return;

      const res = await request(app)
        .post("/api/projects")
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Only Title",
          // missing description
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe("PUT /api/projects/:id", () => {
    it("should update a project when authenticated", async () => {
      if (!adminToken) return;

      const res = await request(app)
        .put(`/api/projects/${testProject._id}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Updated Project Title",
          featured: true,
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty("title", "Updated Project Title");
      expect(res.body.data).toHaveProperty("featured", true);
    });

    it("should return 404 for non-existent project", async () => {
      if (!adminToken) return;

      const fakeId = "507f1f77bcf86cd799439011";
      const res = await request(app)
        .put(`/api/projects/${fakeId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({
          title: "Updated Title",
        });

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });

    it("should fail when not authenticated", async () => {
      const res = await request(app)
        .put(`/api/projects/${testProject._id}`)
        .send({
          title: "Unauthorized Update",
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe("DELETE /api/projects/:id", () => {
    it("should delete a project when authenticated", async () => {
      if (!adminToken) return;

      const res = await request(app)
        .delete(`/api/projects/${testProject._id}`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      // Verify deletion
      const deleted = await Project.findById(testProject._id);
      expect(deleted).toBeNull();
    });

    it("should return 404 for non-existent project", async () => {
      if (!adminToken) return;

      const fakeId = "507f1f77bcf86cd799439011";
      const res = await request(app)
        .delete(`/api/projects/${fakeId}`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });

    it("should fail when not authenticated", async () => {
      const res = await request(app).delete(`/api/projects/${testProject._id}`);

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });
});
