# Max Verstappen Spirit

**在线访问：[https://max-verstappen-spirit.netlify.app/](https://max-verstappen-spirit.netlify.app/)**

> 维斯塔潘精神图鉴 —— 一个开源的 F1 车迷站点，用遥测仪表盘的方式，记录经典战役、真实语录，以及那些可以被带进日常生活的心态。

这不是官方站点，也不打算做成“资料百科”。它只回答一个问题：**除了冠军数字，维斯塔潘的比赛里还有什么值得普通人带走？**

## 页面

- **Hero 遥测区**：生涯核心数据、当前赛季快照、今日心态随机卡
- **Iconic Drives**：3 场经典战役，发车位 → 完赛位的视觉对比，展开查看「困境 / 应对 / 精神启发」
- **Max Mentality**：8 条中英双语真实语录，按「专注当下 / 抗压与大心脏 / 复盘与成长 / 边界感」筛选
- **The Pit Wall**：开源共建说明、GitHub 仓库、Issue / PR 入口
- **Footer**：数据截止日期、影像与赛道图授权说明

## 技术栈

- Vite
- React 19
- Tailwind CSS 4
- `lucide-react`
- `@fontsource` 本地字体（Archivo Variable + IBM Plex Mono）

## 本地运行

```bash
npm install
npm run dev
```

默认地址：`http://127.0.0.1:5173`

生产构建：

```bash
npm run build
npm run preview
```

## 生涯数据自动同步

`src/data/stats.json` 由 GitHub Actions 定时同步，不依赖浏览器实时请求：

```text
Formula1.com 车手页（生涯 / 当前赛季统计）
        +
Jolpica F1 API（赛程、轮次、最近一站日期）
        ↓
scripts/sync-stats.mjs
        ↓
字段校验 + 防回退检查
        ↓
src/data/stats.json → npm run build → 自动提交
```

- 工作流：[`.github/workflows/sync-stats.yml`](./.github/workflows/sync-stats.yml)
- 同步脚本：[`scripts/sync-stats.mjs`](./scripts/sync-stats.mjs)
- 频率：每 6 小时一次，也支持在 Actions 页面手动触发
- 提交后，如果仓库已连接 Vercel / Netlify / GitHub Pages，会走正常部署流程

本地预览同步结果，不写文件：

```bash
npm run sync:stats:dry
```

手动写入：

```bash
npm run sync:stats
```

**设计取舍**

- F1 官网是生涯总数与当前赛季统计的主来源；Jolpica 只负责赛程和轮次，避免社区 API 的杆位统计口径差异。
- 如果官方页面结构变化、请求失败，或新数据小于现有数据（防止 API 故障造成回退），工作流会直接失败，**不会覆盖** `stats.json`。
- 这是定时轮询，不是 WebSocket 实时数据；通常最多有 6 小时延迟。
- 如果仓库启用了受保护的 `main` 分支，`GITHUB_TOKEN` 可能无法直接 push。此时需要允许 GitHub Actions 机器人绕过保护，或把工作流改成自动创建 PR。

## 部署到 Netlify

当前线上地址：[https://max-verstappen-spirit.netlify.app/](https://max-verstappen-spirit.netlify.app/)

项目根目录已包含 [`netlify.toml`](./netlify.toml)：

- Build command：`npm run build`
- Publish directory：`dist`
- Node.js：22

在 Netlify 中用 GitHub 登录，选择 **Add new site → Import an existing project**，连接本仓库即可。之后每次 `git push` 或自动同步提交都会触发重新部署。

## 目录结构

```text
.
├─ .github/
│  ├─ ISSUE_TEMPLATE/
│  │  └─ contribute.md
│  ├─ workflows/
│  │  └─ sync-stats.yml
│  └─ PULL_REQUEST_TEMPLATE.md
├─ public/
│  ├─ favicon.svg
│  └─ images/
│     ├─ max-portrait.jpg
│     └─ tracks/
│        ├─ barcelona.png
│        ├─ interlagos.png
│        └─ yas-marina.png
├─ src/
│  ├─ components/
│  │  ├─ DailyMentality.jsx
│  │  ├─ Footer.jsx
│  │  ├─ Hero.jsx
│  │  ├─ MentalityWall.jsx
│  │  ├─ Navbar.jsx
│  │  ├─ PitWall.jsx
│  │  ├─ RaceTimeline.jsx
│  │  ├─ SectionIntro.jsx
│  │  ├─ StatsCard.jsx
│  │  └─ ui.jsx
│  ├─ data/
│  │  ├─ races.json
│  │  ├─ quotes.json
│  │  ├─ site.json
│  │  └─ stats.json
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ scripts/
│  └─ sync-stats.mjs
├─ CONTRIBUTING.md
├─ LICENSE
├─ README.md
├─ index.html
├─ netlify.toml
├─ package.json
├─ vite.config.js
└─ package-lock.json
```

## 核心原则：数据与代码分离

**比赛事迹、语录、数据不写在组件里。** 页面只负责读取与渲染。

| 文件 | 内容 |
|---|---|
| `src/data/races.json` | 经典战役：年份、发车位、完赛位、困境、应对、启发 |
| `src/data/quotes.json` | 中英双语语录、分类、出处、来源链接 |
| `src/data/stats.json` | 生涯数据、当前赛季、数据截止日期 |
| `src/data/site.json` | 站点文案、导航、GitHub 链接、区块标题 |

想补充内容？请先读 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。不会代码也可以提 Issue。

## 数据与内容说明

- 生涯数据由 GitHub Actions 自动同步；当前 `lastUpdated` 为最近一场比赛日期。
- 生涯总数 / 当前赛季：Formula 1 官方车手页；赛程与轮次：Jolpica F1 API。
- 英文语录保留公开采访 / 新闻发布会 / Team Radio 的原始表达；中文为本站意译。
- 每句语录都带来源链接，可在卡片右下角核对。

## 影像与赛道图授权

- Max Verstappen 肖像（2024 荷兰大奖赛领奖台）：Steffen Prößdorf，CC BY-SA 4.0，via Wikimedia Commons。
- Circuit de Barcelona-Catalunya 赛道图：GabrielStella，CC BY-SA 3.0。
- Yas Marina Circuit 赛道图：HumanBodyPiloter5，CC0。
- Autódromo José Carlos Pace 赛道图：Ch1902，Public domain。

## License

- **代码**：MIT，详见 [`LICENSE`](./LICENSE)。
- **比赛数据与语录**：用于评论、研究和粉丝文化分享；英文原话与相关权利归原作者 / 采访方所有，每句均附来源链接。
- **照片 / 赛道图**：按各自 CC 授权使用，详见上方授权说明。
- **名称与商标**：Red Bull Racing、Formula 1、Max Verstappen 等名称与商标归其权利人所有。

## 免责声明

UNOFFICIAL FAN PROJECT. NOT AFFILIATED WITH RED BULL RACING, FORMULA 1, OR MAX VERSTAPPEN.

本站为车迷学习与交流项目，不使用官方队徽作为站点标识；相关名称与商标归其权利人所有。
