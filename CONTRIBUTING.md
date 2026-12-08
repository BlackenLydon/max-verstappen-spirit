# 一起把这份「维斯塔潘精神图鉴」做得更好

这是一个由车迷维护的开源站点。页面本身只是壳，真正的内容都在 `src/data/` 里。你不需要会 React，也可以参与。

我们只坚持四件事：

1. **事实优先**：比赛名次、年份、圈速、语录都要能查到出处。
2. **出处可核对**：语录尽量附上 FIA、F1、BBC、Guardian、Motorsport.com 等公开来源链接。
3. **中英双语**：英文保留原话，中文做自然、克制的翻译，不添油加醋。
4. **尊重所有人**：讨论比赛，不攻击车手、车队或车迷群体。

---

## 方式 A：懂代码 —— 改 JSON，提 Pull Request

### 0. 先把项目跑起来

需要 Node.js 20 以上。

```bash
npm install
npm run dev
```

打开终端里显示的本地地址（默认是 `http://127.0.0.1:5173`），确认页面正常。

### 1. Fork + 新建分支

在 GitHub 上点 **Fork**，然后：

```bash
git clone https://github.com/BlackenLydon/max-verstappen-spirit.git
cd max-verstappen-spirit
git checkout -b data/add-my-favorite-race
```

### 2. 找到要改的文件

| 想补充什么 | 改哪个文件 |
|---|---|
| 经典战役 | `src/data/races.json` |
| 最新赛季回顾（2026 逐站数据、9 场重点战报、年度排名） | `src/data/season2026.json` |
| 心态语录 / Team Radio | `src/data/quotes.json` |
| 生涯数据（自动同步，请勿手改） | `src/data/stats.json` |
| 站点文案、导航、GitHub 链接 | `src/data/site.json` |

页面组件只负责读取这些 JSON。**不要把比赛内容、语录或数据写进 `.jsx` 文件。**

### 3. 新增一场经典战役

在 `src/data/races.json` 数组末尾追加一个对象。可以复制已有条目，再逐项替换：

```json
{
  "id": "your-race-id",
  "year": 2024,
  "round": "R21",
  "grandPrix": "圣保罗大奖赛",
  "grandPrixEn": "São Paulo Grand Prix",
  "circuit": "Autódromo José Carlos Pace",
  "circuitZh": "英特拉格斯赛道",
  "date": "2024-11-03",
  "startPos": 17,
  "finishPos": 1,
  "laps": 69,
  "tag": "雨战封神",
  "tagEn": "FROM P17",
  "headline": "一句话概括这场比赛",
  "dilemma": "他面临的具体困境，写事实，不写爽文。",
  "execution": "他具体怎么应对：策略、轮胎、超车、节奏。",
  "takeaway": "值得普通人带走的精神启发，1—3 句。",
  "stat": "P17 → P1 / 领先亚军 19.477 秒",
  "winningMargin": "+19.477s",
  "raceTime": "2:06:54.430",
  "trackImage": "/images/tracks/interlagos.png",
  "trackCredit": "赛道图：Ch1902 / Wikimedia Commons / Public domain"
}
```

**必填字段**

| 字段 | 类型 | 说明 |
|---|---|---|
| `id` | string | 唯一、小写、用连字符，例如 `brazil-2024` |
| `year` | number | 比赛年份 |
| `grandPrix` | string | 中文赛事名 |
| `startPos` | number | 发车位 |
| `finishPos` | number | 完赛位 |
| `tag` | string | 短标签，如「雨战封神」 |
| `dilemma` | string | 困境 |
| `execution` | string | 应对与操作 |
| `takeaway` | string | 精神启发 |

**建议补全**：`grandPrixEn`、`circuit`、`date`、`laps`、`headline`、`stat`、`raceTime`、`winningMargin`、`trackImage`。

### 4. 更新最新赛季回顾

`src/data/season2026.json` 是「2026 赛季回顾」模块的全部内容：23 站逐站结果、积分曲线、前后半程对比、9 场重点战报、年度排名与来源。

它和 `stats.json` 不同，**不是自动同步的**——因为这个模块要的是叙事，而叙事需要人来写。数据部分请以 Jolpica F1 API 和官方比赛报告为准。

