# MediNote（病例管理与用药提醒）

基于 [小程序开发需求.md](./小程序开发需求.md) 实现的后端 API（NestJS + TypeORM + MySQL + Redis）。

**完整操作说明**（环境搭建、联调、业务使用、API、排错）：[docs/操作手册.md](./docs/操作手册.md)

## 快速开始

### 1. 启动数据库

```bash
docker compose up -d
```

将自动执行 `database/schema.sql` 初始化表结构。

### 2. 配置并启动后端

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

服务默认：`http://localhost:3000/api/v1`

### 3. 开发环境登录

小程序 AppID：**`wx4783a1faf16901bd`**（`miniapp/project.config.json` 与 `backend/.env` 中 `WECHAT_APP_ID`）。本地设 `WECHAT_DEV_MOCK=true` 时，`wechat-login` 不请求微信服务器，用 `dev_{code}` mock 用户。

```json
{ "code": "test001", "nickName": "测试用户" }
```

## 目录说明

| 路径 | 说明 |
|------|------|
| `database/schema.sql` | 完整 MySQL 建表脚本 |
| `docs/ARCHITECTURE.md` | 模块划分、API、调度策略 |
| `backend/src/` | NestJS 源码 |

## 已实现（MVP v1.0）

- 微信登录 + JWT
- 患者档案 CRUD + 修改留痕
- 就诊记录 / 用药 / 检查 / 医嘱 CRUD
- 用药方案自动生成每日提醒
- 提醒 CRUD、今日看板、确认/推迟/家人代确认
- 家人邀请（24h）+ 权限位 + 留言
- 时间轴聚合
- 定时任务：提前一天 / 提前一小时 / 到点 / 重试 / 家人关怀

## 微信小程序前端

```bash
cd miniapp
node scripts/gen-tab-icons.js
npm install
npm run dev:weapp
```

用微信开发者工具打开 `miniapp/dist`。详见 [miniapp/README.md](./miniapp/README.md)。

## 后续对接

1. 配置 `WECHAT_APP_ID`、`WECHAT_APP_SECRET` 与订阅消息模板
2. 对象存储（病历附件 COS/OSS）
3. 敏感字段 AES 加密（`FIELD_ENCRYPT_KEY`）
4. v1.2 开启家人提醒同步（表结构已预留）
