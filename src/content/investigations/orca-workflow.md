---
title: "Orca 多 Agent 自动化工作流完整实现：网页版 Gemini + Drive + Flow + AGY"
date: "2026-12-08"
type: "guide"
category: "技术调研"
summary: "把架构设计、素材生成、代码审查与核心编码彻底解耦：本地 agy 额度只花在精准编码上，其余步骤全部交给网页版 Gemini、Google Drive 与 Google Flow，零额外 agy 消耗；四阶段流水线、.workflow/ 状态机与 /adaptive-review 收敛闭环的完整实现文档。"
---

# **Orca 多 Agent 自动化工作流完整实现文档**

**技术栈**：Orca ADE + 网页版 Gemini（Skills）+ Google Drive + Google Flow + 本地 Antigravity CLI (`agy`)  
**适用环境**：macOS（本地仓库目录示例 `~/alysechen/github/`，Google Drive for Desktop 挂载同步）  
文档版本：2026-12（适配 Gemini Gems 迁移至 Gemini Skills 后的最新架构）

<figure class="investigation-figure">
  <img src="/investigations/orca-workflow-hero.webp" alt="Orca 多 Agent 工作流主视觉：虎鲸沿着四节点流水线游动" />
  <figcaption>Orca 多 Agent 自动化工作流：四阶段流水线，AGY 额度只花在精准编码上</figcaption>
</figure>


# **1. 架构总览与核心设计原则**

## **1.1 角色分工与额度优化目标**

本方案通过将"架构设计、素材生成、代码审查"与"核心代码编写"彻底解耦，把本地 `agy` 额度集中消耗在精准编码和定点修复上，其余高上下文/高算力步骤全部交由网页端零额外 `agy` 额度消耗的工具完成：

| 环节 | 负责组件 | 控制通道 | AGY 额度消耗 | 核心产出 |
| :---- | :---- | :---- | :---- | :---- |
| **总控调度** | 本地 Python 编排脚本 + `orca` CLI | 本地进程 / Shell | 0 | Worktree 隔离、文件同步、状态机流转 |
| **上下文同步** | `repomix`（无损模式）+ Google Drive for Desktop | 本地文件系统自动同步 | 0 | `01_context_bundle.md`、`04_diff_bundle.md` |
| **方案设计与素材规划** | 网页版 Gemini（1M 上下文） | `orca-cli`（Orca 内建浏览器） | 0 | `02_design_spec.md`、`assets_prompt.json` |
| **UI 图片/视频生成** | Google Flow | `orca computer`（OS 级 GUI 驱动常规 Chrome）+ 熔断降级 | 0 | 项目 UI 素材 + `03_assets_manifest.json` |
| **核心编码与修复** | 本地 `agy` CLI | `orca terminal create/send/wait` | 精准按需消耗 | 代码变更、单元测试、定点修复 |
| **代码审查与收敛** | 网页版 Gemini Skill (`/adaptive-review`) | 同会话 `orca-cli` + Drive 实时挂载 | 0 | `05_review_report.md` + JSON 收敛状态 |


<figure class="investigation-figure">
  <img src="/investigations/orca-pipeline.svg" alt="四阶段自动化流水线：方案设计、资产生成、精准编码、收敛审查" />
  <figcaption>四阶段流水线：Stage 1、2、4 零额外 AGY 消耗，Stage 3 按需消耗；NEEDS_FIX 回流定点修复</figcaption>
</figure>

## **1.2 关键反风控与协议边界设计**

