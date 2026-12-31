# RFC 提案索引

所有人都可以向本目录提交 RFC PR，不需要 CLA，不需要成为维护者。流程见 [`../../GOVERNANCE.md`](../../GOVERNANCE.md)，模板见 [0001-template.md](0001-template.md)。

## 流程摘要

1. 先开 Issue 讨论动机与替代方案。
2. 复制模板为 `NNNN-<slug>.md` 提交 PR（编号递增，如 `0002-axis-manifest-schema.md`）。
3. 公开评议不少于 7 天。
4. 规范与顶层基线变更需 ≥ 2 位不同 Spec Steward 批准并形成公开共识；实现变更由对应 Maintainer 批准。
5. 结论以 PR 记录留痕，落地或归档均公开可查。

## 已提交 RFC

| 编号 | 标题 | 状态 | 关联原则 |
|---|---|---|---|
| 0001 | RFC 模板与提案规范示例 | template | 全部 |
| [0002](0002-soften-core-judgment-wording.md) | 将「核心判断」调整为「观察与前提」 | accepted | 全部（措辞） |
| [0003](0003-personal-vision-framing.md) | 明确整套理念的个人构想定位 | accepted | 全部（定位） |
| [0004](0004-open-source-as-privacy-precondition.md) | 把「开源是数据隐私的前提」写入理念 | accepted | 全部 |
| [0005](0005-registry-independent-product.md) | 明确能力登记台是独立主线产品，不是个人助手的延伸 | accepted | 原则 1 / 4 |
| [0006](0006-self-implementation-no-gate.md) | 取消外部服务方前置门槛：由提出者自行实现参考实现 | accepted | 推进方式 |
