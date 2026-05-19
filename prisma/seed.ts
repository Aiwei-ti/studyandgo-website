import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import bcrypt from "bcryptjs";

const url = process.env.DATABASE_URL || "file:./data/db.sqlite";
console.log("Database URL:", url);
const adapter = new PrismaLibSql({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  const existingAdmin = await prisma.user.findUnique({
    where: { email: "admin@studyandgo.com" },
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("admin123", 12);
    await prisma.user.create({
      data: {
        name: "管理员",
        email: "admin@studyandgo.com",
        password: hashedPassword,
        role: "admin",
      },
    });
    console.log("✓ Admin user created (admin@studyandgo.com / admin123)");
  } else {
    console.log("✓ Admin user already exists");
  }

  const existingHome = await prisma.content.findUnique({
    where: { slug: "home" },
  });

  if (!existingHome) {
    await prisma.content.create({
      data: {
        title: "首页",
        slug: "home",
        type: "PAGE",
        content: `# 欢迎来到我的知识花园

这里是我分享学术研究、Wiki 知识、阅读笔记和个人兴趣的地方。

---

## 关于我

一名政治学学生，对国际关系、政治理论、中国政治充满好奇。

## 这个网站

基于我的 Obsidian 知识库构建，是对外展示的作品集。
`,
        summary: "个人作品集首页",
        tags: JSON.stringify(["home", "about"]),
        status: "PUBLISHED",
        order: 1,
      },
    });
    console.log("✓ Homepage content created");
  }

  const existingAbout = await prisma.content.findUnique({
    where: { slug: "about" },
  });

  if (!existingAbout) {
    await prisma.content.create({
      data: {
        title: "关于我",
        slug: "about",
        type: "PAGE",
        content: `# 关于我

## 教育背景

- 政治学专业 本科在读

## 研究兴趣

- 国际关系理论
- 政治学概念史
- 中国政治与外交

## 联系方式

- Email: your-email@example.com
`,
        summary: "个人简介与联系方式",
        tags: JSON.stringify(["about", "contact"]),
        status: "PUBLISHED",
        order: 2,
      },
    });
    console.log("✓ About page created");
  }

  // Create sample blog post
  const existingBlog = await prisma.content.findUnique({
    where: { slug: "hello-world" },
  });

  if (!existingBlog) {
    await prisma.content.create({
      data: {
        title: "Hello World",
        slug: "hello-world",
        type: "BLOG",
        content: `# Hello World

这是我的第一篇博客文章。

## 关于这个博客

这里会记录一些零散的思考、学习笔记和生活感悟。

> [!note] 说明
> 博客内容通过后台管理系统发布，支持 Markdown 格式和 Obsidian 语法。
`,
        summary: "博客开篇文章",
        tags: JSON.stringify(["hello", "test"]),
        status: "PUBLISHED",
        order: 1,
      },
    });
    console.log("✓ Sample blog post created");
  }

  // Create sample interest
  const existingInterest = await prisma.content.findUnique({
    where: { slug: "eve-online" },
  });

  if (!existingInterest) {
    await prisma.content.create({
      data: {
        title: "EVE Online",
        slug: "eve-online",
        type: "INTEREST",
        content: `EVE Online 是一个大型多人在线科幻游戏。

- 会战记录
- 新人教官教程
`,
        summary: "星海漫游",
        tags: JSON.stringify(["game", "eve"]),
        status: "PUBLISHED",
        order: 1,
      },
    });
    console.log("✓ Sample interest created");
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
