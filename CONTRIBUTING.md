# 贡献指南

任何人都可以为本仓库提建议与贡献，不需要 CLA，不需要成为维护者。开始之前请先读 [AGENTS.md](AGENTS.md) 与 [RENFU-00 v1.0](docs/vision/versions/RENFU-00-vision-naming-v1.0.md)。

## 参与方式

- **建议与讨论**：开 Issue（使用 `suggestion.yml` 或 `rfc.yml` 模板）。
- **文档与官网改进**：直接提 PR，小步修改，逐条对照 `RENFU-00 v1.0`。
- **规范变更**：先发 RFC PR 到 `docs/rfcs/`，公开评议不少于 7 天，由 Spec Steward 组形成公开结论。
- **代码实现**：先确认对应规范版本已定稿；规范目录 `specs/axis/**` 与实现目录 `packages/**` 不得在同一 PR 中混改。

## 提交身份与提交信息

先运行一次（只写本仓库本地配置，不改全局）：

```sh
sh scripts/setup-git-identity.sh
```

- 所有提交作者统一为 `人福 <zixin_hui@163.com>`；智能体不得以自身名义作为 author。
- 提交必须带 DCO：`git commit -s`，生成 `Signed-off-by: 人福 <zixin_hui@163.com>`。不强制 GPG/SSH 签名（`-S` 可选）。
- 提交信息遵循 Conventional Commits：`type(scope): subject`。
  - `type`：`feat | fix | docs | spec | test | refactor | perf | chore | ci | build | revert | security`
  - `scope`：`governance | axis | sol | mercury | luna | mars | venus | jupiter | saturn | site`
  - 涉及原则或规范时附 footer：`Principle: 1|2|3|4|none`、`Spec-Version: x.y.z`、`Refs: RENFU-00 / RFC-xxxx`。

## PR 自查清单

- [ ] 是否引入排序、竞价、默认调用位或黑箱封禁能力？（原则 1）
- [ ] 是否把用户原始语音、精确位置、联系人、社交图谱、聊天内容、观看历史、支付凭证明文或交易全文写入平台、日志或测试样本？（原则 2）
- [ ] 高风险动作是否仍必须端侧显式确认、支付是否仍需生物识别？（原则 3）
- [ ] 用户是否仍可切换默认索引、导出偏好、镜像或自部署？（原则 4）
- [ ] 是否同时改动了 `specs/axis/**` 与 `packages/**`？（禁止）
- [ ] 是否保留了署名、许可头与 `RENFU-00 v1.0` 冻结正文不变？
- [ ] 测试是否只使用合成数据，无任何密钥或真实用户数据？
- [ ] 是否已完成必要的文档与官网文案同步？

## 内容与许可

文档与理念适用 `CC BY-SA 4.0`（[LICENSE-DOCS](LICENSE-DOCS)），代码适用 `BSL 1.1`（[LICENSE](LICENSE)）。署名「人福·仁福 RENFU 理念由人福（huizixin）提出」，详见 [NOTICE](NOTICE)。
