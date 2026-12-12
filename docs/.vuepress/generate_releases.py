#!/usr/bin/env python3
# ============================================================
# generate_releases.py — AppDoc 同步器（咕咚 2026-12-12 拍板）
#
# 唯一事实源 = 各 App 仓的 version.json（released[]，只含正式发版；
# 蒲公英内测不结算不落账，天然不进文档站）。
#
# 产出：
#   1) public/releases.json —— landing 页运行时 fetch 的版本/大小数据位
#   2) 重写 docs/<slug>/changelog.md —— released[] 里比现存文件新的版本段追加进去
#      （type 前缀映射 feature→新增 / improvement→优化 / fix→修复；只加不删）
#
# 运行：cd AppDoc/docs/.vuepress && python3 generate_releases.py
# 时机：本地手动 / 发版会话收尾 / 巡检提醒。产出是普通文件改动，
#       commit + push main 即自动部署（deploy.yml），攒批异步上线。
# 映射：apps.yml 每条加 repo: 字段（ReProject 仓目录名）；doc 为外链的条目自动跳过。
# ============================================================
import json
import re
import subprocess
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent            # docs/.vuepress
REPROJECT = HERE.parent.parent.parent             # ReProject 根
DOCS = HERE.parent                                # docs/

TYPE_PREFIX = {"feature": "新增", "improvement": "优化", "fix": "修复"}


def human_size(n: int) -> str:
    mb = n / 1024 / 1024
    return f"{round(mb)}M" if mb >= 10 else f"{mb:.1f}M"


def head_size(url: str):
    """HEAD latest.zip 拿包大小；失败返回 None（landing 沿用硬编码兜底）。"""
    try:
        out = subprocess.run(
            ["curl", "-sIL", "--max-time", "8", url],
            capture_output=True, text=True, timeout=12,
        ).stdout
        m = re.findall(r"(?i)content-length:\s*(\d+)", out)
        return int(m[-1]) if m else None
    except Exception:
        return None


def ver_tuple(v: str):
    return tuple(int(x) for x in re.findall(r"\d+", v)[:3]) or (0,)


def changelog_section(entry: dict):
    """released[] 条目 → changelog 段文本；无结构化日志返回 None（不产空段）。"""
    items = entry.get("changelog") or []
    lines = []
    for it in items:
        prefix = TYPE_PREFIX.get(it.get("type", ""), "")
        text = (it.get("text") or "").strip()
        if not text:
            continue
        lines.append(f"- {prefix}：{text}" if prefix else f"- {text}")
    if not lines:
        return None
    header = f"## {str(entry.get('version','')).lstrip('v')}\n> 更新时间：{entry.get('date','')}"
    return header + "\n" + "\n".join(lines) + "\n"


def sync_changelog(doc_path: str, released: list):
    """把 manifest 里比现存文件最新的版本还新的条目追加进 changelog.md 头部。"""
    path = DOCS / doc_path.strip("/") / "changelog.md"
    if not path.exists():
        return ("missing", 0)
    text = path.read_text()
    have = set(re.findall(r"(?m)^## v?(\d+\.\d+\.\d+)", text))
    # 只插比文件内最新版本号更大的条目——杜绝历史空档插入导致乱序
    file_max = max((ver_tuple(v) for v in have), default=(0,))
    new_blocks = []
    for e in released:
        v = str(e.get("version", "")).lstrip("v")
        if not v or v in have or ver_tuple(v) <= file_max:
            continue
        blk = changelog_section(e)
        if blk:
            new_blocks.append(blk)
    if not new_blocks:
        return ("clean", 0)
    insert = "\n".join(new_blocks) + "\n"
    m = re.search(r"(?m)^## ", text)
    if m:
        text = text[: m.start()] + insert + "\n" + text[m.start():]
    else:
        text = text.rstrip() + "\n\n" + insert
    path.write_text(text)
    return ("updated", len(new_blocks))


def main():
    apps = yaml.safe_load(open(HERE / "apps.yml"))
    releases = {}
    for app in apps:
        repo = app.get("repo")
        doc = app.get("doc", "")
        if not repo or not doc.startswith("/"):
            continue
        vj = REPROJECT / repo / "version.json"
        if not vj.exists():
            print(f"⚠ {repo}/version.json 不存在，跳过 {app['name']}")
            continue
        data = json.loads(vj.read_text())
        released = data.get("released") or []
        cur = released[0] if released else {}
        slug = doc.strip("/")
        entry = {
            "name": app["name"],
            "version": str(cur.get("version", "")).lstrip("v"),
            "date": cur.get("date", ""),
        }
        sizes = {}
        for plat, url in (app.get("pc_latest") or {}).items():
            h = head_size(url)
            if h:
                sizes[plat] = human_size(h)
                entry.setdefault("pc", {})[plat] = {"url": url, "size": sizes[plat]}
        if sizes:
            entry["sizes"] = sizes
        releases[slug] = entry
        st, n = sync_changelog(doc, released)
        mark = "✓" if st == "updated" else "·"
        extra = f"（+{n} 段）" if n else ""
        print(f"{mark} {app['name']}（{repo}）现版 v{entry['version']} · changelog {st}{extra}")

    out = HERE / "public" / "releases.json"
    out.write_text(json.dumps(releases, ensure_ascii=False, indent=1) + "\n")
    print(f"✓ {out.relative_to(REPROJECT)} 写 {len(releases)} 个应用")


if __name__ == "__main__":
    main()
