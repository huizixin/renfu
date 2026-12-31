# 治理规则

本文件定义人福·仁福 RENFU 的提案、决策、权限分权、争议与维护权交接机制。所有规则为项目级，存放于本仓库，不依赖任何全局或私有记忆。

## 1. 角色

- **Contributor**：任何人，可开 Issue、提 RFC PR、提交改进 PR，无需 CLA，仅 DCO。
- **Reviewer**：参与公开评议与代码评审。
- **Maintainer**（`@renfu/maintainers`）：维护对应的 `packages/*` 目录，评审并合入实现变更。
- **Spec Steward**（`@renfu/spec-stewards`）：维护 `docs/RENFU-00*` 与 `specs/axis/**`，把关规范与权威版本；与实现维护者分权，避免「规则制定者 = 平台运营者」。

名单与职责边界见 [MAINTAINERS.md](MAINTAINERS.md)，按季度复审。

## 2. RFC 流程

1. 先开 Issue 讨论动机与替代方案。
2. 提交 RFC PR 到 `docs/rfcs/`，模板见 [0001-template.md](docs/rfcs/0001-template.md)，须说明与四条原则的关系、兼容性、争议与申诉路径。
3. 公开评议不少于 7 天，征求社区意见。
4. 规范与顶层基线变更需 ≥ 2 位不同 Spec Steward 批准并形成公开共识；实现变更由对应 Maintainer 批准。
5. 结论以公开 PR 记录留痕，落地或归档均公开可查。

## 3. 权威版本与防篡改

- `docs/vision/versions/RENFU-00-vision-naming-v1.0.md` 第一节至第五节为冻结权威正文，SHA-256 见 [NOTICE](NOTICE)。
- 任何增补或修订必须新建版本文件（如 `RENFU-00-vision-naming-v1.1.md`），经 RFC 共识发布；禁止改写 v1.0 或分发修改后的 v1.0 冒充官方。
- 翻译、注释与改编版须标明「非权威改编」及是否修改，并遵守 `CC BY-SA 4.0` 署名与相同方式共享。

## 4. 分支与评审

- 唯一长期分支为受保护的 `main`；禁止直推与 force push，所有变更经 PR，需 CODEOWNERS 审批与必需 CI 检查（含 DCO 校验）；不强制密码学签名提交。
- 短生命周期分支：`feat/*`、`fix/*`、`docs/*`、`spec/*`、`rfc/*`、`release/*`、`hotfix/*`；topic 建议 ≤ 2 周。
- `.github/CODEOWNERS` 按角色组绑定；`/docs/RENFU-00*` 与 `/specs/axis/**` 仅 Spec Steward 可批准；`/docs/rfcs/**` 对所有人开放。
- **禁止混合 PR**：同一 PR 不得同时改动 `specs/axis/**` 与 `packages/**`，必须先定稿规范版本再跟进实现。

## 5. 风险标记、申诉与争议

风险标记、处置与申诉结论均以公开 PR 与透明日志条目留痕，任何镜像实例可选择不采纳；不做黑箱裁决。争议先在 RFC/Issue 公开讨论，仍无法达成共识时由 Spec Steward 组给出书面理由与公开结论。

## 6. 维护权交接（防止因个人技术条件停摆）

- CODEOWNERS 绑定角色组而非个人；任何人可按贡献路径（Contributor → Reviewer → Maintainer → Spec Steward）接手。
- 若主维护者连续 90 天无合并或评议响应，任何 Maintainer 可发起「维护权移交」RFC，公开评议后由社区共识指定新 Steward。
- 期间任何人仍可依 `BSL 1.1` / `CC BY-SA 4.0` 自由 fork 继续开发，须保留署名、许可与 `RENFU-00 v1.0` 完整性，上游通过 PR 回流。
- 商业化限制由许可条款与社区监督执行，不靠技术门禁；四条原则的 CI 门禁由接手维护者共同维护。

## 7. 规则变更

本文件、`AGENTS.md` 与 `docs/*` 的规则变更必须走 RFC PR 并同步更新，不写入全局智能体配置、对话记忆或工具私有目录。

## 8. 子项目智能体分工

- 八域（P0～P7）每个子项目都有对应的负责智能体（`agent:axis`、`agent:sol`、`agent:mercury`、`agent:luna`、`agent:mars`、`agent:venus`、`agent:jupiter`、`agent:saturn`），治理、文档与官网由 `agent:governance` 负责；详见 [`docs/governance/AGENT-OWNERSHIP.md`](docs/governance/AGENT-OWNERSHIP.md)。
- 智能体身份属于仓库、不属于平台、会话或模型：无论换到哪个平台，接手的智能体按同一分工表认领身份并沿用同一规则。
- 各智能体只修改自己负责的路径，各自单独提交（`Agent: agent:<domain>` trailer + scope 对齐）；不混改、不夹带其他子项目改动。
- 跨域需求通过 Issue / RFC 标注目标智能体，由对应智能体实施；出现争议时由 `@renfu/spec-stewards` 公开裁定并留痕。
