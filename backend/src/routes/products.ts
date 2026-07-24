import type { FastifyInstance } from "fastify";
import prisma from "@/lib/prisma.js";
import { requireAdmin } from "../middleware/auth.js";

export async function productsRoutes(app: FastifyInstance) {
  app.get("/api/products", async () => {
    return prisma.product.findMany({ orderBy: { createdAt: "desc" } });
  });

  app.post("/api/products", { preHandler: [requireAdmin] }, async (request, reply) => {
    const { name, price, category, description, imageUrl, stock } = request.body as any;
    if (!name || price == null) return reply.status(400).send({ error: "name y price requeridos" });
    return prisma.product.create({ data: { name, price, category, description, imageUrl, stock } });
  });

  app.get("/api/products/:id", async (request) => {
    const { id } = request.params as { id: string };
    return prisma.product.findUniqueOrThrow({ where: { id } });
  });

  app.put("/api/products/:id", { preHandler: [requireAdmin] }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const { name, price, description, category, imageUrl, stock, active } = request.body as any;
    if (!name && price == null && description === undefined && category === undefined && imageUrl === undefined && stock === undefined && active === undefined)
      return reply.status(400).send({ error: "Nada que actualizar" });
    return prisma.product.update({ where: { id }, data: { name, price, description, category, imageUrl, stock, active } });
  });

  app.delete("/api/products/:id", { preHandler: [requireAdmin] }, async (request) => {
    const { id } = request.params as { id: string };
    return prisma.product.update({ where: { id }, data: { active: false } });
  });
}