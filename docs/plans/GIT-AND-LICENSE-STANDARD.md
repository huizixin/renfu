# 许可、署名与 Git 管理标准

本文件是项目级规则的完整版；所有智能体请先读 [`../AGENTS.md`](../../AGENTS.md)。规则只存放于本仓库，不写入全局配置或私有记忆。

## 1. 许可与署名

依据 OSI《Open Source Definition》第 3 条（必须允许修改与演绎）与第 5 条（不得歧视商业用途）：「不许二改」不是开源，「禁止公司商业化」也不是 OSI 开源。本项目采用成熟标准许可分层实现诉求：

| 层 | 许可 | 落实的诉求 |
|---|---|---|
| 理念与治理文档（`docs/**`、RFC） | **CC BY-SA 4.0**（[`../LICENSE-DOCS`](../../LICENSE-DOCS)），署名**人福（huizixin）** | 任何人可用、翻译、改编、继续写文档，必须署名且改编版沿用同许可 → 防止理念被私有化 |
| 代码与 schema（`packages/**`、`specs/axis/**`、`index.html`、`assets/**`、`scripts/**`） | **BSL 1.1**（[`../LICENSE`](../../LICENSE)），Change License = **Apache-2.0** | 官方条款授予所有人 `copy, modify, create derivative works, redistribute, non-production use` → 别人可基于已写代码继续开发；生产使用按 Additional Use Grant 精确放行 |
| 署名与权威 | [`../NOTICE`](../../NOTICE) + `GOVERNANCE.md` | 「人福·仁福 RENFU 理念由人福（huizixin）提出」；`RENFU-00 v1.0` 冻结并公开 SHA-256，禁止篡改冒充官方 |

**BSL 1.1 Additional Use Grant 要点**：
1. 自然人可为自己非商业目的生产使用，包括部署自己的私有云；
2. 硬件厂商可将个人助手嵌入硬件设备交付，但**必须提供配置项让最终用户把云端接入用户自己选择、自己控制的云服务**，不得强制绑定厂商云；
3. 非营利、教育与科研机构可非商业生产使用；
4. Change Date 前，公司不得把本软件作为托管/代管服务或产品化转售盈利，需另购商业许可；**每个版本**首次公开发布起 4 周年为该版本 Change Date，到期该版本转 Apache-2.0。

**与 RENFU-00「平台开源」的一致性**：v1.0 原文冻结不改；「开源」释义为源码开放、可自部署、可审计、可分叉继续开发、可镜像、用户可迁移；商业生产使用受 BSL 1.1 约束，Change Date 后按 Apache-2.0 完全开放。

**贡献机制**：不设 CLA，仅 DCO（`Signed-off-by`），不强制密码学签名。

## 2. 单仓目录拓扑与规范独立

全部内容在唯一仓库 `huizixin/renfu`：`docs/`、`specs/axis/`、`packages/<domain>/`、`examples/`、`index.html`、`assets/`、`scripts/`、`.github/`。

单仓如何保住「规范独立于平台」：
- **路径所有权**：`/docs/RENFU-00*` 与 `/specs/axis/**` 由 `@renfu/spec-stewards` 审批；`/packages/<domain>/**` 由 `@renfu/maintainers` 审批；两者审批人集合不得完全重合。
- **禁止混合 PR**：CI 校验 diff 路径，同一 PR 同时触碰 `specs/axis/**` 与 `packages/**` 直接拒绝；必须先规范 PR 定稿打 `spec-X.Y.Z` 标签，再实现 PR pin 版本跟进。
- **依赖单向**：实现包只依赖已发布规范版本，不得反向修改规范；CI 检查依赖图无环、无跨包内部路径引用。
- **可提取性**：包边界清晰，随时可用 `git subtree split` / `git filter-repo` 把任一域拆成 `renfu-<domain>` 独立仓，兼容 RENFU-00 的仓库前缀约定。

## 3. 分支模型与提交规范

```
main (唯一长期分支，受保护，始终可发布)
 ├── feat/* | fix/* | docs/* | spec/* | refactor/* | test/* | chore/* | ci/* | security/*
 ├── rfc/NNNN-<slug>   (公开提案与评议)
 ├── release/x.y       (短生命周期发布准备)
 └── hotfix/*          (从 main 切，修复后合并 main 与当前 release/*)
```

- 禁止直推、禁止 force push 公共分支；回滚用 `git revert`；topic ≤ 2 周，PR 尽量 ≤ 400 行；不设长期 `develop`。
- **提交身份（项目级，已确认）**：作者统一 `人福 <zixin_hui@163.com>`；`git commit -s` 生成 `Signed-off-by: 人福 <zixin_hui@163.com>`；不强制 `-S`。`scripts/setup-git-identity.sh` 仅用 `git config --local`，**绝不写 `--global`，绝不改全局配置**。智能体不得以自身名义作 author。
- **Conventional Commits**：`type(scope): subject`，涉及原则/规范时附 `Principle: 1|2|3|4|none`、`Spec-Version`、`Refs`。
- **红线**：不提交密钥、真实用户数据、精确位置/联系人/聊天样本、支付凭证明文；测试用合成数据。

## 4. CI 门禁（四条原则的机器断言）

| 门禁 | 检查内容 |
|---|---|
| 中立性套件 | Sol 无主观排序字段/权重、无竞价与默认调用位接口、无黑箱封禁入口；检索结果确定性可复现 |
| 隐私零落库套件 | 合成敏感样本打请求与日志，断言 Sol 请求/存储/日志/测试快照零命中；白名单外零落库 |
| 审批与授权套件 | 高风险动作无端侧显式确认不得执行；支付必须生物识别；令牌一次性可撤销；提示注入不越权 |
| 联邦可迁移套件 | 索引导出、透明日志同步一致性、切换默认索引、偏好/授权导出导入 |
| 规范一致性 | 实现包运行 `specs/axis` / `@renfu/axis` conformance 套件，校验 pin 的 `Spec-Version` |
| 单仓路径边界 | 同一 PR 禁改 `specs/axis/**` 与 `packages/**`；依赖图无环；`RENFU-00 v1.0` 哈希未变 |
| 许可与署名 | 按路径校验许可头、`NOTICE`、`RENFU-00 v1.0` 哈希、CC BY-SA 是否修改声明；DCO 校验 |
| 硬件云可配置性 | `packages/jupiter/**` 与硬件参考提供「用户自设云端点」契约测试，断言无硬编码厂商云 |
| 工程基线 | lint、类型检查、单测与覆盖率、依赖许可兼容、密钥扫描、SBOM、链接与旧名禁用扫描 |

## 5. 版本、发布与应急

SemVer 2.0，规范与实现独立版本线，实现包精确 pin `Spec-Version`；破坏性规范变更升大版本，旧版至少维护 12 个月。标签：实现 `vX.Y.Z`、规范 `spec-X.Y.Z`、文档基线 `RENFU-00-v1.0`。Release 附变更摘要、合规结果、SBOM。密钥泄露走轮换 → `filter-repo` 清理 → 通知镜像。

## 6. 维护权交接

CODEOWNERS 绑角色组而非个人；主维护者 90 天无响应可发起「维护权移交」RFC，社区共识指定新 Steward；期间任何人可依 BSL 1.1 / CC BY-SA 4.0 自由 fork 继续开发，须保留署名、许可与 v1.0 完整性，上游通过 PR 回流。详见 [`../GOVERNANCE.md`](../../GOVERNANCE.md)。