1. **纠正"Orca 内建浏览器天然无风控"的误区**：[Orca](https://github.com/stablyai/orca) 的内建浏览器基于 Electron（Embedded Chromium），其 [内建浏览器自动化底层](https://github.com/stablyai/orca/issues/728) 仍通过 agent-browser CDP bridge 驱动，且默认 Electron 缺少部分完整 Chrome 特征（如 [Widevine CDM](https://github.com/stablyai/orca/issues/41597)）。高频脚本直接注入 CDP 刷 Google Flow 仍可能触发 [WAF / reCAPTCHA 风控拒绝](https://github.com/ffroliva/gflow-cli/blob/develop/docs/ACCOUNT_SAFETY.md)（`PUBLIC_ERROR_UNUSUAL_ACTIVITY`）。  
2. **分层控制策略**：  
   * **网页版 Gemini**（低频文本交互）：使用 Orca 内建浏览器持久登录态 + `orca-cli`（`orca tab` / `orca snapshot` / `orca click`）即可稳定操作。  
   * **Google Flow**（高算力生图/生视频，风控最严）：改用 OS 级窗口键鼠控制 `orca computer` 驱动你平时手动登录好的**常规系统 Chrome 窗口**（不挂载远程调试端口、不注入 CDP），严格串行 + 3–8 秒随机间隔，遇验证码或异常提示立刻熔断通知人工点选，绝不死循环重试。  
3. **两条独立的合规边界**：  
   * **AGY 侧**：网页版 Gemini 与 `agy` 额度体系互相独立；本地只使用官方原版 `agy` CLI 配合单账号正常编码，不做多账号轮换、第三方反代或非标准封装（参考 [Google Antigravity 社区讨论](https://discuss.ai.google.dev/t/support-for-orca-agent-ide/186192)）。  
   * **网页端侧**：避免对 Flow 等消费级网页做高频并发抓取，保护 Google 主账号浏览器 Profile 的信任分。

# **2. macOS 环境前置准备**

在开始前确认以下工具已就绪：

1. **Orca ADE 与 CLI**：安装 [Orca](https://github.com/stablyai/orca) 并确认终端可执行 `orca --help`（在 Orca 启动的会话中优先使用 `$ORCA_CLI_COMMAND`，详见 [orca-cli Skill 文档](https://github.com/stablyai/orca/blob/main/skills/orca-cli/SKILL.md)）。  
2. **Antigravity CLI (`agy`)**：确保官方 `agy` 已登录单账号并可在终端独立运行。  
3. **Repomix**：通过 `npm install -g repomix` 或 `npx repomix` 调用（详见 [Repomix 使用文档](https://repomix.com/guide/usage)）。  
4. **GitHub CLI (`gh`)**：已执行 `gh auth login`，用于阶段 4 收敛后自动提交 PR。  
5. **Python 3 环境**：安装文件监听依赖 `pip3 install watchdog`。  
6. **Google Drive for Desktop**：登录与网页版 Gemini 相同的 Google 账号，确认本地同步根目录（通常位于 `~/Library/CloudStorage/GoogleDrive-<你的邮箱>/My Drive/`），并在网页版 Gemini 设置中开启 **Keep Activity** 与 Google Workspace 连接。

# **3. 目录协议与 `.workflow/` 状态机规范**

## **3.1 Worktree 本地状态目录**

每个 Orca Worktree 根目录下自动创建 `.workflow/`（建议加入全局 `.gitignore`），作为各阶段之间唯一的契约接口：

```
<worktree-root>/
├── .workflow/
│   ├── state.json                  # 状态机当前阶段、Review 轮次、Gemini 对话 URL
│   ├── 01_context_bundle.md        # repomix 无损打包的代码上下文（带行号）
│   ├── 02_design_spec.md           # 网页版 Gemini 输出的技术实施文档
│   ├── assets_prompt.json          # 网页版 Gemini 规划的 Flow 视觉素材清单
│   ├── 03_assets_manifest.json     # Flow 落盘素材的本地路径与元数据映射
│   ├── 04_diff_bundle.md           # git diff main...HEAD + 单测执行日志
│   └── 05_review_report.md         # /adaptive-review 输出的审查报告与收敛 JSON
└── src/assets/generated/           # Flow 生成并自动归档的 UI 图片/视频
```

## **3.2 Google Drive 同步目录规划**

在 Google Drive 本地挂载目录下建立两个固定目录：

```
~/Library/CloudStorage/GoogleDrive-<你的邮箱>/My Drive/
├── GeminiSkills/
│   └── adaptive-review/
│       └── adaptive-review-full.md   # 由 Git Hook 自动合并同步，供 Gemini Skill 实时读取
└── OrcaSync/
    └── <project-name>/
        └── <task-id>/
            ├── 01_context_bundle.md
            └── 04_diff_bundle.md
```


<figure class="investigation-figure">
  <img src="/investigations/orca-sync.svg" alt="三方同步：本地 Worktree、Google Drive、网页版 Gemini" />
  <figcaption>三方同步：本地 .workflow/ 状态机经 Drive 上云，网页版 Gemini 实时读取、回传收敛 JSON</figcaption>
</figure>

# **4. 网页版 Gemini Skills 配置与 `adaptive-review` 自动同步**

## **4.1 为什么用 Gemini Skills 而不是旧版 Gem**

自 2026 年 11 月 17 日起，个人 Google 账号的 Gem 已变为只读并将在 **2026 年 12 月 17 日正式下线，全面迁移至 [Gemini Skills](https://support.google.com/gemini/answer/18560919?hl=en)**。相比旧版 Gem，Gemini Skills 具备三项关键优势：

* 原生兼容开源 `SKILL.md` 格式，支持直接上传文件夹或 `.zip`（[官方迁移指南](https://support.google.com/gemini/answer/18977944?hl=en)）。  
* 支持在**同一个对话里直接输入 `/adaptive-review`（或 `@adaptive-review`）随时调用**，阶段 4 审查可直接继承阶段 1 的架构讨论上下文。  
* 自 2026 年 11 月 16 日起，[Gemini Skills 挂载的 Google Drive 文件支持实时同步](https://workspaceupdates.googleblog.com/2026/11/share-skills-add-files-from-Drive-Notebook-Photos-to-skills-Gemini-app.html)，本地更新同步上云后网页端立即读到最新版。

## **4.2 配置"薄壳 Skill + Drive 实时挂载"步骤**

1. **同步本地仓库规则到 Drive**：将 [Cmochance/mochan-skills/adaptive-review](https://github.com/Cmochance/mochan-skills/tree/main/adaptive-review) 克隆到本地，运行下方 4.3 节的同步脚本生成 `adaptive-review-full.md` 并同步至 `My Drive/GeminiSkills/adaptive-review/`。  
2. **创建 Skill**：打开 `gemini.google.com`，点击左侧边栏 **Customize → Skills** → **Create → Create manually**，名称填写 `adaptive-review`。  
3. **挂载 Drive 文件**：点击顶部 **Add → Google Drive**，选中 `GeminiSkills/adaptive-review/adaptive-review-full.md`（若以后新增子规则文档，由于脚本已合并成单文件，无需再次到网页端重挂）。  
4. **写入薄壳 Instructions（含机器可读收敛协议）**：在 Instructions 框内填入以下内容后点击 **Create**：

```
每次被调用时，必须先完整读取本 Skill 挂载的 Google Drive 规则文件（adaptive-review-full.md），严格遵循其中定义的所有审查维度、严重度分级与收敛判定规则，禁止自行放宽或简化收敛条件。

审查完成后，先按 adaptive-review 原规则输出完整中文 Review 报告，然后在回复最末尾追加且仅追加一个包裹在分隔符中的 JSON 代码块供自动化脚本解析：

<<<REVIEW_JSON_START>>>
{
  "decision": "CONVERGED | NEEDS_FIX | ESCALATE_HUMAN",
  "blocking_issues": 0,
  "non_blocking_issues": 0,
  "convergence_reason": "引用 adaptive-review 中的具体收敛条款说明判定原因",
  "blocking_files": ["path/to/file.ts"]
}
<<<REVIEW_JSON_END>>>
```

## **4.3 `adaptive-review` 自动同步脚本与 Git Hook**

在 `mochan-skills` 仓库根目录保存为 `scripts/sync-adaptive-review.sh`（赋予 `chmod +x`），并在 `.git/hooks/post-commit` 与 `.git/hooks/post-merge` 中调用它，即可在每次提交或拉取后自动同步到网页版 Gemini：

```
#!/usr/bin/env bash
set -euo pipefail

SRC_DIR="$HOME/alysechen/github/mochan-skills/adaptive-review"
DRIVE_DIR="$HOME/Library/CloudStorage/GoogleDrive-<替换为你的邮箱>/My Drive/GeminiSkills/adaptive-review"
mkdir -p "$DRIVE_DIR"

{
  cat "$SRC_DIR/SKILL.md"
  find "$SRC_DIR" -type f -name "*.md" ! -name "SKILL.md" | sort | while read -r f; do
    printf "\n\n---\n# Reference: %s\n\n" "${f#$SRC_DIR/}"
    cat "$f"
  done
} > "$DRIVE_DIR/adaptive-review-full.md"

echo "[sync] adaptive-review-full.md updated -> $DRIVE_DIR"
```

*备选维护方式*：如果你采用的是 **Create → Upload** 直接静态上传整个 `adaptive-review` 文件夹，后续更新时需在 `Customize → Skills` 中打开该 Skill，点击 **More → Replace skill** 重新上传同名文件夹（[官方操作说明](https://support.google.com/gemini/answer/17094296?hl=en&co=GENIE.Platform%3DDesktop)）。

# **5. 四阶段自动化流水线详细实现**

## **Stage 1：上下文无损打包与网页版 Gemini 方案设计**

* **为什么用无损 Repomix**：[网页版 Gemini 单次 Prompt 最多附加 10 个普通/Drive 文件](https://support.google.com/gemini/answer/14903178?hl=en&co=GENIE.Platform%3DAndroid)，零散源码直接丢进 Drive 无法一次全挂。使用 `repomix --style markdown --output-show-line-numbers`（**不加 `--compress`**）可将目标代码无损拼接为单个带行号的 Markdown 文件，既无信息损失，又自动过滤 `node_modules` 与敏感密钥。  
* **执行命令示例**：

```
npx repomix \
  --style markdown \
  --output-show-line-numbers \
  --ignore "**/*.lock,dist/**,.workflow/**" \
  --output .workflow/01_context_bundle.md
```

* **抗脆弱输出提取**：与其写脆弱的 DOM 节点选择器去抓 Gemini 回复，不如要求 Gemini 用固定分隔符（`<<<SPEC_START>>>` / `<<<SPEC_END>>>` 和 `<<<ASSETS_JSON_START>>>` / `<<<ASSETS_JSON_END>>>`）包裹内容，由 `orca-cli` 点击回复底部的"复制"按钮，编排脚本直接调用 macOS `pbpaste` 正则切分落盘。

## **Stage 2：Flow 视觉资产生成与 Downloads 自动归档**

* **触发条件**：仅当 `.workflow/assets_prompt.json` 非空时执行。  
* **风控护栏**：  
  1. 使用 `orca computer` 操作已手动登录的常规 Chrome 窗口里的 Flow 页面，严格串行，每条任务间隔 `random.uniform(3.0, 8.0)` 秒。  
  2. 检测到风控关键字或验证码弹窗立即暂停并发送桌面/手机通知转人工点选。  
  3. 预留 `AssetGeneratorAdapter` 抽象类，平时走 `FlowComputerUseAdapter`，高风控时可无缝切换为 `ManualConfirmAdapter` 或 API 兜底实现。  
* **macOS `watchdog` 自动归档脚本**（保存为 `scripts/flow_asset_watcher.py`）：

```py
#!/usr/bin/env python3
"""监听 ~/Downloads 新增的 Flow 图片/视频，自动归档到当前 Worktree 并生成 assets_manifest.json"""
import json
import shutil
import sys
import time
from pathlib import Path
from watchdog.events import FileSystemEventHandler
from watchdog.observers import Observer

MEDIA_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".mp4", ".mov", ".webm"}

class FlowDownloadHandler(FileSystemEventHandler):
    def __init__(self, expected_assets: list[dict], target_dir: Path, manifest_path: Path):
        self.queue = list(expected_assets)
        self.target_dir = target_dir
        self.manifest_path = manifest_path
        self.manifest = []
        self.target_dir.mkdir(parents=True, exist_ok=True)

    def on_created(self, event):
        if event.is_directory or not self.queue:
            return
        src = Path(event.src_path)
        if src.suffix.lower() not in MEDIA_EXTS or src.name.endswith(".crdownload"):
            return
        # 等待 Chrome 写完文件
        time.sleep(1.5)
        if not src.exists():
            return

        spec = self.queue.pop(0)
        dest_name = f"{spec['id']}{src.suffix.lower()}"
        dest = self.target_dir / dest_name
        shutil.move(str(src), str(dest))

        self.manifest.append({
            "id": spec["id"],
            "type": spec.get("type", "image"),
            "usage": spec.get("usage", ""),
            "relative_path": str(dest.relative_to(self.manifest_path.parent.parent)),
            "aspect_ratio": spec.get("aspect_ratio", ""),
        })
        self.manifest_path.write_text(json.dumps(self.manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"[FlowWatcher] 已归档: {dest_name} (剩余 {len(self.queue)} 项)")

def main():
    worktree = Path(sys.argv[1]).resolve()
    prompts_file = worktree / ".workflow/assets_prompt.json"
    expected = json.loads(prompts_file.read_text(encoding="utf-8"))
    if not expected:
        (worktree / ".workflow/03_assets_manifest.json").write_text("[]", encoding="utf-8")
        return

    handler = FlowDownloadHandler(
        expected_assets=expected,
        target_dir=worktree / "src/assets/generated",
        manifest_path=worktree / ".workflow/03_assets_manifest.json",
    )
    observer = Observer()
    observer.schedule(handler, str(Path.home() / "Downloads"), recursive=False)
    observer.start()
    print(f"[FlowWatcher] 开始监听 ~/Downloads，等待 {len(expected)} 个素材...")
    try:
        while handler.queue:
            time.sleep(1)
    finally:
        observer.stop()
        observer.join()

if __name__ == "__main__":
    main()
```

## **Stage 3：Orca Worktree 隔离与 AGY 精准编码**

* 编排脚本通过 `orca terminal create` 在目标 Worktree 启动 `agy` 终端，并使用 `orca terminal send` 发送极简指令，强制禁止 `agy` 进行大范围全仓探索，只读取 `.workflow/02_design_spec.md` 与 `.workflow/03_assets_manifest.json` 执行修改并运行测试。  
* 使用 `orca terminal wait` 等待 `agy` 执行完毕后再进入 Stage 4。

## **Stage 4：Diff 回传、同会话 `/adaptive-review` 与收敛闭环**

1. 生成 Diff 包并附带测试结果：`git diff main...HEAD > .workflow/04_diff_bundle.md`，拷贝到 Google Drive 同步目录并等待 5 秒确保上云完成。  
2. 回到 **Stage 1 的同一个网页版 Gemini 标签页**，发送 `/adaptive-review` 触发指令并挂载最新 `04_diff_bundle.md`。  
3. 提取回复末尾 `<<<REVIEW_JSON_START>>> ... <<<REVIEW_JSON_END>>>` 中的 JSON：  
   * `decision == "CONVERGED"`：自动执行 `git add -A && git commit`、`git push` 及 `gh pr create`，流程完成。  
   * `decision == "NEEDS_FIX"`：将完整报告写入 `.workflow/05_review_report.md`，再次唤醒 `agy` 按 `blocking_files` 定点修复，然后重新生成 Diff 进入下一轮审核。  
   * `decision == "ESCALATE_HUMAN"` 或超过异常熔断上限（`SAFETY_MAX_ROUNDS = 5`）：立即挂起流程并通知人工介入。

# **6. 核心编排脚本完整骨架（`orca_orchestrator.py`）**

将以下脚本保存为 `scripts/orca_orchestrator.py`，作为整条流水线的总控入口：

````py
#!/usr/bin/env python3
"""Orca 多 Agent 自动化工作流编排器（Web Gemini + Drive + Flow + AGY）"""
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

ORCA_BIN = os.environ.get("ORCA_CLI_COMMAND", "orca")
DRIVE_ROOT = Path.home() / "Library/CloudStorage/GoogleDrive-<替换为你的邮箱>/My Drive/OrcaSync"
SAFETY_MAX_ROUNDS = 5  # 仅作异常熔断保险丝，业务收敛由 adaptive-review 决定

def run(cmd: list[str], cwd: Path | None = None, check: bool = True) -> str:
    res = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    if check and res.returncode != 0:
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{res.stderr}")
    return res.stdout.strip()

def read_clipboard() -> str:
    return run(["pbpaste"])

def extract_block(text: str, start_tag: str, end_tag: str) -> str:
    pattern = re.escape(start_tag) + r"(.*?)" + re.escape(end_tag)
    match = re.search(pattern, text, re.DOTALL)
    if not match:
        raise ValueError(f"未在输出中找到分隔块: {start_tag}")
    return match.group(1).strip()

def sync_to_drive(src: Path, project: str, task_id: str) -> Path:
    dest_dir = DRIVE_ROOT / project / task_id
    dest_dir.mkdir(parents=True, exist_ok=True)
    dest = dest_dir / src.name
    shutil.copy2(src, dest)
    time.sleep(5)  # 等待 Google Drive for Desktop 完成云端同步
    return dest

def stage1_pack_and_design(worktree: Path, project: str, task_id: str, requirement: str):
    wf = worktree / ".workflow"
    wf.mkdir(exist_ok=True)
    bundle = wf / "01_context_bundle.md"

    # 1. 无损打包代码上下文（带行号）
    run([
        "npx", "repomix",
        "--style", "markdown",
        "--output-show-line-numbers",
        "--ignore", "**/*.lock,dist/**,.workflow/**",
        "--output", str(bundle),
    ], cwd=worktree)
    sync_to_drive(bundle, project, task_id)

    # 2. 提示用户或调用 orca-cli 驱动网页版 Gemini 生成 Spec 与 Assets 清单
    print(f"[Stage 1] 上下文已同步至 Drive: OrcaSync/{project}/{task_id}/01_context_bundle.md")
    print("[Stage 1] 请在 Orca 内建浏览器的 Gemini 标签页运行 Stage 1 Prompt，完成后复制回复并按回车...")
    input()  # 可替换为 orca-cli 自动点击发送 + 等待生成完成 + 点击复制按钮

    raw = read_clipboard()
    spec = extract_block(raw, "<<<SPEC_START>>>", "<<<SPEC_END>>>")
    assets_json = extract_block(raw, "<<<ASSETS_JSON_START>>>", "<<<ASSETS_JSON_END>>>")
    (wf / "02_design_spec.md").write_text(spec, encoding="utf-8")
    (wf / "assets_prompt.json").write_text(assets_json, encoding="utf-8")
    print("[Stage 1] Spec 与素材清单已落盘。")

def stage2_generate_assets(worktree: Path):
    wf = worktree / ".workflow"
    assets = json.loads((wf / "assets_prompt.json").read_text(encoding="utf-8"))
    if not assets:
        (wf / "03_assets_manifest.json").write_text("[]", encoding="utf-8")
        print("[Stage 2] 无需生成视觉素材，跳过。")
        return
    print(f"[Stage 2] 待生成 {len(assets)} 项素材。启动 Downloads 监听并调用 orca computer 驱动常规 Chrome Flow...")
    # 实际落地时并行拉起 flow_asset_watcher.py，再串行调用 orca computer 填表（每项间隔 3-8s）
    run([sys.executable, "scripts/flow_asset_watcher.py", str(worktree)])

def stage3_run_agy(worktree: Path, prompt_text: str):
    # 使用 Orca CLI 在当前 Worktree 创建并驱动 agy 终端
    term_id = run([ORCA_BIN, "terminal", "create", "--cwd", str(worktree), "--agent", "agy", "--json"])
    handle = json.loads(term_id).get("id", term_id)
    run([ORCA_BIN, "terminal", "send", "--terminal", handle, "--text", prompt_text])
    run([ORCA_BIN, "terminal", "wait", "--terminal", handle])

def stage4_review_loop(worktree: Path, project: str, task_id: str):
    wf = worktree / ".workflow"
    for round_idx in range(1, SAFETY_MAX_ROUNDS + 1):
        diff_text = run(["git", "diff", "main...HEAD"], cwd=worktree)
        diff_file = wf / "04_diff_bundle.md"
        diff_file.write_text(f"# Diff Round {round_idx}\n\n```diff\n{diff_text}\n```\n", encoding="utf-8")
        sync_to_drive(diff_file, project, task_id)

        print(f"[Stage 4 - 第 {round_idx} 轮] Diff 已同步至 Drive，请在 Stage 1 同会话调用 /adaptive-review，复制回复后按回车...")
        input()

        raw = read_clipboard()
        review_json = json.loads(extract_block(raw, "<<<REVIEW_JSON_START>>>", "<<<REVIEW_JSON_END>>>"))
        (wf / "05_review_report.md").write_text(raw, encoding="utf-8")

        decision = review_json.get("decision")
        print(f"[Stage 4 - 第 {round_idx} 轮] 收敛判定: {decision} | 原因: {review_json.get('convergence_reason')}")

        if decision == "CONVERGED":
            run(["git", "add", "-A"], cwd=worktree)
            run(["git", "commit", "-m", f"feat({task_id}): implement per spec and adaptive-review"], cwd=worktree)
            run(["git", "push", "-u", "origin", "HEAD"], cwd=worktree)
            run(["gh", "pr", "create", "--fill"], cwd=worktree)
            print("[完成] 已自动提交并创建 PR。")
            return
        elif decision == "ESCALATE_HUMAN":
            print("[挂起] adaptive-review 要求人工介入，流程暂停。")
            return
        else:
            fix_prompt = (
                "请严格阅读 .workflow/05_review_report.md 中的阻塞问题，"
                f"仅针对 {review_json.get('blocking_files', [])} 进行定点修复，跑通相关测试后退出。"
            )
            stage3_run_agy(worktree, fix_prompt)

    print(f"[熔断] 已达到安全熔断上限（{SAFETY_MAX_ROUNDS} 轮），请人工介入检查。")

if __name__ == "__main__":
    project_name, task_name, req = sys.argv[1], sys.argv[2], sys.argv[3]
    worktree_path = Path(run([ORCA_BIN, "worktree", "create", task_name])).resolve()
    stage1_pack_and_design(worktree_path, project_name, task_name, req)
    stage2_generate_assets(worktree_path)
    stage3_run_agy(
        worktree_path,
        "严格按照 .workflow/02_design_spec.md 实现需求，素材路径全部从 .workflow/03_assets_manifest.json 读取。"
        "禁止全仓探索性扫描，完成后运行单测并退出。"
    )
    stage4_review_loop(worktree_path, project_name, task_name)
````

# **7. 配套提示词模板汇总**

## **7.1 Stage 1：网页版 Gemini 方案设计与素材规划 Prompt**

```
请先读取 Google Drive 中 `OrcaSync/<project>/<task-id>/01_context_bundle.md` 的完整代码上下文。

任务需求：<在此插入具体需求>

请基于现有代码架构输出两部分内容，并严格使用下方分隔符包裹：
1. 在 `<<<SPEC_START>>>` 与 `<<<SPEC_END>>>` 之间，输出精确到文件路径、函数签名、边界条件和验收测试命令的技术实施文档（给本地编码 Agent 直接执行，不要写泛泛而谈的背景）。
2. 在 `<<<ASSETS_JSON_START>>>` 与 `<<<ASSETS_JSON_END>>>` 之间，输出需要由 Google Flow 生成的 UI 图片或视频清单（JSON 数组，若无需素材则输出 `[]`），每项包含 `id`、`type`（image/video）、`aspect_ratio`、`usage`、`prompt`（英文高质量生成提示词）。
```

## **7.2 Stage 3：本地 AGY 精准编码 Prompt**

```
请严格执行以下约束以最小化上下文开销：

1. 只读取 `.workflow/02_design_spec.md` 与 `.workflow/03_assets_manifest.json`，仅按 Spec 中列出的文件路径进行修改，禁止对无关目录做全仓扫描。  
2. 所有 UI 图片/视频资源引用路径严格取自 `.workflow/03_assets_manifest.json`。  
3. 完成后仅运行 Spec 指定的构建与单元测试命令，确认通过后直接结束会话。
```

### 7.3 Stage 4：同会话 `/adaptive-review` 触发 Prompt
```markdown
/adaptive-review
请读取 Google Drive 中最新同步的 `OrcaSync/<project>/<task-id>/04_diff_bundle.md`，对照本会话先前定稿的 SPEC，严格按照 `adaptive-review` 规则执行代码审查，并在末尾输出标准 `<<<REVIEW_JSON_START>>>` 收敛状态 JSON。
```

# **8. 常见问题与运维避坑清单**

1. **Google Drive 同步延迟**：本地拷贝完成后至少等待 5 秒再触发网页版 Gemini，避免云端尚未索引到最新 `01_context_bundle.md` 或 `04_diff_bundle.md`。  
2. **大仓库超出单文件可读范围**：若 `repomix` 打包后 Token 过大，先用 `npx repomix --token-count-tree 1000` 定位大文件，再用 `--include "src/target-module/**,shared/**"` 做模块级无损打包，优先保真而不是盲目开启 `--compress`。  
3. **Flow 触发风控后的恢复**：出现 `PUBLIC_ERROR_UNUSUAL_ACTIVITY` 时立刻停止自动脚本，静置该浏览器 Profile 一段时间并用正常人工浏览恢复评分，期间通过 Adapter 切换为人工确认模式或 API 兜底。  
4. **Orca CLI 命令名冲突**：在 Orca 启动的终端里始终优先读取 `$ORCA_CLI_COMMAND` 环境变量，避免在跨平台环境里误调用系统同名工具。  
5. **参考资料**：  
   * [Orca GitHub 仓库](https://github.com/stablyai/orca) 与 [orca-cli Skill 文档](https://github.com/stablyai/orca/blob/main/skills/orca-cli/SKILL.md)  
   * [gflow-cli 账号安全与 WAF 风控说明](https://github.com/ffroliva/gflow-cli/blob/develop/docs/ACCOUNT_SAFETY.md)  
   * [Repomix 官方使用指南](https://repomix.com/guide/usage)  
   * [Gemini 网页版文件与代码库上传限制](https://support.google.com/gemini/answer/14903178?hl=en&co=GENIE.Platform%3DAndroid)  
   * [Gemini Gems 迁移至 Skills 官方说明](https://support.google.com/gemini/answer/18560919?hl=en) 与 [Skills 挂载 Drive 实时同步公告](https://workspaceupdates.googleblog.com/2026/11/share-skills-add-files-from-Drive-Notebook-Photos-to-skills-Gemini-app.html)  
   * [Cmochance/mochan-skills — adaptive-review](https://github.com/Cmochance/mochan-skills/tree/main/adaptive-review)

