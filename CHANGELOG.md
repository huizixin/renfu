# 变更记录

本项目遵循语义化版本与 Conventional Commits；此处记录对外可见的里程碑。

## 2026-12-31 — 移动端响应式修正（Header 折行、文档面板、字号与溢出）

- 移动端 Header：第一行品牌 + 语言切换 + GitHub 垂直居中同一行（缩小品牌/按钮尺寸），第二行文档标签横向滚动；`--header-h: 90px`，锚点滚动偏移与粘性顶栏一致。
- 移动端字号与间距：eyebrow 缩小单行显示；文档面板内边距收紧、表格横向滚动；`scroll-padding-top` 正确避让顶栏。
- 实测 390 / 360 / 768 宽度：Header 品牌与工具同排、文档标签在第二行、无横向溢出、控制台无报错；桌面端保持单行 72px。

## 2026-12-31 — Header 收紧为单行（去掉副标，文档标签并入首行）＋ 品牌对齐修正

- 去掉 Header 副标描述文字「开放 Agent 服务网络 · 万端归己 · 万源归录」，将文档标签栏 `01 架构 … 06 参与` 并入第一行（品牌 | 标签 | 语言 + GitHub），Header 高度回到 72px；移动端折成两行且标签横向滚动、隐藏序号。
- 修正品牌「人福·仁福 + RENFU」垂直对齐：改用 `align-items: center`、固定行高与胶囊高度。
- 移除 `header.tagline` i18n 键（中/EN 同步）。本地提交，未推送。

## 2026-12-31 — Header 重做（文档标签 + 文档阅读面板）与滚动卡顿优化（本地预览版，未推送）

- Header 改为两行：第一行品牌 + 副标「开放 Agent 服务网络 · 万端归己 · 万源归录」+ 语言切换 + GitHub；第二行文档标签栏 `01 架构 / 02 理念 / 03 目标 / 04 八域 / 05 路线图 / 06 参与`（移动端横向滚动）。
- 点击标签打开文档阅读面板：实时读取仓库 Markdown 并渲染（标题/段落/列表/引用/表格/代码），头部显示路径、标题、「打开原文」与关闭；`Esc`/遮罩可关；六份文档映射：`docs/ARCHITECTURE.md`、RENFU-00 v1.5 §一理念 / §二目标、`docs/INDEX.md`、`docs/plans/IMPLEMENTATION-PLAN.md`、`docs/governance/AGENT-OWNERSHIP.md`。新增 `docs/ARCHITECTURE.md`；新增 i18n 键 `header.tagline`、`doc.*`。
- 滚动卡顿优化：移除全部 SVG 高斯模糊滤镜；Header 去掉 `backdrop-filter` 改实底半透明 + 轻投影；停止连续 SVG 动画（光环旋转、86 星点闪烁、设备漂浮）；移除 `mix-blend-mode` 颗粒层；背景视差只移动 `.bg` 单个合成层（`translate3d` + `will-change: transform`）；Header 类名只在状态变化时切换。
- 移除旧版汉堡菜单与滚动高亮逻辑。

## 2026-12-31 — 两条理念命名、官网中英双语、重写文案与增强动效（本地预览版，未推送）

- 两条核心理念正式命名并在首屏用大字呈现：**理念一「万端归己」OwnTerm**——大字「万端 / 归己」，副题「所有终端都是入口：手机 · PC · 眼镜 · 耳机 · 手链 · 手表 · 车机 · 音箱……」；多个终端归向一个自己的个人助手（个人终端 + 自部署云），再由这个助手调用多个 MCP 能力。**理念二「万源归录」OneRecord**——大字「万源 / 归录」，副题「所有能力服务端来登记备案」；多个能力服务端汇成一份公开记录（能力登记台），只记录、不排序。
- 首屏轮播改为上述两条理念（理念一在前）；移除「向下滚动」提示与理念名胶囊标签。全站中文文案重写，突出「自己的个人助手」「能力服务端来登记备案」「登记台只记录不排序」「自己实现、不以外部接入或用户量为前提」。
- 国际化：顶栏新增 `中 / EN` 切换（`localStorage` 记忆），`assets/i18n.js` 提供 160+ 键双语字典；标题、`meta`、首屏理念、全部卡片与页脚可切换；英文界面适配字号并隐藏重复徽标/中文跑马灯词。
- 顶栏：只要滚动超过 20px 即保持玻璃态背景（不再只在向上滚动时出现），回到页顶才透明。
- 动效增强：首屏两行大字符逐字上浮（第二行逐字渐变）、副题 Timeline 入场、切换逐字重播；`h2` 逐字渐显加强（0.7em / stagger 22ms）；背景随滚动产生视差（夜空/星群 ×0.08、太阳 ×-0.085、设备群斜向漂移）；星点闪烁、设备漂浮、太阳光线绘制保持。
- 新增内联 favicon；`docs/plans/WEBSITE-PLAN.md` 同步更新。

