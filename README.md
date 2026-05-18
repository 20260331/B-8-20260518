# 医疗机构信息设置系统

基于 React + FastAPI + PostgreSQL 的医疗机构信息管理系统，实现机构信息的查询、新增和编辑功能。

## 🛠 技术栈

| 层级        | 技术                           | 说明        |
| --------- | ---------------------------- | --------- |
| Frontend  | React 18 + TypeScript + Vite | 现代化前端框架   |
| Styling   | CSS Variables + CSS Modules  | 灵活的设计系统   |
| Backend   | Python FastAPI               | 高性能异步 API |
| Database  | PostgreSQL 15                | 企业级数据库    |
| Container | Docker + Docker Compose      | 容器化部署     |

## 🚀 快速启动 (Docker)

### 前置要求

- Docker Desktop 已安装并运行
- 端口 3000、8000、5432 未被占用

### 启动步骤

1. **确保 Docker Desktop 已运行**
2. **在项目根目录执行：**
   ```bash
   docker compose up --build
   ```
3. **等待所有服务启动完成**（首次构建约需 2-5 分钟）
4. **访问应用：**
   - 🌐 前端页面：<http://localhost:3000>
   - 📚 后端 API 文档：<http://localhost:8000/docs>
   - 🔧 后端健康检查：<http://localhost:8000/health>

### 停止服务

```bash
docker compose down
```

### 清理数据（包括数据库）

```bash
docker compose down -v
```

## 📁 项目结构

```
Antigravity/
├── README.md                    # 项目说明文档
├── docker-compose.yml           # Docker 编排文件
├── frontend/                    # 前端项目
│   ├── Dockerfile
│   ├── nginx.conf              # Nginx 配置
│   └── src/
│       ├── main.tsx            # 入口文件
│       ├── App.tsx             # 主组件 (Toast通知系统)
│       ├── index.css           # 设计系统
│       ├── pages/              # 页面组件
│       ├── services/api.ts     # API服务层 (请求拦截/错误处理)
│       ├── types/              # TypeScript类型定义
│       └── utils/
│           ├── validators.ts   # 表单验证工具
│           └── logger.ts       # 前端日志工具
├── backend/                     # 后端项目
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py             # 应用入口 (CORS/异常处理器注册)
│       ├── config.py           # 配置管理 (环境变量)
│       ├── database.py         # 数据库连接 (连接池/会话管理)
│       ├── models/             # ORM数据模型
│       ├── schemas/            # Pydantic请求/响应模型 (数据验证)
│       ├── routers/            # API路由定义
│       ├── services/           # 业务逻辑层
│       └── utils/
│           ├── logger.py       # 日志配置
│           └── exceptions.py   # 自定义异常/全局处理器
└── database/
    └── init.sql                # 数据库初始化脚本
```

## 📡 API 接口

| 方法   | 端点                        | 描述     |
| ---- | ------------------------- | ------ |
| GET  | `/work/organization/{id}` | 获取机构信息 |
| POST | `/work/organization/add`  | 新增机构   |
| POST | `/work/organization/edit` | 修改机构信息 |

### 请求示例

**获取机构信息：**

```bash
curl http://localhost:8000/work/organization/1
```

**新增机构：**

```bash
curl -X POST http://localhost:8000/work/organization/add \
  -H "Content-Type: application/json" \
  -d '{"organization_name": "新医院", "organization_code": "NEW001"}'
```

**修改机构信息：**

```bash
curl -X POST http://localhost:8000/work/organization/edit \
  -H "Content-Type: application/json" \
  -d '{"organization_id": 1, "organization_name": "修改后的名称"}'
```

## 🧪 测试数据

系统启动后会自动创建一条测试数据（ID=1）：

| 字段    | 值             |
| ----- | ------------- |
| 机构名称  | 示例互联网医院       |
| 机构代码  | DEMO-2024-001 |
| 医院等次  | 三级甲等          |
| 互联网医院 | 是             |

## ✨ 功能特性

- ✅ **机构信息管理**：支持查看、新增、修改机构信息
- ✅ **模式切换**：新增/编辑模式自由切换
- ✅ **表单验证**：前后端双重验证，支持必填、格式验证
- ✅ **省市区联动**：三级地区选择器
- ✅ **响应式设计**：适配 PC 和移动端
- ✅ **现代 UI**：毛玻璃效果、渐变背景、流畅动画

***

## 🏗 工程实践

本项目遵循商业级工程标准，以下是各实践的具体实现位置：

### 错误处理

| 位置        | 文件路径                                     | 说明               |
| --------- | ---------------------------------------- | ---------------- |
| 后端全局异常处理  | `backend/app/utils/exceptions.py`        | 自定义异常类 + 全局异常处理器 |
| 后端异常注册    | `backend/app/main.py` (第61-64行)          | 注册各类异常处理器        |
| 前端API错误处理 | `frontend/src/services/api.ts` (第25-35行) | axios响应拦截器统一处理   |
| 前端Toast提示 | `frontend/src/App.tsx`                   | 用户友好的错误提示系统      |

### 日志系统

| 位置     | 文件路径                                   | 说明             |
| ------ | -------------------------------------- | -------------- |
| 后端日志配置 | `backend/app/utils/logger.py`          | 结构化日志、颜色输出、多级别 |
| 后端日志使用 | `backend/app/services/organization.py` | 业务操作日志记录       |
| 前端日志工具 | `frontend/src/utils/logger.ts`         | 开发环境调试日志       |

### 数据验证

| 位置           | 文件路径                                                                 | 说明           |
| ------------ | -------------------------------------------------------------------- | ------------ |
| 后端Pydantic验证 | `backend/app/schemas/organization.py`                                | 请求参数验证、字段约束  |
| 前端表单验证       | `frontend/src/utils/validators.ts`                                   | 必填、格式、长度验证规则 |
| 前端验证调用       | `frontend/src/pages/OrganizationSettings/index.tsx` (validateForm函数) | 表单提交前验证      |

### 接口设计

| 位置        | 文件路径                                                 | 说明                  |
| --------- | ---------------------------------------------------- | ------------------- |
| API路由定义   | `backend/app/routers/organization.py`                | RESTful风格、Swagger文档 |
| 响应模型      | `backend/app/schemas/organization.py` (ApiResponse类) | 统一响应格式              |
| Swagger文档 | <http://localhost:8000/docs>                         | 自动生成的交互式API文档       |

### 数据库设计

| 位置    | 文件路径                                 | 说明              |
| ----- | ------------------------------------ | --------------- |
| 数据库连接 | `backend/app/database.py`            | 连接池、会话管理、健康检查   |
| ORM模型 | `backend/app/models/organization.py` | SQLAlchemy声明式模型 |
| 初始化脚本 | `database/init.sql`                  | 表结构、索引、测试数据     |

***

## 📋 注意事项

1. 首次启动需要较长时间进行镜像构建
2. 数据持久化使用 Docker Volume，重启容器数据不会丢失
3. 如需清理数据，请使用 `docker compose down -v`
4. 端口冲突时请先停止占用端口的服务

## 🔧 开发模式

如需本地开发调试：

**后端：**

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**前端：**

```bash
cd frontend
npm install
npm run dev
```

## 📄 License

MIT License
