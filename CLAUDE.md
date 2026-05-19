# Study & Go Website

个人作品集网站 + CMS 后台管理系统。基于 Obsidian 知识库内容构建。

## 技术栈

- Next.js 16 + TypeScript + Tailwind CSS v4
- Prisma 7 + SQLite（通过 @prisma/adapter-libsql）
- NextAuth v5（Credentials 邮箱密码登录，JWT 会话）
- @uiw/react-md-editor 后台 Markdown 编辑器
- Docker + docker-compose 部署

## 项目结构

```
src/
├── app/
│   ├── (public)/           # 前台页面组
│   │   ├── academic/       # 学术
│   │   ├── wiki/           # Wiki 知识库
│   │   ├── resources/      # 资源分享（书库+兴趣）
│   │   ├── blog/           # 博客
│   │   └── about/          # 关于
│   ├── admin/
│   │   ├── login/          # 登录页（无权限保护）
│   │   └── (protected)/    # 受保护的后台页面
│   │       ├── contents/   # 内容 CRUD
│   │       ├── comments/   # 留言管理
│   │       ├── media/      # 媒体库
│   │       └── settings/   # 站点设置
│   ├── api/                # REST API 路由
│   └── layout.tsx          # 全局布局
├── components/
│   ├── layout/             # 导航 + 页脚
│   ├── markdown/           # Markdown 渲染（支持 Obsidian 方言）
│   ├── admin/              # 后台组件
│   └── CommentSection.tsx  # 留言组件
└── lib/
    ├── prisma.ts           # Prisma 客户端（adapter 模式）
    ├── auth.ts             # NextAuth 配置
    └── markdown.ts         # Markdown 预处理（wikilink/callout 转换）
```

## 内容类型

| 类型 | 前台显示 | 说明 |
|------|----------|------|
| PAGE | /, /about | 单页面 |
| PROJECT | /academic | 论文/项目 |
| WIKI_ENTRY | /wiki | Wiki 条目 |
| BOOK | /resources | 书籍 |
| INTEREST | /resources | 兴趣 |
| BLOG | /blog | 博客文章 |

## 关键注意事项

- **Prisma 7 使用 adapter 架构**：SQLite 通过 @prisma/adapter-libsql 驱动，不是传统的 datasource url 模式
- **中间件不可用**：NextAuth v5 + bcryptjs 不兼容 Edge Runtime，因此 /admin/(protected) 路由组在 layout 层做认证检查
- **Markdown 预处理**：Obsidian 的 [[wikilink]] 和 > [!callout] 在 render 前通过字符串替换转为标准 markdown/html
- **数据库迁移**：Docker 启动时自动运行 prisma db push（entrypoint.sh），生产环境不需要手动迁移
- **BCRYPT 性能**：bcrypt hash 成本为 12，初次 seed 约 1-2 秒，属正常

## 本地开发

```bash
npm run dev        # http://localhost:3000
npm run build      # 生产构建
npm run db:seed    # 重新填充示例数据
npm run db:push    # 同步数据库 schema
```

## 部署

见 README.md 部署章节。
