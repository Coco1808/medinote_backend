# MediNote 微信小程序（Taro）

基于 Taro 3 + React 18，对接 `backend` NestJS API。

前后端完整操作说明见 [docs/操作手册.md](../docs/操作手册.md)。

## 开发

```bash
# 1. 启动后端（项目根目录）
docker compose up -d
cd backend && npm run start:dev

# 2. 生成 tab 图标并安装依赖
cd miniapp
node scripts/gen-tab-icons.js
npm install

# 3. 编译微信小程序
npm run dev:weapp
```

用微信开发者工具打开 **`miniapp/dist`** 目录。

### 本地调试注意

- 开发者工具 → 详情 → 本地设置 → **不校验合法域名**
- 模拟器访问本机 API：将 `config/dev.ts` 中 `TARO_APP_API` 改为本机局域网 IP，例如 `http://192.168.1.100:3000/api/v1`（勿用 localhost）

## 页面结构

| Tab/页面 | 功能 |
|----------|------|
| 首页 | 今日提醒看板、确认/推迟、快捷入口 |
| 档案 | 基本信息 + 就诊/用药/检查/医嘱 Tab |
| 提醒 | 提醒列表、自定义提醒 |
| 家人 | 邀请码、权限开关、已加入家庭 |
| 我的 | 登录、新建档案、接受邀请 |

子页面：各类表单编辑、时间轴、接受邀请。

## UI 组件（Taroify）

已集成 [@taroify/core](https://taroify.github.io/taroify.com/)，业务封装在 `src/ui/`：

| 组件 | 用途 |
|------|------|
| `PageContainer` | 页面容器、安全区 |
| `SectionCard` | 区块标题 + 白卡片 |
| `PatientPicker` | 患者切换 ActionSheet |
| `PatientInfoCard` | 档案信息 Cell |
| `RecordList` | 列表 Cell 组 |
| `FormInputField` 等 | 表单 Field 封装 |
| `FormActions` | 底部固定保存栏 |
| `FabAdd` | 右下角添加按钮 |

主题色通过 `src/styles/theme.scss` 覆盖 CSS 变量（医疗青绿 `#0d9488`）。

## 配置

- `config/dev.ts` / `config/prod.ts`：API 地址
- `project.config.json`：替换 `appid` 为你的小程序 AppID
