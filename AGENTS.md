# AGENTS.md — 人福·仁福 RENFU 项目级智能体规则

> 本文件是本项目所有智能体（OpenCode、Claude Code、Codex 及其他）的**唯一规则入口**。
> 规则只存放于本仓库，不写入任何全局配置或工具私有记忆；进入本目录工作的智能体须先通读本文件。

## 1. 项目一句话定位

**人福·仁福 RENFU — Open Agent Service Network**：不是「万能助手」，而是一套开放、可审计、可替换的 Agent 服务基础设施。所有数字交互都可以从个人助手发起；服务方以能力端点存在；登记平台只记录和中性检索；端侧持有密钥、社交关系、内容偏好和审批；云侧负责智能；支付、审计、争议独立处理；平台开源、可联邦、可镜像、用户可迁移。

**「所有」是发起范围，不是自动执行范围。**

**两条核心理念**：**「万端归己」OwnTerm**（所有终端都是入口；个人终端 + 自部署云服务 = 自己的个人助手，不依赖大厂）与 **「万源归录」OneRecord**（N 个能力服务端来登记备案 → 1 份公开记录；能力登记台只记录、验证、中性检索，不排序）。

**架构全景（官网与 README 同步体现）**：个人助手整体架构为 **n 多用户端 → 服务端 → n MCP 能力**：所有设备用户端都是入口（App、PC 客户端、网页、平板、手表、眼镜、耳机、手链、车机、音箱及其他硬件，其他硬件按接入实现规范接入；P3 Luna + P6 Jupiter）；服务端统一编排（云端 harness，P4 Mars；开源可审计、可替换，示例 opencode harness + DeepSeek；P5 Venus 支付审计）；下游接入 n 个 MCP 能力（服务方能力端点，P2 Mercury）。**能力登记台是单独的一条主线产品（P1 Sol / P0 Axis），不是个人助手的延伸、附属模块或内部组件**：独立建设、独立部署、独立版本，只记录、验证、中性检索，不排序；个人助手只在用户策略下查询登记台并回源调用 MCP 能力。

**定位**：本项目的理念、目标、八域与路线是提出者人福（huizixin）的**个人想法与对未来的想象**，不是确定性预言、行业结论或对所有人的约束；四条原则是本项目采纳的设计约束而非外部强制要求。智能体应据此表述，不得将其写成既成事实，并欢迎任何人基于这些想法与已有代码继续修正、补充与实现。

## 2. 四条不可妥协原则

1. **服务方自发布，平台只记录**：平台不是裁判，不排序、不卖默认调用位、不做黑箱封禁；排序交给 AI 端与用户策略。
2. **用户数据不落登记平台**：不记录原始语音、精确位置、联系人、社交图谱、聊天内容、观看历史、支付凭证明文、交易全文。
3. **高风险动作必须人工确认**：查询可自动；锁座需确认；支付需生物识别；发消息、设备控制、使用社交关系均须可确认、可撤回、可审计。
4. **可联邦、可镜像、用户可迁移**：多实例、索引镜像、透明日志、切换默认索引、偏好导出必须从第一天就是原则。开源解决「代码不黑箱」，不自动解决「运营不黑箱」。

**第一块试金石（生态长期观察，不是项目门槛）**：服务方是否愿意在无平台强制的情况下发布签名能力清单。**本项目不将其作为推进前置条件**：由提出者自行实现参考实现与自发布的签名能力清单示例，不依赖真实票务服务方或外部服务方接入，也不以是否有人使用为前提。

**为什么开源是必须的（数据隐私前提）**：助手会接触用户最敏感、最完整的数据，闭源云端无法被审计，「相信某家公司」不能成为隐私保障；云端运行的编排框架与模型都应开源可审计、可自部署、可替换。可参考示例是云端运行开源的 opencode harness 与开源的 DeepSeek 模型——**仅为示例而非绑定**，不得写死任何供应商、模型或调用协议。

## 3. 决策检验清单（改任何设计、文档或代码前逐条过）

- 是否让 Sol 获得了排序、竞价、默认调用位或黑箱封禁能力？若有，违反原则 1。
- 是否把用户原始语音 / 精确位置 / 联系人 / 社交图谱 / 聊天 / 观看历史 / 支付明文 / 交易全文写入了平台、日志或测试样本？若有，违反原则 2。
- 高风险动作能否在无端侧显式确认（支付还需生物识别）的情况下执行？若能，违反原则 3。
- 用户能否切换默认索引、导出偏好、镜像或自部署？若不能，违反原则 4。
- 规范是否独立于平台实现？服务方能否不依赖 Sol 运行时发布服务？
- 是否写死了特定模型、云、硬件或调用协议？是否把 Web3/链上当成必需依赖？
- 这个改动是否降低服务方自愿发布签名能力清单的成本（试金石）？

## 4. 八域速查与命名禁则

| 编号 | 中文名 | 英文代号 | 目录 / 包名 | 归属 |
|---|---|---|---|---|
| P0 | 枢·协议治理 | Axis | `specs/axis/`、`packages/axis/`（`@renfu/axis`） | 独立规范层 |
| P1 | 明·中性登记台 | Sol | `packages/sol/`（`@renfu/sol`） | 主线产品：登记平台 |
| P2 | 桥·服务接入套件 | Mercury | `packages/mercury/`（`@renfu/mercury`） | 支撑套件 |
| P3 | 守·端侧网关 | Luna | `packages/luna/`（`@renfu/luna`） | 个人助手模块 |
| P4 | 思·云侧运行时 | Mars | `packages/mars/`（`@renfu/mars`） | 个人助手模块 |
| P5 | 契·身份支付审计 | Venus | `packages/venus/`（`@renfu/venus`） | 个人助手横切模块 |
| P6 | 形·硬件参考入口 | Jupiter | `packages/jupiter/`（`@renfu/jupiter`） | 文档 + 模拟器 |
| P7 | 联·联邦镜像 | Saturn | `packages/saturn/`（`@renfu/saturn`） | 登记平台后置模块 |