| 字段 | 用途 |
|---|---|
| `season` | 赛季标题、导语、结论、冠军信息、年度前五 |
| `stats` | 顶部六张数据卡 |
| `splits` | 前 15 站 / 后 8 站的对比 |
| `rounds` | 23 站逐站数据，驱动积分曲线与点击详情 |
| `sprints` | 6 场冲刺赛的得分明细（总积分 = 正赛 321 + 冲刺 20） |
| `chapters` | 战报的章节分类（追车 / 破冰 / 统治 / 毫厘） |
| `highlights` | 9 场重点战报，每场含困境、应对、精神启发和 4 个关键数字 |
| `insights` / `sources` | 三条年度观察与数据来源 |

**加一场战报**：在 `highlights` 里追加对象，`chapter` 必须是 `chapters` 里已有的 id，`round` 必须是 `rounds` 里存在的轮次。卡片数量、筛选计数、章节统计都会自动更新。

**改一条数据**（例如某站积分或名次）：只改 `rounds` 里对应轮次，积分曲线会自动重算。注意 `rounds` 的 `cumulative` 是手动写入的累计值，修改前一站之后要顺延检查后面的值。

**核对公式**：`rounds` 最后一站的 `cumulative`（正赛累计）+ `sprints.totalPoints` 必须等于 `season.standings` 中 Max 的年度积分。

### 5. 新增一条心态语录

在 `src/data/quotes.json` 的 `quotes` 数组里追加：

```json
{
  "id": "your-quote-id",
  "en": "英文原话，尽量逐字保留。",
  "zh": "中文翻译。",
  "context": "出处背景，例如：2024 圣保罗大奖赛，冲线后的 Team Radio",
  "contextEn": "Short English context",
  "category": "抗压与大心脏",
  "type": "team-radio",
  "source": "Formula 1",
  "sourceUrl": "https://..."
}
```

`category` 只能从以下四个值中选一个：

- `专注当下`
- `抗压与大心脏`
- `复盘与成长`
- `边界感`

`type` 建议使用：`interview`、`press-conference`、`team-radio`。

**注意：** 不要凭记忆写“名言”。找不到原话时，请在 Issue 里写「待查证」，不要编造。翻译可以意译，但要保留原意和语气。

### 6. 生涯数据是自动同步的（请不要手改）

`src/data/stats.json` 现在由 GitHub Actions 每 6 小时自动同步，主来源是 Formula 1 官方车手页，赛程与轮次来自 Jolpica F1 API。工作流会：

1. 抓取官方统计和当前赛程
2. 校验数字（例如领奖台不能少于胜场、数据不能比现有版本更小）
3. 只有在 `npm run build` 通过后才提交
4. 推送 `stats.json`，触发正常部署

所以：

- **不要直接手改 `stats.json` 里的数字**，下一次同步会覆盖。
- 不要改 `lastUpdated` 来假装数据更新。
- 如果数字有误，请提 Issue，附上「页面当前值 / 正确值 / 官方来源链接 / 截止日期」，维护者会修同步脚本或数据源。
- 想本地预览同步结果但不写文件：`npm run sync:stats:dry`
- 想手动触发：`npm run sync:stats`

`stats.json` 的主要字段：

- `lastUpdated`：最近一场比赛日期，由同步脚本写入
- `lastUpdatedLabel`：给读者看的说明
- `headlineStats`：首屏四张统计卡
- `secondaryStats`：下方数据条
- `currentSeason`：当前赛季快照
- `sync`：自动同步的来源、赛季、轮次和最近一站

如果官方页面结构变化导致工作流失败，维护者需要调整 [`scripts/sync-stats.mjs`](./scripts/sync-stats.mjs)，而不是直接覆盖数据。

### 7. 本地检查

```bash
# 确认 JSON 没有语法错误
node -e "JSON.parse(require('fs').readFileSync('src/data/races.json','utf8')); console.log('races.json OK')"

# 确认页面能正常构建
npm run build
```

再打开浏览器，检查：

- 新条目有没有出现在正确位置
- 卡片展开 / 折叠是否正常
- 移动端有没有横向溢出
- 语录筛选是否能筛到新分类

### 8. 提交 PR

