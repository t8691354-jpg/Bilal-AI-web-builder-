import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import dotenv from "dotenv";
import { OAuth2Client } from "google-auth-library";

dotenv.config();

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Mock database for demo purposes (in a real app, use a persistent DB)
  const db = {
    users: new Map(),
    projects: new Map(),
  };

  // Auth Middleware
  const authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "No token provided" });
    
    const token = authHeader.split(" ")[1];
    try {
      const ticket = await client.verifyIdToken({
        idToken: token,
        audience: GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      req.user = payload;
      next();
    } catch (error) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // API Routes
  app.post("/api/auth/google", async (req, res) => {
    const { token } = req.body;
    try {
      const ticket = await client.verifyIdToken({
        idToken: token,
        audience: GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      
      // Store or update user in mock DB
      db.users.set(payload.sub, {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
      });

      res.json({ user: payload });
    } catch (error) {
      res.status(400).json({ error: "Authentication failed" });
    }
  });

  app.get("/api/projects", authenticate, (req, res) => {
    const userProjects = Array.from(db.projects.values()).filter(
      (p) => p.userId === req.user.sub
    );
    res.json(userProjects);
  });

  app.post("/api/projects", authenticate, (req, res) => {
    const { name, data } = req.body;
    const id = Math.random().toString(36).substring(7);
    const project = {
      id,
      name,
      data,
      userId: req.user.sub,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    db.projects.set(id, project);
    res.json(project);
  });

  app.put("/api/projects/:id", authenticate, (req, res) => {
    const { id } = req.params;
    const { name, data } = req.body;
    const project = db.projects.get(id);
    
    if (!project || project.userId !== req.user.sub) {
      return res.status(404).json({ error: "Project not found" });
    }

    const updatedProject = {
      ...project,
      name: name || project.name,
      data: data || project.data,
      updatedAt: new Date(),
    };
    db.projects.set(id, updatedProject);
    res.json(updatedProject);
  });

  app.delete("/api/projects/:id", authenticate, (req, res) => {
    const { id } = req.params;
    const project = db.projects.get(id);
    
    if (!project || project.userId !== req.user.sub) {
      return res.status(404).json({ error: "Project not found" });
    }

    db.projects.delete(id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
