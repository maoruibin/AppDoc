# 下载页升级：与首页对齐文案与设计语言

## Context

首页已升级为「我的产品小宇宙」gh-* 设计体系（hero + stats 徽章 + 六大分类分区 + NEW 徽标 + 夜间模式变量），但 `/download.html` 还停留在旧版：

1. **顶部 banner 图严重过期**（gudongapps.jpg 只有 4 款老 App，含已隐藏的「咕咚订阅」和老文案老图标），占首屏还误导访客
2. **文案不同源**：旧口吻「感谢您驻足…」「用代码塑造生活：咕咚同学的数字实验室」，与首页「先为自己做，再交给你」不统一
3. **UI 落后**：18 款平铺无分类、无 NEW 徽标、内联样式硬编码浅色（夜间模式白卡片刺眼）
4. 交流群 QR 区同样硬编码浅色

下载页定位（导航文案「下载地址」）= 用户带着下载意图来的页面，卡片主点击 = 直达蒲公英下载主页，右上角放「文档」次入口——与首页形成镜像（首页文档为主+下载为辅）。

## 改动文件

### 1. `docs/.vuepress/generate_apps_json.py`

- 从 `gen_home_grid()` 提取 hero 生成逻辑为共享函数（参数化：是否带 CTA 按钮、eyebrow 文案），首页/下载页共用，stats 数量自动数 visible
- `gen_download_table()` 改造为 `gen_download_page()`：往 download.md 的 `<!-- APPS_DL_START/END -->` 标记区生成 hero + 按 `HOME_CATEGORIES` 分组的 sections
- 卡片工厂参数化：首页卡片主链接=doc+hover 下载（现状不动）；下载页卡片主链接=download（target=_blank）+ 角上「文档」小按钮（有 doc 才生成，复用 `.gh-dl` 定位样式的新类 `.gh-doc`）
- badge（NEW）在下载页同样输出
- apps.json / 导航栏 / NAV_ICONS 逻辑一律不动

### 2. `docs/download.md`（重写手写区）

- 删 banner 图 + 旧文案两段 + 内联 `<style>` 全部
- 加 frontmatter `title: 下载地址`
- 文案定稿（对齐首页）：
  - eyebrow：`独立开发 · MY LITTLE UNIVERSE`（与首页完全一致）
  - h1：`下载地址`
  - sub：**逐字复用首页**「先为自己做，再交给你。这里的每一款应用，我都在每天使用：没有广告、没有后台，你的数据只留在你的设备上——需要同步时，用的也是你自己的网盘。」
  - stats 徽章：`N 款应用 / 0 广告 / 0 后台 / 100% 本地优先`（脚本生成）
  - 卡片按钮：「下载」，title 提示「蒲公英下载主页」；有文档的 App 卡角「文档」入口
- 交流群区保留（标题+两张 QR 卡），文案不变，样式改用 gh-* 变量适配夜间模式
- 页尾加 gh-footer 同构收尾：slogan「用代码塑造生活」+ 返回首页/联系我链接

### 3. `docs/.vuepress/styles/index.scss`

- 新增下载页少量样式：`.gh-doc`（文档次入口，复制 `.gh-dl` 定位）、下载页卡片 desc 限 2 行 clamp、交流群 QR 卡改 gh 变量
- **不动** `NAV_ICONS_START/END` 标记区（脚本生成）

## 明确不做

- 宽松/紧凑视图切换（下载页单一形态即可，避免复制一套 localStorage 逻辑）
- config.js、apps.json、apps.yml 任何改动
- 不 commit（改完本地预览，等咕咚确认后再说提交）

## 验证

1. `python3 docs/.vuepress/generate_apps_json.py` 重生成（确认 README.md 首页区域零变化）
2. dev server 已在 8080 跑：检查 `/download.html` hero/分类/徽标/夜间模式（切 dark class）/≤640px 触屏下载按钮常显
3. `npm run docs:build` 构建通过
4. 顺手确认首页 `/` 无回归