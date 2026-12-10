# electron-release-kit-demo

[English](./README.md)

[`electron-release-kit`](https://github.com/PZRvm/electron-release-kit) 的官方演示应用。这是一个约 80 行代码、无打包器的最小 Electron 应用，只为在 30 秒内证明一件事：无签名的 macOS 应用（ad-hoc 签名，无需 Apple 开发者证书）也能通过官方 Sparkle 框架与 EdDSA 验签实现自动更新。

## 30 秒体验

1. 前往 [Releases（`v1.0.0`）](https://github.com/PZRvm/electron-release-kit-demo/releases/tag/v1.0.0) 下载 `v1.0.0` 的 DMG。
2. 首次打开应用，按任一方式通过 Gatekeeper 放行：
   - 右键点击应用，选择 **打开**；或
   - 打开 **系统设置 → 隐私与安全性**，点击 **仍要打开**。
3. 点击窗口中的 **Check for Updates** 按钮（或在菜单栏选择 **帮助 → 检查更新**）。
4. 弹出 Sparkle 原生更新窗口，下载 `v1.0.1`、EdDSA 验签通过后自动重启应用。
5. 重启后，窗口中会显示新的版本号（`v1.0.1`）。

## 工作原理

向 `main` 合并 PR 时，会触发由 `electron-release-kit` 提供的 GitHub Actions 可复用工作流（版本钉在 `@v1.6.2`）：并行打包 `mac-arm64` 与 `mac-x64` 的 `dmg` 和 `zip`、生成 appcast、逐项校验并原子发布。本仓库的 `.github/workflows/release.yml` 只有十几行调用代码。

文件结构：

- `src/main.js` — 调用 `electron-release-kit/main` 的 `initSparkle()`。
- `index.html` — 版本号展示 + 一个检查更新按钮。
- `.github/workflows/release.yml` — 工作流入口，调用可复用发布工作流。
- `changelogs/` — 每个版本的发布说明。
- `release-kit.config.json` — 只声明发布目标。

## Release 产物

[Releases](https://github.com/PZRvm/electron-release-kit-demo/releases) 页面每次发布包含：每个架构的 `dmg` + `zip`、`appcast-arm64.xml`、`appcast-x64.xml`、`SHA256SUMS.txt`。

## 安全边界

- **EdDSA 验签保护的是更新通道**：下载的更新包会先对照仓库公钥验签，通过后才安装。
- **Gatekeeper 管辖的是首次安装**：应用 ad-hoc 签名且未经 Apple 公证，首次打开需要手动放行。
- **之后免手动**：首次安装是唯一需要手动的一步，后续版本经更新源无缝升级。

## 用作模板

本仓库已设为 GitHub Template 仓库。点击 **Use this template** 以此为起点创建自己的 Electron 应用；完整配置说明见主仓库 [`electron-release-kit`](https://github.com/PZRvm/electron-release-kit)。

## 相关链接

- 主仓库：https://github.com/PZRvm/electron-release-kit
- npm 包：https://www.npmjs.com/package/electron-release-kit
- 演示仓库 Releases：https://github.com/PZRvm/electron-release-kit-demo/releases
