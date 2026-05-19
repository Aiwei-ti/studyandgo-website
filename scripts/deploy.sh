#!/bin/bash
# 手动部署脚本
# 用法: ./scripts/deploy.sh [server-ip]
# 需要设置 SSH_KEY_PATH 环境变量指向腾讯云的 pem 文件

set -e

SERVER_IP=${1:-"124.222.204.74"}
SSH_KEY=${SSH_KEY_PATH:-"obs.pem"}

echo "=== 手动部署到腾讯云 ==="
echo "服务器: $SERVER_IP"
echo "密钥: $SSH_KEY"
echo ""

# 1. 构建 Docker 镜像
echo ">>> 构建 Docker 镜像..."
docker build -t studyandgo-web .

# 2. 保存并压缩镜像
echo ">>> 压缩镜像..."
docker save studyandgo-web:latest | gzip > web.tar.gz

# 3. 复制到服务器
echo ">>> 上传到服务器..."
scp -i "$SSH_KEY" web.tar.gz root@$SERVER_IP:~/web.tar.gz

# 4. SSH 到服务器部署
echo ">>> 在服务器上部署..."
ssh -i "$SSH_KEY" root@$SERVER_IP << 'SSH_CMD'
  set -e
  cd /root

  # 创建项目目录
  mkdir -p studyandgo-website/data studyandgo-website/public/uploads

  # 加载镜像
  gunzip -c ~/web.tar.gz | docker load

  # 创建 docker-compose.yml
  cat > studyandgo-website/docker-compose.yml << 'EOF'
version: "3.8"
services:
  web:
    image: studyandgo-web:latest
    ports:
      - "3000:3000"
    volumes:
      - ./data:/app/data
      - ./public/uploads:/app/public/uploads
    environment:
      - DATABASE_URL=file:/app/data/db.sqlite
      - NEXTAUTH_SECRET=$(openssl rand -hex 32)
      - NEXTAUTH_URL=http://124.222.204.74:3000
    restart: unless-stopped
EOF

  # 启动
  cd studyandgo-website
  docker compose down 2>/dev/null || true
  docker compose up -d

  # 清理
  rm -f ~/web.tar.gz

  echo ""
  echo "=== 部署完成 ==="
  echo "访问 http://124.222.204.74:3000"
SSH_CMD

# 本地清理
rm -f web.tar.gz

echo ""
echo "=== 本地清理完成 ==="
