import type { FastifyRequest, FastifyReply } from "fastify";

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
  try {
    await request.jwtVerify();
  } catch {
    reply.status(401).send({ error: "Token inválido o expirado" });
  }
}

export async function requireAdmin(request: FastifyRequest, reply: FastifyReply) {
  try {
    await request.jwtVerify();
    if ((request.user as any)?.role !== "admin") {
      reply.status(403).send({ error: "Acceso denegado — se requiere rol admin" });
    }
  } catch {
    reply.status(401).send({ error: "Token inválido o expirado" });
  }
}