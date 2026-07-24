import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import { authRoutes } from "./routes/auth.js";
import { productsRoutes } from "./routes/products.js";
import { usersRoutes } from "./routes/users.js";

const app = Fastify({ logger: true });

await app.register(cors, { origin: ["http://localhost:5173"] });
await app.register(jwt, { secret: process.env.JWT_SECRET || "fersol-dev-secret" });

await app.register(authRoutes);
await app.register(productsRoutes);
await app.register(usersRoutes);

app.get("/api/health", async () => ({ status: "ok" }));

await app.listen({ port: 3001, host: "0.0.0.0" });