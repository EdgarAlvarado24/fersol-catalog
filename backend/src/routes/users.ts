import type { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma.js";
import { requireAdmin } from "../middleware/auth.js";

export async function usersRoutes(app: FastifyInstance) {
  app.addHook("preHandler", requireAdmin);

  app.get("/api/users", async () => {
    return prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  });

  app.post("/api/users", async (request, reply) => {
    const { email, password, name, role } = request.body as any;
    if (!email || !password) return reply.status(400).send({ error: "email y password requeridos" });
    const hashed = await bcrypt.hash(password, 10);
    return prisma.user.create({ data: { email, password: hashed, name, role } });
  });

  app.get("/api/users/:id", async (request) => {
    const { id } = request.params as { id: string };
    return prisma.user.findUniqueOrThrow({ where: { id } });
  });

  app.put("/api/users/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const { email, password, name, role, active } = request.body as any;
    const data: any = {};
    if (email !== undefined) data.email = email;
    if (name !== undefined) data.name = name;
    if (role !== undefined) data.role = role;
    if (active !== undefined) data.active = active;
    if (password) data.password = await bcrypt.hash(password, 10);
    if (!Object.keys(data).length) return reply.status(400).send({ error: "Nada que actualizar" });
    return prisma.user.update({ where: { id }, data });
  });

  app.delete("/api/users/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const user = await prisma.user.findUniqueOrThrow({ where: { id } });
    if (user.id === (request.user as any)?.sub)
      return reply.status(400).send({ error: "No puedes eliminarte a ti mismo" });
    return prisma.user.update({ where: { id }, data: { active: false } });
  });
}