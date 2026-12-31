# packages/ — 八域实现包

本目录预留给八域的实现包，包命名空间 `@renfu/*`。每个子项目由对应智能体负责，各自改动、各自提交（`Agent: agent:<domain>`）。

| 目录 | 包名 | 子项目 | 负责智能体 | 归属 |
|---|---|---|---|---|
| `packages/axis/` | `@renfu/axis` | P0 枢·协议治理 Axis | `agent:axis` | 独立规范层（校验器与 conformance 运行时） |
| `packages/sol/` | `@renfu/sol` | P1 明·中性登记台 Sol | `agent:sol` | 独立主线产品：登记平台（不是个人助手的延伸） |
| `packages/mercury/` | `@renfu/mercury` | P2 桥·服务接入套件 Mercury | `agent:mercury` | 支撑套件 |
| `packages/luna/` | `@renfu/luna` | P3 守·端侧网关 Luna | `agent:luna` | 个人助手模块 |
| `packages/mars/` | `@renfu/mars` | P4 思·云侧运行时 Mars | `agent:mars` | 个人助手模块 |
| `packages/venus/` | `@renfu/venus` | P5 契·身份支付审计 Venus | `agent:venus` | 个人助手横切模块 |
| `packages/jupiter/` | `@renfu/jupiter` | P6 形·硬件参考入口 Jupiter | `agent:jupiter` | 文档 + 模拟器 |
| `packages/saturn/` | `@renfu/saturn` | P7 联·联邦镜像 Saturn | `agent:saturn` | 登记平台后置模块 |

- 提交规则：Conventional Commits `type(<domain>): subject` + `Agent: agent:<domain>` + DCO（`git commit -s`）；不混改多个子项目。
- 依赖方向：实现包只依赖已发布规范版本，不得反向修改 `specs/axis/**`；`packages/sol/**` 不得批准规范变更。
- 边界红线：遵循 [`../AGENTS.md`](../AGENTS.md) 四条不可妥协原则与决策检验清单；测试只用合成数据，不提交密钥或真实用户数据。
- 许可：代码适用 `BSL 1.1`（[`../LICENSE`](../LICENSE)）；文档适用 `CC BY-SA 4.0`（[`../LICENSE-DOCS`](../LICENSE-DOCS)）。

当前状态：**待具体实现（S1 起）**。
