# AGENTS.md（AppDoc 文档站）

> 咕咚全系 App 使用文档站（app.gudong.site）：纯内容仓（Markdown + VuePress），无业务代码，改完 push main 即自动上线。App 文档目录清单（25 行明细）见 [`devdocs/code-map.md`](./devdocs/code-map.md)；**docs/ 是部署公网的 VuePress 站点内容，内部笔记严禁混入**。
> 上级规范必读 `../AGENTS.md`（生态总纲：日志/提交/intent/设计规范）+ `../docs/ai-logging-verification.md`。

## 0. 快照

- VuePress 2（rc，以 package.json 为准）+ webpack bundler + 默认主题 + sass；配置集中 `docs/.vuepress/config.js`
- 仓库 `github.com/maoruibin/AppDoc`；线上 https://app.gudong.site 主入口，doc.gudong.site 保留兜底
- Node >= 18（建议 20）；`npm install` 必须加 `--legacy-peer-deps`
- 无测试无 lint，验证 = 本地 `docs:dev` 预览 + 构建通过；内容全部简体中文

## 1. 目录骨架（先查再动手；25 行 App 清单见 devdocs/code-map.md）

```
docs/
├── README.md                    首页（home: true；hero+分类分区 gh-* 由脚本从 apps.yml 生成，APPS_GRID 标记外只有页脚与视图切换脚本）
├── download.md                  ★ 全局下载页；卡片网格由脚本生成，勿手改生成区
├── .vuepress/
│   ├── config.js                ★ 全站配置：navbar（作品集合下拉）/ sidebar（按 App 路径前缀）/ bundler
│   ├── apps.yml                 ★ 全应用元数据唯一源：包名/icon/蒲公英链接/visible/sort
│   ├── generate_apps_json.py    读 apps.yml → public/apps.json + download.md 卡片区
│   ├── client.js                按路径前缀切换导航栏 logo（logoMap）
│   └── public/                  apps.json（生成产物）+ 少量静态资源
├── public/img/                  站内静态图片（引用 /img/...）
├── inbox/                       ★ 最大文档目录（40+ 页：指南/备份/WebDAV/S3/各端同步；inbox/download.md 仅剩跳转 /download 重定向）
├── <app>/                       每个 App 一个目录，URL 路径 = 目录名
└── software/                    非自研软件说明（Obsidian 等）
```

**维护规则**：新增/删除 App 文档目录 → 同步更新 devdocs/code-map.md 清单与本骨架。

## 2. 开发约定

### 元数据唯一源 apps.yml
- 新增 App、改下载链接/icon/显隐：**只改 `apps.yml`**，然后跑生成脚本（`docs:build` 也会自动先跑）
- `download` 字段用蒲公英**主页**链接 `pgyer.com/{shortcut}`（永久不变）；**不用** `pgyer.com/app/install/{key}` 直链——每次上传都会变
- `visible: false` 不进下载页（未上线/隐藏期）；显隐/链接/排序**以 apps.yml 为准**，不抄进本文

### 入口管理（改入口逐项检查）

| 入口 | 文件 | 说明 |
|---|---|---|
| 下载页卡片 | `apps.yml` | 脚本生成，别手改 `download.md` 生成区 |
| 首页卡片 | `docs/README.md` | `generate_apps_json.py` 从 apps.yml 生成（APPS_GRID 标记内）：显隐 visible、分类 category、徽标 badge、排序 sort；宽松/紧凑视图切换存 localStorage |
| 导航「作品集合」下拉 | `apps.yml` → `config.js` | 脚本生成（APPS_NAV 标记内勿手改）：不写 nav 跟随 visible；`nav:true`+`visible:false` 仅导航展示；`nav:false` 导航隐藏；`nav_link` 覆盖导航链接；`apps.json` 只输出 visible |
| sidebar 侧边栏 | `docs/.vuepress/config.js` | 按路径前缀分 App 手写，不参与生成 |

- **隐藏/恢复统一用注释**（HTML `<!-- 已隐藏 ... -->` 或 JS 注释）不删内容；搜「已隐藏」定位所有隐藏点
- 当前临时状态（易变，以 config.js 注释为准）：iOS 审核期间 navbar「下载地址」「购买 PRO」临时注释，过审后恢复

### 写作 SOP（基于代码补文档，不编造）
- 每 App 目标形态 = 核心 5 件套（`readme.md` 介绍 / `guide.md` 快速上手 / `features.md` 功能详解表格 / `qa.md` 8-12 个问答 / `why.md` 缘起）+ 协议 3 件套（`contact.md`+`changelog.md` / `agreement.md` / `private.md`），结构参照 `voice/` 最佳实践；`private.md` 参照 `music/private.md`，公司名统一「北京小茅屋科技有限公司」
- 纯文字不放图片占位符（软著审核和文档站都不需要）；`readme.md` 引用页面必须真实存在防死链；内容以各项目仓库代码（README/AGENTS.md/源码）为准，不凭空写

### 资源
- App 图标存冰封云 S3：`https://gudong.s3.bitiful.net/icon/<名称>`，可加 `?no-wait=on` 加速；部分老图在 `docs/public/img/` 与 jsdelivr CDN

## 3. 常用命令

```bash
npm install --legacy-peer-deps        # 必须 legacy-peer-deps
npm run docs:dev                      # 本地预览 http://localhost:8080
vuepress dev docs --port 5173        # 8080 被占用时
python3 docs/.vuepress/generate_apps_json.py   # 改 apps.yml 后单独重生成（含 download.md）
npm run docs:build                    # 自动先跑生成脚本再构建，产物 docs/.vuepress/dist
```

## 4. 部署（无发版概念）

- 本地改 md/配置 → commit → **push 到 main** → GitHub Actions（`.github/workflows/deploy.yml`，Node 20 构建 + tar-over-ssh，SSH 私钥在仓库 Secret `DEPLOY_SSH_KEY`）→ 阿里云服务器（北京 39.97.189.55）
- 域名：**app.gudong.site 主入口**；doc.gudong.site 保留不下线（老 App 深链/商店隐私政策兜底），两域名同 webroot，部署一次双域同更；服务器 Nginx/证书 acme.sh 自动管理，本地零运维
- 按上级规范默认只本地 commit 不 push；**文档何时上线由咕咚决定**

## 维护本文

- 新增/删除 App 文档目录、改部署方式 → 更新 §1 骨架与 devdocs/code-map.md 清单
- 上线状态/下载链接等易变数值一律指向 apps.yml，不在本文维护
