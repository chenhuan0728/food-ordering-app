# 部署到 Vercel 指南

## 1. 将代码推送到 GitHub

首先，在 GitHub 上创建一个新的仓库。然后在本地执行以下命令：

```bash
cd /Users/bytedance/code/food-ordering-app
git remote add origin https://github.com/你的用户名/food-ordering-app.git
git branch -M main
git push -u origin main
```

## 2. 部署到 Vercel

### 方法一：使用 Vercel Dashboard（推荐）

1. 访问 [vercel.com](https://vercel.com) 并登录
2. 点击 "New Project"
3. 选择刚刚推送的 GitHub 仓库
4. Vercel 会自动检测到这是一个 Next.js 项目
5. 保持默认设置，点击 "Deploy"
6. 等待几分钟，部署完成后会获得一个类似 `https://food-ordering-app-xxx.vercel.app` 的网址

### 方法二：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
cd /Users/bytedance/code/food-ordering-app
vercel
```

## 3. 项目功能

- 📋 浏览菜单（支持按分类筛选）
- 🛒 添加商品到购物车
- ➕➖ 调整购物车商品数量
- 🧮 自动计算总价
- ✅ 提交订单（模拟）

## 技术栈

- Next.js 15 + TypeScript
- Tailwind CSS
- React Context (状态管理)
