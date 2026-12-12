# Sparrow 麻雀（桌面版）

> macOS / Windows 上的本地 Markdown 阅读器与编辑器。秒开、免费开源、不到 10MB、不需要账号。

Sparrow 是把「渲染」这件小事做好的桌面应用：拖进来、读起来、能顺手改，就够了。不追求功能堆叠，只把每次打开文档的几百毫秒做舒服。

## 它解决什么问题

市面上的 Markdown 编辑器普遍偏重——启动慢、动辄几百 MB、默认塞满工具栏和侧边栏，还要登录账号。而多数时候你只是想**快速看一个 .md 文件**，或者在开会时顺手改两行。

Sparrow 只做这一件事，并且做得很轻。

## 主要特性

### 阅读

- **秒开**：Tauri 2 + Rust 后端，冷启动明显快于 Electron 系编辑器
- **排版讲究**：正文 16px / 行高 1.8，表格、引用、代码块、任务列表都调过
- **代码高亮**：深浅双配色，跟随主题
- **Mermaid 流程图**：按需懒加载，遇到才加载，不拖累启动
- **多标签**：同时开多个文档，重启后接着上次的来
- **文件树**：拖一个文件夹进来就是目录树，右键新建 / 改名 / 删除 / 在 Finder 中显示

### 编辑

- **CodeMirror 6**：几十种语言的语法高亮，`⌘E` 阅读与源码一键切换
- **分栏预览**：左边写右边看，滚动联动
- **自动保存**（默认开启）：停手 1 秒自动落盘，可关闭、可调 0.5 / 1 / 3 秒
- **图床**：粘贴或拖拽图片 → 上传到 S3 兼容存储，或存到本地 assets

### 大 JSON 也顺手

这是我日常用得最多的一块——打开接口返回的几 MB JSON，不用再开外部工具：

- **折叠收起**：JSON 左侧的箭头点一下收起整块，光标移进折叠区会自动展开
- **一键格式化**：`⌘⇧F`，压缩成一行的 JSON 瞬间展开成缩进树。走 Rust 流式实现，6MB 单行约 90ms；大整数、`1.10` 这类写法逐字节保真，不会被改坏
- **按内容识别**：`.txt` 里装的是 JSON 也会认出来
- **按路径查找**：搜关键词，结果带 JSON 路径（如 `items[3].data.user.screen_name`），命中多时按字段聚合，点一下跳过去

### 长文导航

右下角浮动胶囊，滚过一屏才出现。箭头瞬间到顶 / 到底，中间的进度槽点哪跳哪。

## 下载

- **macOS（Apple Silicon）**：[Sparrow_1.0.12_aarch64.dmg](https://github.com/maoruibin/sparrow/releases/latest)
- **macOS（Intel）**：[Sparrow_1.0.12_x64.dmg](https://github.com/maoruibin/sparrow/releases/latest)
- **Windows**：[Sparrow_1.0.12_x64-setup.exe](https://github.com/maoruibin/sparrow/releases/latest)（免管理员）

也可以直接访问 [最新版本发布页](https://github.com/maoruibin/sparrow/releases/latest)。

> macOS 包为 ad-hoc 签名，首次打开如提示「无法验证开发者」，右键 → 打开即可。

## 开源

Sparrow 完全开源，代码在 [github.com/maoruibin/sparrow](https://github.com/maoruibin/sparrow)。

## 手机版

手机上的轻量 Markdown 阅读器，见 [麻雀 MD](/sparrow/)。