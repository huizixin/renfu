# 文档索引与目录结构

本目录存放人福·仁福 RENFU 的项目级规则、权威文档与规划。所有文档适用 `CC BY-SA 4.0`（署名人福 huizixin），规则变更走 RFC PR，不写进全局或私有记忆。

## 仓库目录结构

```
renfu/
├── AGENTS.md                     # 所有智能体通读的唯一规则入口
├── README.md / CHANGELOG.md
├── LICENSE / LICENSE-DOCS / NOTICE
├── CONTRIBUTING.md / GOVERNANCE.md / MAINTAINERS.md / CODE_OF_CONDUCT.md / SECURITY.md
├── index.html / assets/ / .nojekyll   # 官网（GitHub Pages 根目录）
├── scripts/                      # setup-git-identity.sh 等工具脚本
├── .github/                      # CODEOWNERS、Issue/PR 模板、CI 门禁
├── docs/
│   ├── INDEX.md                  # 本文件
│   ├── vision/
│   │   ├── RENFU-00-vision-naming-v1.5.md      # 当前权威版
│   │   └── versions/                           # v1.0～v1.4 历史版本（v1.0 冻结）
│   ├── plans/
│   │   ├── IMPLEMENTATION-PLAN.md              # 路线图 S0～S8、里程碑与风险
│   │   ├── GIT-AND-LICENSE-STANDARD.md         # 许可署名、Git、CI 与交接
│   │   └── WEBSITE-PLAN.md                     # 官网设计与上线说明
│   ├── governance/
│   │   └── AGENT-OWNERSHIP.md                  # 子项目智能体分工与各自提交
│   └── rfcs/                     # RFC 提案（0001 模板起）
├── specs/                        # P0 枢 Axis 规范（S1 起；specs/axis/）
├── packages/                     # 八域实现包 @renfu/*（S1 起）
└── examples/                     # 参考实现与示例场景（S5 起）
```

## RENFU 文档编号

| 编号 | 文档 | 归属 | 状态 |
|---|---|---|---|
| RENFU-00 | [理念、目标、建设内容与命名 v1.5（当前权威版）](vision/RENFU-00-vision-naming-v1.5.md) | 全项目 | **ratified** |
| RENFU-00 | [v1.4 留档](vision/versions/RENFU-00-vision-naming-v1.4.md) | 全项目 | archived（[RFC 0005](rfcs/0005-registry-independent-product.md)） |
| RENFU-00 | [v1.3 留档](vision/versions/RENFU-00-vision-naming-v1.3.md) | 全项目 | archived（[RFC 0004](rfcs/0004-open-source-as-privacy-precondition.md)） |
| RENFU-00 | [v1.2 留档](vision/versions/RENFU-00-vision-naming-v1.2.md) | 全项目 | archived（[RFC 0003](rfcs/0003-personal-vision-framing.md)） |
| RENFU-00 | [v1.1 留档](vision/versions/RENFU-00-vision-naming-v1.1.md) | 全项目 | archived（[RFC 0002](rfcs/0002-soften-core-judgment-wording.md)） |
| RENFU-00 | [v1.0 冻结原文](vision/versions/RENFU-00-vision-naming-v1.0.md) | 全项目 | frozen（哈希见 [NOTICE](../NOTICE)） |
| RENFU-01 | Axis 能力清单 / 签名 / 版本 / 透明日志 / 争议与「不做清单」规范 | P0 独立规范层 | planned |
| RENFU-02 | Mercury 服务接入与回执规范 | P2 支撑套件 | planned |
| RENFU-03 | Sol 登记台 API、数据模型与中性检索契约 | P1 | planned |
| RENFU-04 | Luna / Venus 端侧隐私、审批与支付授权协议 | P3 / P5 | planned |
| RENFU-05 | Mars 运行时与工具调用安全边界 | P4 | planned |
| RENFU-06 | Jupiter 硬件参考入口与隐私指示要求 | P6 | planned |
| RENFU-07 | Saturn 联邦镜像、透明日志同步与偏好迁移 | P7 | planned |

## 治理与规划文档

| 文件 | 用途 |
|---|---|
| [`../AGENTS.md`](../AGENTS.md) | 所有智能体通读的唯一规则入口 |
| [`../README.md`](../README.md) | 项目总入口、理念、目标与八域说明 |
| [`../LICENSE`](../LICENSE) | 代码许可 BSL 1.1（Change License Apache-2.0） |
| [`../LICENSE-DOCS`](../LICENSE-DOCS) | 文档许可 CC BY-SA 4.0 全文 |
| [`../NOTICE`](../NOTICE) | 署名、权威版本哈希、商业使用与硬件接入边界 |
| [plans/IMPLEMENTATION-PLAN.md](plans/IMPLEMENTATION-PLAN.md) | 阶段路线图 S0～S8、依赖、里程碑与风险 |
| [plans/GIT-AND-LICENSE-STANDARD.md](plans/GIT-AND-LICENSE-STANDARD.md) | 许可署名、单仓 Git 管理、CI 门禁与维护权交接 |
| [plans/WEBSITE-PLAN.md](plans/WEBSITE-PLAN.md) | 官网设计、内容结构与 GitHub Pages 上线说明 |
| [governance/AGENT-OWNERSHIP.md](governance/AGENT-OWNERSHIP.md) | 子项目智能体分工与各自改动各自提交规则 |
| [`../GOVERNANCE.md`](../GOVERNANCE.md) | RFC、分权、争议、维护权移交与子项目智能体分工 |
| [`../CONTRIBUTING.md`](../CONTRIBUTING.md) | 贡献方式、提交身份、DCO 与 PR 自查 |
| [rfcs/README.md](rfcs/README.md) | RFC 提案索引与模板 |

## 单仓八域目录映射（全部在 `huizixin/renfu`）

| 编号 | 中文名 | 代号 | 目录 / 包名 | 负责智能体 | 归属 | 状态 |
|---|---|---|---|---|---|---|
| P0 | 枢·协议治理 | Axis | `specs/axis/`、`packages/axis/`（`@renfu/axis`） | `agent:axis` | 独立规范层 | 待具体实现 |
| P1 | 明·中性登记台 | Sol | `packages/sol/`（`@renfu/sol`） | `agent:sol` | 独立主线产品：登记平台 | 待具体实现 |
| P2 | 桥·服务接入套件 | Mercury | `packages/mercury/`（`@renfu/mercury`） | `agent:mercury` | 支撑套件 | 待具体实现 |
| P3 | 守·端侧网关 | Luna | `packages/luna/`（`@renfu/luna`） | `agent:luna` | 个人助手模块 | 待具体实现 |
| P4 | 思·云侧运行时 | Mars | `packages/mars/`（`@renfu/mars`） | `agent:mars` | 个人助手模块 | 待具体实现 |
| P5 | 契·身份支付审计 | Venus | `packages/venus/`（`@renfu/venus`） | `agent:venus` | 个人助手横切模块 | 待具体实现 |
| P6 | 形·硬件参考入口 | Jupiter | `packages/jupiter/`（`@renfu/jupiter`） | `agent:jupiter` | 文档 + 模拟器 | 待具体实现 |
| P7 | 联·联邦镜像 | Saturn | `packages/saturn/`（`@renfu/saturn`） | `agent:saturn` | 登记平台后置模块 | 待具体实现 |

`renfu-` 仓库前缀保留为将来某一域独立发布/拆分时的命名约定（可用 `git subtree split` 或 `git filter-repo` 提取）。
