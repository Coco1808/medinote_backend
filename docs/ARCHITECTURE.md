# MediNote 后端架构说明

## 技术栈


| 层级    | 选型                                   |
| ----- | ------------------------------------ |
| 框架    | NestJS 10                            |
| ORM   | TypeORM                              |
| 数据库   | MySQL 8                              |
| 缓存/队列 | Redis（会话、提醒去重、调度锁）                   |
| 鉴权    | 微信小程序 code2session + JWT             |
| 定时    | `@nestjs/schedule`（15 分钟扫描 + 日级提前提醒） |


## 目录结构

```
backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── config/              # 环境配置
│   ├── common/              # 守卫、过滤器、DTO 基类、加密工具
│   ├── entities/            # TypeORM 实体（与 schema.sql 一一对应）
│   └── modules/
│       ├── auth/            # 微信登录、JWT
│       ├── users/
│       ├── patients/        # 档案 CRUD + 审计留痕
│       ├── medical-records/
│       ├── medications/     # 用药 + 自动生成提醒
│       ├── checkups/
│       ├── doctor-orders/
│       ├── reminders/       # 提醒 CRUD、确认、推迟
│       ├── family/            # 邀请、权限、留言
│       ├── timeline/        # 时间轴聚合
│       └── scheduler/       # 提醒调度任务
├── database/
│   └── schema.sql
└── docker-compose.yml       # MySQL + Redis 本地开发
```

## 模块依赖关系

```mermaid
flowchart TB
  subgraph client [微信小程序]
    MP[Taro 前端]
  end
  subgraph api [NestJS API]
    Auth[auth]
    Patients[patients]
    Records[medical-records]
    Meds[medications]
    Rem[reminders]
    Fam[family]
    TL[timeline]
    Sch[scheduler]
  end
  subgraph data [数据层]
    MySQL[(MySQL)]
    Redis[(Redis)]
  end
  MP --> Auth
  MP --> Patients
  MP --> Records
  MP --> Meds
  MP --> Rem
  MP --> Fam
  MP --> TL
  Auth --> MySQL
  Patients --> MySQL
  Sch --> MySQL
  Sch --> Redis
  Rem --> Sch
  Meds --> Rem
```



## API 设计（REST，前缀 `/api/v1`）

### 认证


| 方法   | 路径                   | 说明                    |
| ---- | -------------------- | --------------------- |
| POST | `/auth/wechat-login` | code 换 session，返回 JWT |
| POST | `/auth/bind-phone`   | 绑定手机号（可选）             |


### 患者档案


| 方法               | 路径                         | 说明           |
| ---------------- | -------------------------- | ------------ |
| GET/POST         | `/patients`                | 列表 / 创建档案    |
| GET/PATCH/DELETE | `/patients/:id`            | 详情 / 更新 / 软删 |
| GET              | `/patients/:id/audit-logs` | 修改留痕         |


### 业务子资源（均需 `patientId` 权限校验）


| 资源   | 基础路径                                                      |
| ---- | --------------------------------------------------------- |
| 就诊记录 | `/patients/:patientId/medical-records`                    |
| 用药   | `/patients/:patientId/medications`                        |
| 检查   | `/patients/:patientId/checkups`                           |
| 医嘱   | `/patients/:patientId/doctor-orders`                      |
| 提醒   | `/patients/:patientId/reminders`                          |
| 时间轴  | `/patients/:patientId/timeline?from=&to=&granularity=day` |


### 提醒操作


| 方法   | 路径                       | 说明                |
| ---- | ------------------------ | ----------------- |
| POST | `/reminders/:id/confirm` | 确认收到              |
| POST | `/reminders/:id/snooze`  | 推迟（body: minutes） |
| GET  | `/reminders/today`       | 今日看板              |


### 家人共享


| 方法               | 路径                                 | 说明            |
| ---------------- | ---------------------------------- | ------------- |
| POST             | `/family/invitations`              | 创建邀请（24h 有效）  |
| POST             | `/family/invitations/:code/accept` | 家人接受（需患者确认接口） |
| POST             | `/family/invitations/:id/confirm`  | 患者确认家人加入      |
| GET/PATCH/DELETE | `/family/relations`                | 家人列表与权限       |


## 权限模型

1. **患者本人**：`patients.owner_user_id === currentUser.id` → 读写全部。
2. **家人**：`family_relations` 存在且 `status=1` → 默认只读；`can_assist_record` 可写子资源。
3. **敏感字段**：家人接口返回时对 `allergy_history` 等做脱敏（应用层 `maskSensitive`）。

## 提醒调度策略


| 任务                | Cron               | 职责                                                                       |
| ----------------- | ------------------ | ------------------------------------------------------------------------ |
| `scanAdvanceDay`  | `0 */1 * * `*（每小时） | 扫描明日有触发的提醒，在 `advance_day_at_time`（默认 10:00）生成 `phase=advance_day` 日志并推送 |
| `scanAdvanceHour` | `*/15 * * * *`     | 扫描未来 1 小时内触发的提醒，发送 `advance_hour`                                        |
| `scanOnTime`      | `*/15 * * * *`     | 到点发送 `on_time`；未确认则 15 分钟后 `retry`（最多 3 次）                               |
| `scanFamilyCare`  | `*/15 * * * *`     | 患者未确认且已授权家人 → `care_family` 通知                                           |


Redis `SETNX reminder:log:{reminderId}:{phase}:{scheduledAt}` 防止重复发送。

## 部署建议

- API：Docker / PM2 多实例，无状态。
- MySQL：主从 + 每日备份。
- Redis：单机或哨兵。
- 峰值 5000 条/分钟：调度器批量拉取 + 消息队列（二期可换 BullMQ）。

## MVP 范围（v1.0）

- ✅ 档案与子资源 CRUD
- ✅ 用药自动创建提醒规则
- ✅ 提前一天 + 提前一小时（订阅消息接口预留）
- ✅ 家人邀请 + 只读查看（提醒同步字段已建表，逻辑 v1.2 开启）

