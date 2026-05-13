# 美食点餐应用 - 完整部署指南

## 🚀 已完成功能

✅ **数据库集成** - 使用 Neon Postgres
✅ **菜单管理** - 从数据库获取菜单项
✅ **订单系统** - 创建和查看订单
✅ **购物车** - 前端状态管理
✅ **API 路由** - 完整的后端接口

## 📋 部署步骤

### 第一步：初始化数据库（重要！）

在推送代码前，先访问以下 URL 来初始化数据库：

```
https://your-vercel-url.vercel.app/api/init-db
```

或者部署后立即访问这个路由。这将：
- 创建所需的表
- 插入示例菜单数据

### 第二步：推送代码到 GitHub

```bash
cd /Users/bytedance/code/food-ordering-app
git add .
git commit -m "Add database integration with Neon Postgres"
git push
```

### 第三步：Vercel 自动部署

Vercel 会自动检测到 GitHub 推送并重新部署。

## 📁 项目结构

```
food-ordering-app/
├── app/
│   ├── api/
│   │   ├── menu/route.ts       # 获取菜单 API
│   │   ├── orders/route.ts     # 订单 API（创建/查看）
│   │   └── init-db/route.ts    # 数据库初始化
│   ├── orders/page.tsx         # 订单历史页面
│   ├── context/CartContext.tsx # 购物车状态管理
│   ├── lib/db.ts               # 数据库连接
│   ├── page.tsx                # 主点餐页面
│   └── types.ts                # TypeScript 类型
├── schema.sql                  # 数据库结构
└── package.json
```

## 🗄️ 数据库表结构

### menu_items（菜单表）
- id: 主键
- name: 菜品名称
- price: 价格
- description: 描述
- category: 分类
- image_url: 图片URL

### orders（订单表）
- id: 主键
- customer_name: 顾客姓名
- total_amount: 总金额
- status: 状态
- created_at: 创建时间

### order_items（订单项表）
- id: 主键
- order_id: 关联订单ID
- menu_item_id: 关联菜品ID
- quantity: 数量
- price_at_time: 下单时的价格

## 🔗 API 端点

### GET /api/menu
获取所有菜单项

### POST /api/orders
创建新订单
```json
{
  "customerName": "张三",
  "items": [{"id": 1, "quantity": 2, "price": 38}],
  "totalAmount": 76
}
```

### GET /api/orders
获取订单历史

### GET /api/init-db
初始化数据库（只需运行一次）

## 🎯 使用流程

1. 访问主页浏览菜单
2. 添加菜品到购物车
3. 点击购物车，填写姓名
4. 提交订单
5. 访问 /orders 查看历史订单
