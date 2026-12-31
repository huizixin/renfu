# specs/ — 规范目录

本目录预留给 **P0 枢·协议治理（Axis）** 的独立规范；S1 起在此编写 `RENFU-01`，不外借平台实现。

```
specs/
└── axis/     # 能力清单 schema、签名、版本、透明日志、争议流程、平台「不做清单」与 conformance 套件
```

- 负责智能体：`agent:axis`（见 [`../docs/governance/AGENT-OWNERSHIP.md`](../docs/governance/AGENT-OWNERSHIP.md)）。
- 规范变更须走 RFC，由 `@renfu/spec-stewards` 审批；规范先定稿并打 `spec-X.Y.Z` 标签，实现包再 pin 版本跟进。
- 同一 PR 禁止同时改动 `specs/axis/**` 与 `packages/**`（CI 校验）。
- 规范独立于平台实现：不得引用 Sol 等实现代码；平台是规范的第一个实现，但不能拥有规范。

当前状态：**待具体实现（S1 启动）**。
