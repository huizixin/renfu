# 官网设计与上线说明

第一步交付：**静态官网先上线**，用 GitHub Pages 托管；讲清理念、目标、八域目标与功能（统一标注「待具体实现」）及大体规划；具体细节后续交给更强的模型规划。

## 技术与托管

- 纯静态 `HTML + CSS + 极少原生 JS`，零构建、零依赖、零外部 CDN，任何人可直接改文件提 PR。
- GitHub Pages：`Deploy from a branch → main / (root)` + 根目录 `.nojekyll`，自动 HTTPS，地址 `https://huizixin.github.io/renfu/`。
- 文案严格取自冻结的 `RENFU-00 v1.0`，官网只是呈现层；页面代码 BSL 1.1、文案 CC BY-SA 4.0，页脚署名惠子鑫（huizixin）。

## 文件结构

```
renfu/
├── index.html            # 单页锚点：理念 / 目标 / 八域 / 路线图 / 参与
├── assets/styles.css     # 视觉规范（间距刻度、排版、状态标签、响应式）
├── assets/site.js        # 移动导航与当前锚点高亮
├── .nojekyll
└── docs/RENFU-00-vision-naming-v1.0.md
```

## 页面区块顺序

1. Hero / 一句话定位 +「发起范围 ≠ 自动执行范围」；唯一主按钮「阅读理念」。
2. 理念：观察与前提（工作假设，待检验）、真正风险、中间路径、四条不可妥协原则、助手不是所有者、「我们不是什么」。
3. 目标：理念/系统/治理/生态四栏 + 第一块试金石（供给侧）。
4. 八域（P0～P7）：中文名 + 英文代号 + 归属、目标、核心功能、边界/不做清单、大体规划（对应 S1～S7）、统一 `待具体实现` 徽章；前置 RENFU 五词对照。
5. 大体路线图：S0（当前）→ S1 Axis → S2 Mercury 试金石 → S3 Sol → S4 Luna+Venus → S5 Mars+票务闭环 → S6 Jupiter → S7 Saturn（可选 S8），标注 M2 为供给侧关键门。
6. 参与与署名：人人可提 Issue / RFC / PR、无 CLA、仅 DCO、署名与许可说明、维护权交接一句话。
7. 页脚：仓库、RENFU-00、许可与 NOTICE 链接。

## 视觉设计方向

- 气质：中性、克制、编辑式排版，呼应「明」「不排序」「透明」；不做浮夸渐变、霓虹科技感或排名式视觉暗示。
- 刻度：间距 4/8/12/16/24/32/48/64；三档字号（2.25rem / 1.375rem / 1rem）；单一低饱和主色（鼠尾草绿 `#4F6E58`）及其明度派生；暖白底 `#FAFAF8`、炭灰字 `#2C2C2C`，WCAG AA 对比度。
- 语义化 HTML、充足留白、移动端单列、键盘可达、无动画堆砌、无外部字体或 CDN。

## 上线与验收

1. 本地预览 `python3 -m http.server 8000` 检查桌面/移动布局、锚点、链接、对比度。
2. `git commit -s` 提交（作者惠子鑫，提交含 index.html、assets/*、scripts/setup-git-identity.sh、.nojekyll、CI 等代码），推送 `main`。
3. GitHub Settings → Pages → `main / (root)` → Save，访问 `https://huizixin.github.io/renfu/`。
4. 验收：HTTPS 可访问；覆盖四原则、四层目标、试金石、八域（目标/功能/边界/大体规划/`待具体实现`）、S0～S7 路线图、参与与署名；锚点链接有效、无横向溢出、无外部 CDN、无「七曜周行/HEPTAD」残留、署名与许可一致。
