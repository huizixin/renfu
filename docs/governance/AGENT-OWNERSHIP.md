# 子项目智能体分工（AGENT OWNERSHIP）

> 本文件是项目级规则，对所有平台的所有智能体生效（OpenCode、Claude Code、Codex 及其他）。
> **无论换到哪个平台、哪个会话、哪个模型，进入本仓库工作的智能体都必须先读 `AGENTS.md` 与本文件，并记住：八域每一个子项目都有对应的智能体负责，各自改动、各自提交。**

## 1. 原则

1. **一个子项目，一个对应智能体**：八域（P0～P7）各有且只有一个负责智能体；治理与官网文档由「治理协调智能体」负责。
2. **身份属于仓库，不属于平台**：智能体身份用仓库内固定标识 `agent:<domain>` 表示，不依赖某个平台、会话、模型或本地记忆。换平台后接手的智能体沿用同一标识与同一规则。
3. **各自改动各自提交**：每个智能体只修改自己负责的路径，并以自己的标识单独提交（独立 commit / PR）；不把多个子项目的改动混在同一提交或 PR 里。
4. **跨域走提案，不动别人的文件**：需要其他子项目配合时，在对应仓库开 Issue / RFC，标注目标智能体（如 `agent:mars`），由该子项目的负责智能体实施；不直接改对方目录。
5. **公共规则优先**：所有智能体仍须遵守 [`../AGENTS.md`](../../AGENTS.md)、[`../GOVERNANCE.md`](../../GOVERNANCE.md)、[`GIT-AND-LICENSE-STANDARD.md`](../plans/GIT-AND-LICENSE-STANDARD.md) 与 `RENFU-00` 权威文档。

## 2. 八域对应智能体

| 子项目 | 代号 | 负责智能体 | 智能体标识 | 负责路径 | 提交 scope |
|---|---|---|---|---|---|
| P0 枢·协议治理 | Axis | 枢 Axis 智能体 | `agent:axis` | `specs/axis/**`、`packages/axis/**` | `axis` |
| P1 明·中性登记台（独立主线产品） | Sol | 明 Sol 智能体 | `agent:sol` | `packages/sol/**` | `sol` |
| P2 桥·服务接入套件 | Mercury | 桥 Mercury 智能体 | `agent:mercury` | `packages/mercury/**` | `mercury` |
| P3 守·端侧网关 | Luna | 守 Luna 智能体 | `agent:luna` | `packages/luna/**` | `luna` |
| P4 思·云侧运行时 | Mars | 思 Mars 智能体 | `agent:mars` | `packages/mars/**` | `mars` |
| P5 契·身份支付审计 | Venus | 契 Venus 智能体 | `agent:venus` | `packages/venus/**` | `venus` |
| P6 形·硬件参考入口 | Jupiter | 形 Jupiter 智能体 | `agent:jupiter` | `packages/jupiter/**` | `jupiter` |
| P7 联·联邦镜像 | Saturn | 联 Saturn 智能体 | `agent:saturn` | `packages/saturn/**` | `saturn` |
| 治理、文档与官网（横切） | Governance | 治理协调智能体 | `agent:governance` | `docs/**`、`index.html`、`assets/**`、`scripts/**`、`.github/**`、根目录治理文件 | `governance` / `docs` / `site` |

> 说明：能力登记台（Sol）由 `agent:sol` 独立负责，**不属于个人助手智能体的延伸**；P3～P6 属于个人助手主线但各有独立负责智能体。P0 Axis 规范由 `agent:axis` 负责，实现包不得反向修改规范。

## 3. 提交规范（各自提交）

每个智能体的提交在 Conventional Commits 基础上附加 `Agent:` trailer，作者仍统一为 `人福 <zixin_hui@163.com>` 并使用 `git commit -s`（DCO）：

```
feat(sol): add deterministic capability query without ranking

Principle: 1
Spec-Version: 0.1.0
Agent: agent:sol
Refs: RENFU-03
```

- **一个提交只属于一个智能体/一个子项目**；需要同时改两个子项目时，拆成两个提交或两个 PR，按依赖顺序合入。
- 提交 scope 必须与负责路径一致（见上表）；禁止同一提交混改多个子项目路径。
- 跨域协作：在 Issue/PR 中 `@agent:<domain>` 或写 `Requested-Agent: agent:<domain>`，由对应智能体回复与实施。
- 提交身份、签名、DCO 与分支保护仍按 [`GIT-AND-LICENSE-STANDARD.md`](../plans/GIT-AND-LICENSE-STANDARD.md) 执行（只修改本仓库本地 git 配置，不写全局）。

## 4. 智能体职责边界速查

- `agent:axis`：能力清单 schema、签名、版本、透明日志、争议流程、平台「不做清单」与 conformance 套件。
- `agent:sol`：中性登记台（独立主线产品）：记录、验证、确定性检索、公开日志、风险标记与申诉；不排序、不落用户数据。
- `agent:mercury`：服务接入套件：签名能力清单发布、调用协议适配、回源验证、回执；不依赖 Sol 运行时。
- `agent:luna`：端侧网关：脱敏、密钥保管、联系人/关系解析、内容偏好、审批卡、令牌释放、本地审计、断网降级。
- `agent:mars`：云侧运行时：规划、记忆、多步工具调用、模型替换、提示注入防护、失败回退；不持有支付私钥；云端 harness 开源可审计、可替换。
- `agent:venus`：身份支付审计：身份绑定、一次性令牌、限额、生物识别确认、回执、争议记录。
- `agent:jupiter`：硬件参考入口：开放助手槽位、物理静音、隐私指示、显示确认、断连降级、模拟器；用户可自设云端点。
- `agent:saturn`：联邦镜像：多实例、索引镜像、透明日志同步、切换默认索引、偏好与授权迁移；早期只留接口。
- `agent:governance`：`AGENTS.md`、`docs/**`、官网、治理与 CI、跨域协调；不替代各域的实现职责。

## 5. 换平台时如何接续

任何平台上的智能体进入本仓库后：

1. 先读 `AGENTS.md` → 本文件 → 对应子项目的文档（`docs/INDEX.md`、`specs/axis/**` 等）。
2. 按任务确认自己本次担任的智能体身份（如 `agent:sol`），只改自己负责的路径。
3. 用 `git commit -s` 单独提交，带 `Agent: agent:<domain>`；推送前确认没有夹带其他子项目的改动。
4. 需要其他子项目配合时，开 Issue / RFC 并标注目标智能体，由对方实施，不越界改动。
5. 不把规则写进全局配置或平台私有记忆；规则以本仓库文件为准。
