# intent：好内容产品落地页（/landing/content/，落地页平台能力首发）

- **id**：20261128-feature-content-landing
- **project**：AppDoc
- **type**：feature
- **source**：content-dong 2026-11-28 落地页风格稿三选一，咕咚拍板风格 B（清爽产品风）+ 方案① public 直挂 + 暂不接统计；追加要求「结合 navbar 路由，让其他 App 也能低成本嵌入」
- **status**：accepted
- **date**：2026-11-28

## 问题是什么

好内容没有产品主页：蒲公英链接裸奔，公众号/群聊分享没有带截图的可信落地页；`/content/` 文档首页是说明文档，不适合当营销入口。且落地页要做成**平台能力**而非一次性 hack——后续任何 App 都能低成本挂自己的主页。

## 方案（落地页 = 平台能力，一次注册三处入口）

1. **独立命名空间**：`docs/.vuepress/public/landing/<app>/index.html` → URL `app.gudong.site/landing/<app>/`，与 VuePress 文档路由分流，营销页零框架耦合
2. **apps.yml 注册**：App 加 `landing: /landing/<app>/`（产品主页 URL）+ `nav_link: /landing/<app>/`（navbar 下拉直达产品主页，覆盖 doc）
3. **生成脚本接线**：`generate_apps_json.py` 首页卡片主链接改 `landing || doc`（有主页进主页，没有维持文档，向后兼容）；navbar icon 按 href 匹配自动跟随
4. **互跳**：landing 页导航加「使用文档 → /<app>/」；`docs/<app>/readme.md` 顶部加产品主页入口卡
5. **模板沉淀**：风格稿模板源在 content-dong `web/landing/style-b.html`，新 App 复制改文案换图

## 成功标准

- [ ] `docs/.vuepress/public/landing/content/index.html` + assets 落地，URL = `app.gudong.site/landing/content/`
- [ ] 内容含：Hero（主标语 + 蒲公英下载）→ 收藏 vs 存档痛点 → 三卖点 → AI 划线解读 → PC/手机双端 → 对比表 → 免费/PRO 价格；截图用公众号实拍图（PC 版来自 2026-11-27 周报）
- [ ] apps.yml 加 `landing`/`nav_link`；navbar「好内容」指向产品主页；首页「好内容」卡片主链接进产品主页；下载页卡片与 apps.json 不受破坏
- [ ] `docs/content/readme.md` 顶部加产品主页入口；landing 页内有「使用文档」回跳
- [ ] 本地 `npm run docs:build` 通过，`/landing/content/` 产物存在

## 不做什么

- 不接 PV/UV 上报（咕咚拍板暂不接，用平台访问分析顶）
- 不动 sidebar（文档侧栏结构不变）
- 不做独立域名与 `_redirects`（后续再说）
- 手机截图暂用公众号实拍（带状态栏），换干净测试包截图另起任务

## 约束

- 遵守 AppDoc AGENTS.md：docs/ 是公网站点，只进对外内容；默认本地 commit 不 push，上线由咕咚决定
- 价格/免费额度事实对齐 AppDoc/docs/content（免费 50 篇、PRO 买断）；下载只用蒲公英主页链接 `pgyer.com/content`

## 结果回填（完成后由 AI 填，咕咚核）

- **commit**：c449184（main 本地，未 push）
- **验证证据**：`npm run docs:build` 通过（267 页）；`dist/landing/content/index.html` 与 assets 就位；本地预览确认落地页正常渲染、`/content/` 页 navbar 下拉「好内容」与 readme 入口卡均指向 `/landing/content/`
- **结论**：done（未 push，上线由咕咚决定；push main 后 GitHub Actions 自动部署）
- **备注**：commit 一并带入工作区既有修正（量咚咚/图咚咚图标包名、下载咚改名、config sidebar 增补），AGENTS.md 重写/devdocs/imagetools 为独立工作流未纳入

## 变更记录

- **2026-11-28 下载区平台感知**（咕咚：PC 内测 v0.2.51 发布，主页要能直接下桌面端/手机端）：Hero 改三平台按钮（Android 蒲公英 / Windows / macOS zip 直链），JS 按 UA 高亮当前平台为主按钮，导航「下载」跟随变「下载 PC 版」；徽标加内测版本号；footer 补三平台链接与安装提示（SmartScreen / 右键打开）。PC zip 直链写死 v0.2.51，PC 发新版需同步更新（后续可在服务器做 latest 稳定链）。

