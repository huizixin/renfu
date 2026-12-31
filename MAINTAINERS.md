# 维护者名单与职责边界

## 角色组

| 角色组 | 职责范围 | 当前成员 |
|---|---|---|
| `@renfu/spec-stewards` | `docs/RENFU-00*`、`specs/axis/**` 的规范与权威版本把关；RFC 共识结论 | 惠子鑫（huizixin） |
| `@renfu/maintainers` | `packages/**`、`index.html`、`assets/**`、CI 与治理文件维护 | 惠子鑫（huizixin） |

## 分权边界

- Spec Steward 不单方面修改实现代码以适配规范；Maintainer 不得单方面批准 `specs/axis/**` 或 `docs/RENFU-00*` 变更。
- 规范变更需 ≥ 2 位不同 Spec Steward 批准（当前人数不足时，须先邀请至少 1 位社区独立评审参与公开评议）。
- 所有维护者须遵守 [AGENTS.md](AGENTS.md) 的提交身份、DCO 与决策检验清单。

## 晋升与接任

Contributor 有被合并的 Issue 建议 / RFC / PR → Reviewer → Maintainer → Spec Steward（由现有 Steward 提名 + 公开评议）。主维护者 90 天无响应时按 [GOVERNANCE.md](GOVERNANCE.md) 第 6 节启动维护权移交。

## 利益冲突

参与规范或风险标记评议者，如与相关服务方、硬件厂商或商业许可申请方存在利益关系，须在对应 RFC PR 中公开声明并回避表决。
