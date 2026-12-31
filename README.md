# ConfigForge · Studio One

[Live demo](https://samuelnnorto-crypto.github.io/configforge/) · [中文说明](#中文说明)

A small speaker configurator with a custom 3D renderer. Drag the cabinet or focus the canvas and use arrow keys. Inspect the rear panel, try different grille fabrics and remove the strap. Save the current view as a PNG.

The initial orange build costs $249. Switch to Pine, set quantity to two and open **Review quote**. The total should be $538. Download the itemized JSON or print to PDF.

- `scene.js` builds rounded extrusions and circular control geometry, projects model coordinates onto Canvas 2D and shades visible sides. The grille weave uses a face-local transform. No GPU library or external model is required.
- `core.js` calculates integer USD totals for all 60 option combinations. Quantity ranges from 1 to 50. The four suffix digits identify the zero-based choice in each group.
- This illustrative model uses ordered surface drawing and approximate lighting. It has no physical acoustic simulation. The fictional quote excludes tax and shipping.

![Desktop preview](docs/preview.png)

### Run and verify

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Run `node tests/core.mjs` with Node 20 or newer. No install step for the web app. Inputs stay in browser memory and are discarded on refresh.

Independent portfolio study developed and tested with Codex assistance. Inter and IBM Plex Mono are bundled under the OFL. See the license files in `fonts/`.

## 中文说明

[打开在线演示](https://samuelnnorto-crypto.github.io/configforge/)

拖动音箱或用方向键旋转，查看背面接口，修改箱体、网罩、旋钮和提带，导出 PNG。默认配置为 249 美元，选择 Pine 并将数量增至 2 后，报价应为 538 美元。可打印或保存 JSON 明细。

程序将三维几何投影至 Canvas，采用简化光照和表面绘制顺序。测试覆盖 60 种选项组合，支持 1 至 50 件。价格为演示数据，不含税费和运费，不模拟声学性能。

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 [本地页面](http://127.0.0.1:8000/)。使用 Node 20 或更新版本运行 `node tests/core.mjs`。输入仅在浏览器内处理，刷新后清空。个人作品由 Codex 辅助开发和测试。字体许可见 fonts 目录。