```bash
git add src/data/
git commit -m "feat(data): add 2024 Brazilian GP"
git push origin data/add-my-favorite-race
```

在 GitHub 发起 Pull Request，并在描述里写：

- 你补充了什么
- 信息来源链接
- 是否已本地运行 `npm run build`

维护者会核对事实、出处、字段完整性和排版。通过后合并，并把你的名字写进贡献者名单。

---

## 方式 B：不懂代码 —— 提 Issue 提供素材

完全不会用 GitHub 也没关系。注册一个账号，点仓库上方的 **Issues → New issue**，选择「素材投稿」，把下面的模板贴进去，能填多少填多少。

> 仓库地址：`https://github.com/BlackenLydon/max-verstappen-spirit`
> 新建 Issue：`https://github.com/BlackenLydon/max-verstappen-spirit/issues/new`

### 模板 1：经典战役投稿

```markdown
## 素材类型
- [x] 经典战役

## 比赛
- 年份：
- 大奖赛：
- 发车位：
- 完赛位：
- 圈数（可选）：
- 比赛日期（可选）：

## 一句话概括
（例如：P17 起步，在暴雨里把混乱跑成秩序）

## 困境
（他当时面对什么具体困难？）

## 应对
（他做了什么？策略、轮胎、超车、节奏……）

## 精神启发
（普通人能从中学到什么？）

## 数据 / 出处
（F1、FIA、BBC、Guardian、Motorsport.com 等链接；没有就写“待查证”）

## 其他补充
（照片、赛道图、Team Radio 等，注明来源和授权）
```

### 模板 2：语录 / Team Radio 投稿

```markdown
## 素材类型
- [x] 心态语录 / Team Radio

## 英文原话
> 

## 中文翻译
> 

## 出处背景
（哪场比赛、哪次采访、什么时候说的？）

## 分类
- [ ] 专注当下
- [ ] 抗压与大心脏
- [ ] 复盘与成长
- [ ] 边界感

## 来源链接
（尽量附上原文；没有就写“待查证”）

## 备注
（为什么这句话值得放进心态墙？）
```

### 模板 3：数据纠错

```markdown
## 素材类型
- [x] 数据纠错

## 哪个数据
（例如：生涯胜场 / 杆位数 / 2026 赛季积分）

## 当前页面写了什么
> 

## 正确数据
> 

## 来源链接
（F1 官网、Red Bull Racing 官网等）

## 截止日期
（这条数据对应哪一天？）
```

维护者会负责把 Issue 整理成 JSON，并补上字段。你不需要懂代码，也不需要自己改文件。

---

## 内容规则（请务必读一下）

### 可以

- 补充比赛事实、策略细节、轮胎选择、天气、圈速
- 补充有出处的采访、新闻发布会、Team Radio
- 修正翻译、错别字、年份、名次
- 补充赛道图、照片，但必须注明作者和授权协议
- 提出不同角度的“精神启发”，只要基于事实

### 不可以

- 编造语录、数据、比赛细节
- 把猜测写成事实
- 使用没有授权的商业图片、视频截图、付费内容全文
- 攻击其他车手、车队、车迷群体
- 发布与赛车无关的政治、人身攻击、引战内容
- 把整篇付费文章或长段转播文字直接复制进来

> 语录只引用短句，并注明来源，用于评论、研究和粉丝文化分享。若权利人认为某段内容不合适，请联系维护者删除。

---

## 审核标准

一个 PR / Issue 被合并前，维护者会检查：

1. **事实**：是否能从公开来源核对？
2. **出处**：链接是否可访问、是否对应原话？
3. **语言**：中文是否自然，英文是否保留原意？
4. **结构**：字段是否完整，JSON 是否合法？
5. **边界**：是否尊重当事人，是否避免引战？

如果暂时不能确认，我们会先标记 `needs-verification`，等来源补齐后再合并。

---

## 你可以怎么被感谢

- 代码贡献者会出现在 GitHub Contributors 列表
- 素材投稿者会在 Issue / PR 里被 @
- 特别重要的补充，会写进页脚或版本说明

如果你只是想提供一句“这场比赛让我撑过了很难的一周”，也欢迎。这个站点记录的不只是奖杯，也包括这些被比赛照亮的具体时刻。