**命名规范**：大项目 `RENFU` / 中文「人福·仁福」；仓库前缀 `renfu-`；文档前缀 `RENFU-`；包命名空间 `@renfu/*`。
**禁用**：「七曜周行」「HEPTAD」、`Genesis`、`SevenDays`、`God`、五行元素直译代号、`Registry` 或 `Bot` 单独作大项目名。

### 4.1 子项目对应智能体（跨平台必须记住）

**八域每一个子项目都有对应的智能体负责；不论换到哪个平台、哪个会话、哪个模型，进入本仓库的智能体都按本表认领身份，各自改动、各自提交。** 完整规则见 [`docs/governance/AGENT-OWNERSHIP.md`](docs/governance/AGENT-OWNERSHIP.md)。

| 子项目 | 负责智能体 | 智能体标识 | 负责路径 |
|---|---|---|---|
| P0 枢·协议治理 Axis | 枢 Axis 智能体 | `agent:axis` | `specs/axis/**`、`packages/axis/**` |
| P1 明·中性登记台 Sol（独立主线产品） | 明 Sol 智能体 | `agent:sol` | `packages/sol/**` |
| P2 桥·服务接入套件 Mercury | 桥 Mercury 智能体 | `agent:mercury` | `packages/mercury/**` |
| P3 守·端侧网关 Luna | 守 Luna 智能体 | `agent:luna` | `packages/luna/**` |
| P4 思·云侧运行时 Mars | 思 Mars 智能体 | `agent:mars` | `packages/mars/**` |
| P5 契·身份支付审计 Venus | 契 Venus 智能体 | `agent:venus` | `packages/venus/**` |
| P6 形·硬件参考入口 Jupiter | 形 Jupiter 智能体 | `agent:jupiter` | `packages/jupiter/**` |
| P7 联·联邦镜像 Saturn | 联 Saturn 智能体 | `agent:saturn` | `packages/saturn/**` |
| 治理、文档与官网（横切） | 治理协调智能体 | `agent:governance` | `docs/**`、`index.html`、`assets/**`、`scripts/**`、`.github/**`、根目录治理文件 |

- 身份属于仓库（`agent:<domain>`），不属于平台或会话；换平台后接手的智能体沿用同一身份与规则。
- 每个智能体只改自己负责的路径，并以自己的标识单独提交（`Agent: agent:<domain>` trailer + scope 对齐）；不混改、不夹带其他子项目改动。
- 跨域需求开 Issue / RFC 并标注目标智能体（如 `agent:mars`），由对应智能体实施，不越界改对方文件。

## 5. 开工必读顺序

1. 本文件 `AGENTS.md`
2. `docs/vision/RENFU-00-vision-naming-v1.5.md`（当前权威理念与命名；`v1.4`～`v1.0` 留档，v1.0 冻结正文不可改写，修订走 RFC）
3. `docs/INDEX.md`（文档编号与八域状态）与 `docs/governance/AGENT-OWNERSHIP.md`（子项目智能体分工与各自提交规则）
4. 按任务阅读：`docs/plans/GIT-AND-LICENSE-STANDARD.md`、`docs/plans/IMPLEMENTATION-PLAN.md`、`docs/plans/WEBSITE-PLAN.md`、对应 `specs/**` 与 `docs/rfcs/**`

## 6. 工作约定

- **唯一仓库**：`huizixin/renfu`（单仓 Monorepo）。规范目录 `specs/axis/**` 与实现目录 `packages/**` 禁止同一 PR 混改；先规范 PR 定稿打标签，再实现 PR pin 版本跟进。
- **各自改动、各自提交**：每个子项目由对应智能体（`agent:<domain>`）负责；只改自己的路径，单独提交（带 `Agent: agent:<domain>`）；不把多个子项目的改动混在一个提交或 PR 中，不直接修改其他智能体负责的目录；跨域需求走 Issue / RFC 并标注目标智能体。
- **提交身份（所有提交含代码）**：作者统一为 `人福 <zixin_hui@163.com>`；仅 DCO，使用 `git commit -s` 生成 `Signed-off-by: 人福 <zixin_hui@163.com>`；不强制 GPG/SSH 签名（`-S` 可选）。智能体不得以自身名称作为 author，可用 `Co-Authored-By` 辅助标注但不改 author。先运行 `scripts/setup-git-identity.sh`，它只写本仓库本地 `.git/config`（`--local`），**绝不写 `--global`**，也绝不修改任何全局配置。
- **提交信息**：Conventional Commits（`type(scope): subject`），涉及规范/平台行为时附 `Principle: 1|2|3|4|none`、`Spec-Version`、`Refs`。
- **开放贡献**：人人可提 Issue / RFC / PR，无 CLA、仅 DCO；小 PR、分支短生命周期，`main` 受保护。
- **内容红线**：不提交密钥、真实用户数据、精确位置/联系人/聊天样本、支付凭证明文；测试一律用合成数据。
- **许可与署名**：文档 `CC BY-SA 4.0`（署名人福 huizixin）；代码 `BSL 1.1`（4 年后转 Apache-2.0，详见 `LICENSE`）；理念署名「人福·仁福 RENFU 理念由人福（huizixin）提出」；任何人可基于理念与已写代码继续开发。
- **规则变更**：只走 RFC PR 并同步更新 `AGENTS.md` 与相关 `docs/*`，不写进全局规则、对话记忆或工具私有存储。