## 2026-12-31 — 首屏精简为两个核心观念轮播；接入 anime.js 动效

- 首屏大字符轮播只保留**两个核心观念**：① **能力服务端 / 来登记备案**——所有能力服务端把能力提交到能力登记台（签名能力清单、注册与备案、可回源验证），登记台只记录、验证与中性检索、不排序；② **个人终端 / 自有云助手**——个人终端 + 自己部署的云服务（开源 harness）＝ 自己的个人助手，不依赖大厂的助手，可使用登记台里的全部能力。
- 本地内置 **anime.js v5.1.0**（MIT，`assets/vendor/anime.umd.min.js` + `LICENSE-animejs.txt`，不走外部 CDN），按 animejs.com 的能力实现对应动效：
  - Timeline 入场序列；轮播切换淡出/上浮/去模糊；
  - Text split 逐字上浮（区块 h2）；Text scramble 编号乱码落定（00–05）；
  - SVG draw 绘制太阳 24 道光线；星点错峰闪烁循环；设备群轻微漂浮；`.reveal` 卡片错开渐显。
- `prefers-reduced-motion` 或无 IntersectionObserver 时全部跳过，内容静态可见；新增 `<noscript>` 兜底。同步 `docs/plans/WEBSITE-PLAN.md`。

## 2026-12-31 — 亮色配色 v4（白灰 + 土黄金黄强调 + 多色点缀）与署名统一为「人福」

- 主色改为白与灰（页面底 `#F7F7F8`、卡片 `#FFFFFF`、墨色文字）；强调色改为土黄 `#8F6210` 与金黄 `#C99A2E` / `#E2B33C`；绿、蓝、砖红、紫作小面积点缀。
- 首屏「都是入口」改为土黄→金黄渐变字；背景色晕改为金黄 / 蓝 / 绿；上滚玻璃顶栏改为半透明白色。
- 首屏大字符改为循环轮播（所有终端 / 都是入口 → 个人助手 / 是核心 → 能力登记台 / 只记录不排序），带圆点切换与悬停暂停；`prefers-reduced-motion` 下不自动轮播。
- 背景场景改为内联 SVG（固定铺满视口）：左下角一堆低透明柔焦的电子设备（PC 显示器、智能手表、眼镜、智能方块、戒指、手机、耳机），中间一轮带晕眩感的太阳（柔焦金色核心 + 光晕 + 缓慢旋转的虚线光环与光芒），右上角一片**深蓝色夜空**（深蓝渐变夜空 + 星云 + 86 颗白/暖金/淡蓝星点、7 枚星芒与星座连线），叠加轻颗粒；正文始终位于背景之上。
- 各区块新增 `.sec-key` 大字要点句，强化重点。
- 全仓库署名与提交作者统一为 **人福（huizixin） <zixin_hui@163.com>**，DCO 与 `scripts/setup-git-identity.sh` 同步；既有提交作者与提交信息由 filter-branch 重写为 人福（仅改本仓库，不改全局配置）。
- 更新 `docs/plans/WEBSITE-PLAN.md` 配色说明。

## 2026-12-31 — 亮色官网 v3、取消外部服务方门槛（RENFU-00 v1.5）、目录结构化

- 官网重做为**亮色编辑风**（`assets/styles.css` v3）：暖纸底、墨色衬线大标题、单一朱红强调色、纸面卡片与低透明度投影；顶栏静止透明、向上滚动出现玻璃态背景。
- 路线图与目标区移除「首家真实票务服务方 / M2 关键门」；改为「推进方式：由提出者自行实现参考实现，不依赖外部服务方接入，不以是否有人使用为前提」。
- 新增 `docs/vision/RENFU-00-vision-naming-v1.5.md` 与 `docs/rfcs/0006-self-implementation-no-gate.md`：试金石保留为生态长期观察，不再是门禁；同步 README、AGENTS.md、IMPLEMENTATION-PLAN。
- 目录结构化：`docs/` 拆分为 `vision/`（当前版）与 `vision/versions/`（v1.0～v1.4 归档）、`plans/`、`governance/`、`rfcs/`；预留 `specs/`、`packages/`、`examples/` 说明文件；全仓库链接与 CI 检查同步更新。

## 2026-12-31 — 官网：整体提亮、上滚玻璃顶栏、架构改为 多用户端 → 服务端 → MCP 能力

- 配色整体提亮：深空底 `#0C1528` / `#142240`、顶部辉光 `#2A4270`、正文 `#F5F9FF`、次要文字 `#C8D4E8`，极光透明度增强。
- 顶栏静止透明；向上滚动时出现玻璃态背景，回到顶部或向下滚动时恢复透明。
- 架构全景改为「多用户端 → 服务端 → MCP 能力」三段流程图；能力登记台保留为独立的「不是个人助手的延伸」卡片。
- 同步 README、AGENTS.md、docs/plans/WEBSITE-PLAN.md。

