import bcrypt from "bcryptjs";
import prisma from "../src/lib/prisma.js";

const password = await bcrypt.hash("admin123", 10);

const admin = await prisma.user.upsert({
  where: { email: "admin@fersol.com" },
  update: {},
  create: {
    email: "admin@fersol.com",
    name: "Admin",
    password,
    role: "admin",
  },
});

console.log("Seeded admin user:", admin.email);
await prisma.$disconnect();