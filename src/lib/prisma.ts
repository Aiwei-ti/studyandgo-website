// Prisma 7 改用 adapter 架构：SQLite 通过 @prisma/adapter-libsql 驱动
// 适用场景：单容器部署，无需外部数据库服务，数据通过 Docker volume 持久化

import { PrismaClient } from "@/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function makePrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL || "file:./data/db.sqlite";
  const adapter = new PrismaLibSql({ url });
  return new PrismaClient({ adapter });
}

// 开发环境复用连接，防止热重载创建多个实例
export const prisma = globalForPrisma.prisma ?? makePrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
