# Study & Go — 个人作品集网站

基于 Obsidian 知识库构建的个人作品集网站，自带 CMS 后台管理系统。

## 项目特色

### 1. Obsidian 原生兼容
前台页面支持 Obsidian 方言语法：`[[wikilink]]` 自动转为内部链接，`> [!note]` 渲染为带颜色的卡片区块。在 Obsidian 中写的笔记，稍作处理即可发布到网站上。

### 2. 零运维数据库
采用 SQLite + Docker volume 持久化，不需要安装 PostgreSQL/MySQL 等外部数据库服务。备份只需拷贝一个 `.sqlite` 文件，迁移只需挂载 volume。

### 3. 全栈自包含
Next.js 全栈架构，前后端一体。认证（JWT）、内容管理（Markdown 编辑器）、文件上传、留言系统全部内建，不依赖任何第三方 SaaS 服务。

### 4. 内容与代码分离
内容存储在数据库中通过后台管理，代码托管在 GitHub。更新内容不需要重新构建部署，保存即生效。同时支持从 Obsidian vault 批量导入（脚本预留）。

### 5. 单容器部署
Docker 多阶段构建，生产镜像仅 150MB+，一个容器跑全家桶。适合低配云服务器（1C2G 即可流畅运行）。

### 6. 访客互动
每篇文章底部自带留言系统，访客可选择匿名或署名。管理员可在后台回复、置顶、删除，形成完整的互动闭环。

## 功能

- **前台展示**：学术论文、Wiki 知识库、资源分享（书库+兴趣）、博客、关于
- **后台管理**：内容 CRUD（Markdown 编辑器）、留言管理（回复/置顶/删除）、媒体库
- **Obsidian 兼容**：前台渲染支持 `[[wikilink]]`、`> [!callout]` 等 Obsidian 方言
- **访客留言**：每篇文章底部留言区，支持匿名/署名
- **响应式设计**：适配桌面和移动端

## 技术栈

| 层 | 技术 |
|---|------|
| 框架 | Next.js 16 (App Router) |
| 语言 | TypeScript |
| 样式 | Tailwind CSS v4 |
| 数据库 | SQLite (via Prisma 7 + @prisma/adapter-libsql) |
| 认证 | NextAuth v5 (Credentials + JWT) |
| 编辑器 | @uiw/react-md-editor |
| 部署 | Docker + docker-compose |

## 快速开始

```bash
# 安装依赖
npm install

# 初始化数据库
npx prisma generate
npx prisma db push

# 填充示例数据
npm run db:seed

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000

### 默认管理员账号
- 邮箱：`admin@studyandgo.com`
- 密码：`admin123`

## 在线地址

网站已部署到腾讯云：**http://124.222.204.74:3000**

| 入口 | 地址 |
|------|------|
| 前台首页 | http://124.222.204.74:3000 |
| 后台管理 | http://124.222.204.74:3000/admin |
| GitHub 仓库 | https://github.com/Aiwei-ti/studyandgo-website |

## 部署

### 前置要求

- 腾讯云 CentOS 7.6+ 服务器
- Docker 和 docker-compose
- GitHub 仓库（用于 CI/CD）

### 手动部署

```bash
# 1. 构建
npm run build
docker build -t studyandgo-web .

# 2. 保存并上传
docker save studyandgo-web:latest | gzip > web.tar.gz
scp web.tar.gz root@<服务器IP>:~/

# 3. 服务器上加载运行
ssh root@<服务器IP>
gunzip -c ~/web.tar.gz | docker load

# 4. 创建 docker-compose.yml 并启动
mkdir -p data public/uploads
docker compose up -d
```

### CI/CD 自动部署

配置 GitHub Actions（参考 `.github/workflows/deploy.yml`）：

1. 在 GitHub 仓库添加 Secret：`TENCENT_SSH_KEY`（服务器 SSH 密钥）
2. 推送至 `main` 分支自动触发部署

### 数据持久化

通过 Docker volume 挂载，容器重启不丢失：
- `./data/` — SQLite 数据库文件
- `./public/uploads/` — 上传的媒体文件

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `DATABASE_URL` | SQLite 数据库路径 | `file:./data/db.sqlite` |
| `NEXTAUTH_SECRET` | JWT 签名密钥 | （必填，生产环境需修改） |
| `NEXTAUTH_URL` | 站点公开 URL | `http://localhost:3000` |

## 项目结构

```
src/
├── app/
│   ├── (public)/           # 前台页面
│   └── admin/              # 后台管理
│       ├── login/          # 登录
│       └── (protected)/    # 仪表盘/内容/留言/媒体/设置
├── components/             # 共享组件
└── lib/                    # 核心工具库
prisma/                     # 数据库 schema + seed
docker/                     # Docker 构建文件
.github/workflows/          # CI/CD
```

## 许可

MIT