## 2026-12-31 — 子项目智能体分工：每个子项目一个负责智能体，各自改动各自提交

- 新增 `docs/governance/AGENT-OWNERSHIP.md`：八域（P0～P7）各对应一个负责智能体（`agent:axis` / `agent:sol` / `agent:mercury` / `agent:luna` / `agent:mars` / `agent:venus` / `agent:jupiter` / `agent:saturn`），治理、文档与官网由 `agent:governance` 负责。
- 规则写入 `AGENTS.md`：身份属于仓库、不属于平台或会话，换平台后沿用同一分工；每个智能体只改自己负责的路径，以 `Agent: agent:<domain>` trailer 单独提交；跨域需求走 Issue/RFC。
- 同步 README、GOVERNANCE.md、docs/INDEX.md、docs/plans/IMPLEMENTATION-PLAN.md、官网「规则与接手」卡片；CI 增加子项目智能体各自提交校验与 `docs/governance/AGENT-OWNERSHIP.md` 必备文件检查。

## 2026-12-31 — 官网极简大字符首屏与架构全景；RENFU-00 v1.4（登记台独立）

- 官网首屏改为极简大字符场景「所有终端 / 都是入口」，其余内容随滚动渐显；新增「00 / 架构全景」区块：所有设备端入口 → 个人助手核心 → 云端 harness；**能力登记台为独立主线产品，不是个人助手的延伸**；服务方能力端点自发布签名清单。
- 顶栏改为完全透明、与页面背景一致，不再有单独的黑色背景层。
- 新增 `docs/vision/versions/RENFU-00-vision-naming-v1.4.md` 与 `docs/rfcs/0005-registry-independent-product.md`：明确中性登记台是独立主线产品，非个人助手延伸或附属模块；同步 README、AGENTS.md、INDEX、WEBSITE-PLAN。
- v1.0 冻结正文与 SHA-256 保持不变，v1.1～v1.3 留档。

## 2026-12-31 — RENFU-00 v1.3：开源作为数据隐私前提

- 新增 `docs/vision/versions/RENFU-00-vision-naming-v1.3.md`：一、理念增加「4. 为什么开源是必须的」——助手处理最敏感完整数据，闭源云端无法验证；云端编排框架与模型应开源可审计、可自部署、可替换，示例为 opencode harness + DeepSeek（示例而非绑定）。
- 同步 README、官网（新增「为什么开源是必须的」区块）、`AGENTS.md`、`docs/INDEX.md`、`docs/plans/IMPLEMENTATION-PLAN.md`、`docs/plans/WEBSITE-PLAN.md`；新增 `docs/rfcs/0004-open-source-as-privacy-precondition.md`。
- v1.0 冻结正文与 SHA-256 保持不变，v1.1、v1.2 留档。

## 2026-12-31 — 官网视觉升级：深空玻璃态

- 官网改为未来感视觉：深空底色、冷色极光与中性节点网络背景、大字符排版、玻璃态面板；保持纯静态、零构建、零外部字体与 CDN。
- 内容不变：仍覆盖理念、四条原则、四层目标与试金石、八域（统一标注「待具体实现」）、S0～S7 路线图、参与与署名；锚点、署名与许可链接保持一致。
- 无障碍：WCAG AA 对比度、键盘可达、移动端单列；`prefers-reduced-motion` 下关闭全部动效。
- `docs/plans/WEBSITE-PLAN.md` 同步更新视觉设计方向。

## 2026-12-31 — S0 文档治理与官网基线

- 落盘冻结权威文档 `docs/vision/versions/RENFU-00-vision-naming-v1.0.md`（人福·仁福 RENFU v1.0，SHA-256 `aa5b1d4e1e49aa2797b4fb01ee71b9148891760597f2c00cc9a5ac42bfd6f684`）。
- 建立项目级智能体规则 `AGENTS.md` 与文档体系 `docs/INDEX.md`、`docs/plans/IMPLEMENTATION-PLAN.md`、`docs/plans/GIT-AND-LICENSE-STANDARD.md`、`docs/plans/WEBSITE-PLAN.md`、`docs/rfcs/`。
- 确定分层许可：文档 `CC BY-SA 4.0`、代码 `BSL 1.1`（Change License `Apache-2.0`），署名人福（huizixin），见 `LICENSE`、`LICENSE-DOCS`、`NOTICE`。
- 建立单仓 Git 与 CI 门禁规范、RFC 与维护权交接机制、`scripts/setup-git-identity.sh`。
- 上线静态官网（理念、目标、八域目标/功能/大体规划，统一标注「待具体实现」）与 GitHub Pages 配置。
