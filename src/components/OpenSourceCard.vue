<template>
  <article class="open-source-card card card-elevated">
    <header class="oss-header">
      <div class="oss-mark">
        <GitPullRequest class="h-7 w-7" />
      </div>
      <div class="oss-heading">
        <div class="oss-title-row">
          <div>
            <h3 id="oss-title">开源贡献</h3>
            <a
              class="oss-handle"
              href="https://github.com/xixi-box"
              target="_blank"
              rel="noopener"
            >@xixi-box</a>
          </div>
          <div class="oss-badge">
            <Star class="h-4 w-4" />
            <span :title="starsTooltip">已合并 {{ mergedCount }} · 覆盖 {{ starsCoverage }} ★</span>
          </div>
        </div>
        <p class="oss-subtitle">数据库 / 监控 / MCP 生态 / AI 基础设施 · 全部已被上游合并</p>
      </div>
    </header>

    <div class="oss-body" role="region" aria-labelledby="oss-title" tabindex="0">
      <p class="oss-blurb">已有 {{ mergedCount }} 个 PR 被上游合并。以下为部分代表作。下方按仓库列出了全部已合并的 PR。</p>
      <ul class="oss-blurb oss-highlights" aria-label="代表性贡献">
        <li>
          <strong>阿里 OpenSandbox</strong> 修复暂停失败时误删运行中的沙箱。
          <a class="oss-contributor-link" href="https://github.com/opensandbox-group/OpenSandbox/pull/3514" target="_blank" rel="noopener"
            aria-label="阿里 OpenSandbox PR #3514">PR #3514</a>
        </li>
        <li>
          <strong>gptme</strong> 修复总时限到达后子 Agent 流水线仍启动新阶段的问题。
          <a class="oss-contributor-link" href="https://github.com/gptme/gptme/pull/6205" target="_blank" rel="noopener"
            aria-label="gptme PR #6205">PR #6205</a>
        </li>
        <li>
          <strong>claude-mem</strong> 为上下文压缩后的会话补充任务接续提示。
          <a class="oss-contributor-link" href="https://github.com/thedotmack/claude-mem/pull/7147" target="_blank" rel="noopener"
            aria-label="claude-mem PR #7147">PR #7147</a>
        </li>
        <li>
          <strong>Google ADK Go</strong> 对上下文压缩错误脱敏，避免会话内容进入链路追踪。
          <a class="oss-contributor-link" href="https://github.com/google/adk-go/pull/2947" target="_blank" rel="noopener"
            aria-label="Google ADK Go PR #2947">PR #2947</a>
        </li>
        <li>
          <strong>mcp-go</strong> 修复跨客户端续接工具调用时的请求 ID 冲突。
          <a class="oss-contributor-link" href="https://github.com/mark3labs/mcp-go/pull/1451" target="_blank" rel="noopener"
            aria-label="mcp-go PR #1451">PR #1451</a>
        </li>
        <li>
          <strong>Open Connector</strong> 接入美团 AI Hub 的 19 个企业工具，覆盖天气、时间和视觉 AI。
          <a class="oss-contributor-link" href="https://github.com/oomol-lab/open-connector/pull/1111" target="_blank" rel="noopener"
            aria-label="Open Connector PR #1111">PR #1111</a>
        </li>
        <li>
          <strong>RAGFlow</strong> 修复检索已确认无匹配时仍重复扫描元数据的问题。
          <a class="oss-contributor-link" href="https://github.com/infiniflow/ragflow/pull/23515" target="_blank" rel="noopener"
            aria-label="RAGFlow PR #23515">PR #23515</a>
        </li>
      </ul>
      <p class="oss-blurb">
        <strong>OceanBase PowerContext 官方收录贡献者 · No. 0194「网关会话接线师」</strong>。
        项目官网为 GitHub 账号 xixi-box 建立了个人贡献者档案并展示专属徽记，公开记录 34 个 PR 和 30 次提交。
        代表性贡献包括修复流式会话的记忆记录、为共享网关绑定项目记忆范围，以及为桌面端恢复记忆复制与来源追溯。
        <a
          class="oss-contributor-link"
          href="https://powercontext.oceanbase.io/zh/contributor/xixi-box/"
          target="_blank"
          rel="noopener"
        >查看官方贡献者档案</a>
      </p>
      <p class="oss-blurb">
        PowerContext 是 OceanBase 开源的 Agent 长期记忆与任务交接服务，把项目决策、约束、验证证据和进度保存为可追溯的记录，
        让 OpenAI Codex、Anthropic Claude Code 和团队成员跨会话接手工作。OceanBase（海扬数据）由蚂蚁集团孵化，
        其原生分布式数据库早期用于阿里巴巴电商业务，后来支撑支付宝交易、支付和账务等核心系统。OceanBase 官网披露，公司已服务全球 4,000 余家客户。
      </p>
      <p class="oss-blurb">
        截至 2026 年 12 月 17 日，按 GitHub 贡献者账号的提交数统计，排除机器人和自主 AI Agent 账号后，xixi-box 以 86 次提交位列 <strong>gptme 人类贡献者第 2 名</strong>。
        <a
          class="oss-contributor-link"
          href="https://github.com/gptme/gptme/graphs/contributors?all=1"
          target="_blank"
          rel="noopener"
        >查看 GitHub 贡献者榜单</a>
      </p>
      <p class="oss-blurb">
        gptme 由 Superuser Labs 创始人、Lovable 早期团队成员 Erik Bjäreholt 于 2023 年发起，从终端 AI 助手发展为可自托管的开源 Agent 框架。
        它能读写项目文件、运行命令和浏览网页，并支持通过 MCP 接入外部工具，既可连接 OpenAI、Anthropic Claude 和 Google Gemini，也可通过 Ollama 运行本地模型。
        发起人用它构建了自主贡献者 Bob（TimeToBuildBob）。项目在 GitHub 获得 4,500 余颗 Star，2026 年 12 月 4 日发布的项目统计记录了近 30 天 23,261 次 PyPI 下载。
      </p>

      <section v-for="{ repo, starLabel } in rankedRepos" :key="repo.url" class="oss-repo">
        <div class="oss-repo-row">
          <a class="oss-repo-name" :href="repo.url" target="_blank" rel="noopener">
            {{ repo.name }}
          </a>
          <span class="oss-stars">
            <Star class="h-3.5 w-3.5" />
            {{ starLabel }}
          </span>
        </div>
        <p class="oss-repo-desc">{{ repo.desc }}</p>
        <p v-if="repo.recognition" class="oss-repo-desc">
          {{ repo.recognition.text }}
          <span class="oss-recognition-links">
            <a
              v-for="link in repo.recognition.links"
              :key="link.url"
              class="oss-contributor-link"
              :href="link.url"
              target="_blank"
              rel="noopener"
            >{{ link.label }}</a>
          </span>
        </p>
        <a
          v-for="pr in repo.prs"
          :key="pr.url"
          class="oss-pr"
          :href="pr.url"
          target="_blank"
          rel="noopener"
        >
          <GitPullRequest class="h-4 w-4 oss-pr-icon" />
          <span class="oss-pr-text">
            <span class="oss-pr-title">{{ pr.title }}</span>
            <span class="oss-pr-note">{{ pr.note }}</span>
          </span>
        </a>
      </section>

      <p class="oss-footer">Star 总数每小时从 GitHub 同步。下载与拉取量为 2026 年 11 月查询快照。点击 PR 可查看 diff 与维护者讨论。</p>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { GitPullRequest, Star } from 'lucide-vue-next'

const repos = [
  {
    name: 'symfony / ai',
    url: 'https://github.com/symfony/ai',
    stars: '1.2k+',
    desc: 'Symfony 开源的 PHP AI 组件集，提供 Agent、工具调用、向量存储和 MCP 集成，统一接入 OpenAI、Anthropic、Google Gemini 和 Microsoft Azure 等模型平台。GitHub 已获超过 1,200 Star。',
    prs: [
      {
        title: "[Examples][Platform] Move the Anthropic examples to Claude Sonnet 5.5 (#3212)",
        note: '将 Anthropic 示例升级到 Claude Sonnet 5.5 并适配自适应思考模式。补齐推理阶段触及输出 Token 上限时的异常处理，并使用真实 API 更新回放样本。',
        url: 'https://github.com/symfony/ai/pull/3212',
      },
    ],
  },
  {
    name: 'AstrBotDevs / AstrBot',
    url: 'https://github.com/AstrBotDevs/AstrBot',
    stars: '48k+',
    desc: '开源的 AI Agent 助手和开发框架，将即时通讯平台、语言模型和插件接到同一套运行环境。开发者可以通过插件扩展机器人能力。GitHub 已获超过 4.8 万 Star。',
    prs: [
      {
        title: "fix: add queue mode for messages received during generation (#11829)",
        note: "为 Agent 生成期间收到的新消息增加可选排队模式，让新消息在上一轮完成后作为独立一轮执行，并分别写入历史记录。消息唤醒与配置相关的 56 项测试通过。",
        url: 'https://github.com/AstrBotDevs/AstrBot/pull/11829',
      },
    ],
  },
  {
    name: 'obot-platform / obot',
    url: 'https://github.com/obot-platform/obot',
    stars: '1.2k+',
    desc: 'Obot AI 开源的 AI 治理平台，统一托管和管理 MCP 服务，提供权限管理与审计。可在 Docker 或 Kubernetes 上托管服务，模型网关支持对接 OpenAI、Anthropic、Amazon Bedrock 和 Google Vertex AI。GitHub 已获超过 1,200 Star。',
    prs: [
      {
        title: "Pass stdio server startup timeout to mmmcp config (#8734)",
        note: "把 npx 和 uvx MCP 服务的启动超时传到实际负责启动的配置，避免依赖安装较慢时被默认 30 秒时限提前终止。回归验证了 2 分钟与 5 分钟的配置。",
        url: 'https://github.com/obot-platform/obot/pull/8734',
      },
    ],
  },
  {
    name: 'traefik / traefik',
    url: 'https://github.com/traefik/traefik',
    stars: '65k+',
    desc: 'Traefik Labs 的开源反向代理与负载均衡器，可从 Kubernetes、Docker 等平台发现服务并配置路由，通过 ACME 自动申请和续期 TLS 证书。GitHub 已获超过 6.5 万 Star。',
    prs: [
      {
        title: "Support ML-DSA certificate key types in ACME resolvers (#14492)",
        note: "为 ACME 解析器和默认 TLS 证书配置补齐 ML-DSA-44、65、87 三种密钥类型，修复显式配置被回退为 RSA 的问题。密钥选择的 10 项子测试全部通过。",
        url: 'https://github.com/traefik/traefik/pull/14492',
      },
    ],
  },
  {
    name: 'puppeteer / puppeteer',
    url: 'https://github.com/puppeteer/puppeteer',
    stars: '95k+',
    desc: 'Google Chrome 浏览器自动化团队维护的 JavaScript 库，通过 Chrome DevTools Protocol 和 WebDriver BiDi 自动化 Chrome 与 Firefox，常用于端到端测试和浏览器调试。GitHub 已获超过 9.5 万 Star。',
    prs: [
      {
        title: 'fix: reject clicks intercepted by an ancestor (#15927)',
        note: '修复祖先元素的遮罩截获点击时，Puppeteer 仍报告点击成功的问题。目标被遮挡时沿用滚动和重试机制，仍被遮挡则返回失败。上游 PR 报告无头 Chrome 的 157 项和无头 Firefox 的 153 项相关测试通过。',
        url: 'https://github.com/puppeteer/puppeteer/pull/15927',
      },
    ],
  },
  {
    name: 'github / spec-kit',
    url: 'https://github.com/github/spec-kit',
    stars: '153k+',
    desc: 'GitHub 开源的规范驱动开发工具包，把需求规范、实现计划、任务拆分和验证串成可执行的 Agent 流程。官方文档列出 41 种开发 Agent 集成，包括 GitHub Copilot、OpenAI Codex 和 Google Gemini。GitHub 已获超过 15.3 万 Star。',
    prs: [
      {
        title: 'Ignore HTML comment blocks during Markdown section replacement (#5683)',
        note: '修复 Markdown 模板替换将 HTML 注释中的标题当作章节边界，导致替换提前结束或定位歧义的问题。统一预设解析和脚本路径的规则，16 项专项回归和 1,211 项相关测试通过。',
        url: 'https://github.com/github/spec-kit/pull/5683',
      },
      {
        title: 'Treat trailing-whitespace YAML opening delimiters as front matter in replace-section (#5779)',
        note: '修复 YAML 前置区的起始标记带空格或制表符时，章节替换可能误改元数据的问题。统一起止标记的识别并兼容不同换行符。20 项专项用例和 200 项模板解析一致性测试通过。',
        url: 'https://github.com/github/spec-kit/pull/5779',
      },
    ],
  },
  {
    name: 'thedotmack / claude-mem',
    url: 'https://github.com/thedotmack/claude-mem',
    stars: '121k+',
    desc: '为开发 Agent 提供跨会话记忆，自动记录工作过程、压缩上下文并在后续会话按需检索。官方文档列出 15 种 Agent，包括 Anthropic Claude Code、OpenAI Codex、Cursor 和 OpenCode，部分集成仅支持检索。GitHub 已获超过 12.1 万 Star。',
    recognition: {
      text: '发布说明涵盖启动时自动补齐插件依赖、恢复多设备云同步后的刷新，以及连续失败时暂停后台刷新。Windows 启动器被系统拦截时可回退到 Node.js，观察器也修复了 OAuth 令牌刷新前的登录失败。 v17.3.8 点名感谢 My Work 后台读取线程复用修复，v17.4.0 发布了上下文压缩后的线程提示和大段 Bash 输出预览。v17.11.0 点名记录 Windows 升级后端口误占用导致工作进程无法启动的修复。v17.12.0 点名记录嵌入模型下载卡住的修复。v17.17.0 收录了降低宽泛关键词匹配排序权重的修复。',
      links: [
        { label: 'v17.2.6', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.2.6' },
        { label: 'v17.3.2', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.3.2' },
        { label: 'v17.3.3', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.3.3' },
        { label: 'v17.3.4', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.3.4' },
        { label: 'v17.3.6', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.3.6' },
        { label: 'v17.3.8', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.3.8' },
        { label: 'v17.4.0', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.4.0' },
        { label: 'v17.11.0', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.11.0' },
        { label: 'v17.12.0', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.12.0' },
        { label: 'v17.17.0', url: 'https://github.com/thedotmack/claude-mem/releases/tag/v17.17.0' },
      ],
    },
    prs: [
      {
        title: 'Handle Windows project paths on POSIX workers (#7676)',
        note: '修复 Linux 和 WSL 工作进程处理 Windows 项目路径时把完整路径误作项目名的问题，兼容盘符路径、盘符根目录和 UNC 路径。项目名称模块 60 项测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7676',
      },
      {
        title: 'Prefer content and usage chunk models over streaming keepalive models (#7675)',
        note: '修复流式接口先发保活消息时，模型调用和记忆记录误存占位模型名的问题。优先采用正文或用量消息里的实际模型，流式供应商模块 34 项测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7675',
      },
      {
        title: "Weight widened any-word keyword matches lower in relevance fusion (#7571)",
        note: '降低全文检索退回任一关键词匹配时的排序权重，避免常见词把更相关的语义结果挤出首位。上游报告 271 项相关测试通过，v17.17.0 发布说明收录。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7571',
      },
      {
        title: "fix(omp): insert injected memory before the latest user message (#7386)",
        note: "将 OMP 集成注入的历史记忆放在最新一条用户消息之前，避免模型误把历史待办当成本轮任务。上游报告 85 项相关测试通过。",
        url: 'https://github.com/thedotmack/claude-mem/pull/7386',
      },
      {
        title: "fix(worker): require a tagged payload for condensed observation fields (#7375)",
        note: '为观察记录的压缩结果增加结构校验，只保存带明确标记的摘要内容，避免将模型说明混入记忆。字段优化模块 33 项测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7375',
      },
      {
        title: "Fix stalled embedding model downloads and bound body idle time (#7345)",
        note: '修复嵌入模型下载收完数据后仍无法完成的问题，并在连续 120 秒无下载进度时终止并重试，让搜索索引能够继续建立。v17.12.0 发布说明点名。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7345',
      },
      {
        title: "fix(port-reclaim): ignore stale dead Windows owners after legacy Chroma reclaim (#7277)",
        note: "修复 Windows 升级后，已退出的旧进程仍被误判为占用端口、导致新工作进程无法启动的问题。上游 PR 报告 49 项端口回收测试通过，v17.11.0 发布说明点名。",
        url: 'https://github.com/thedotmack/claude-mem/pull/7277',
      },
      {
        title: "Resolve symlinked project paths when matching exclusions (#7220)",
        note: "让项目排除规则在路径经过符号链接时仍然生效，避免应排除的项目被初始化或记录。上游 PR 报告 29 项项目过滤测试通过。",
        url: 'https://github.com/thedotmack/claude-mem/pull/7220',
      },
      {
        title: "fix(my-work): show recorded titles when copy generation is unavailable (#7231)",
        note: "当 My Work 的标题生成不可用时，回退到已记录的请求标题，避免界面一直显示等待生成。上游 PR 报告 459 项相关测试通过。",
        url: 'https://github.com/thedotmack/claude-mem/pull/7231',
      },
      {
        title: 'feat: add opt-in preview for large Claude Code Bash results (#7148)',
        note: '为 Claude Code 的大型 Bash 输出增加可选预览，保留关键失败、警告和退出状态，并提供回查完整输出的入口。上游 PR 报告 76 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7148',
      },
      {
        title: 'Add opt-in post-compaction note about the active thread (#7147)',
        note: '为上下文压缩后的会话增加可选提示，恢复当前线程的用户请求和已记录的工作状态，帮助 Agent 接续原任务。上游 PR 报告 61 个文件中的 393 项上下文测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7147',
      },
      {
        title: 'fix(work-view): reuse the scheduled refresh reader thread (#7140)',
        note: '让 My Work 定时刷新复用数据库读取线程。v17.3.8 点名致谢 xixi-box 和共同作者 LuckVd。官方记录，在 macOS 和 Bun 1.3.14 上连续读取 200 次，旧版进程内存从 48 MB 升到 259 MB，修复后稳定在约 50 MB。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7140',
      },
      {
        title: 'Fix observer auth gap with transcript-only Claude config dir (#7099)',
        note: '修复 Claude 观察器使用仅存会话记录的配置目录时，OAuth 令牌临近过期便无法登录的问题。仅在 CLI 能访问凭据目录时才交由它刷新，否则传入仍有效的令牌。139 项相关测试通过。上游 PR 披露使用 AI 辅助，未声明人工审阅。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7099',
      },
      {
        title: 'Add readable warm and neutral theme palettes with appearance controls (#6765)',
        note: '为记忆浏览器和 My Work 增加共享的外观设置，提供 5 套色板、4 类字体和 3 档阅读字号，并在首屏渲染前恢复偏好。206 项浏览器界面模块测试及 4 项外观浏览器测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6765',
      },
      {
        title: 'Cache the Windows Bun path across hook processes (#6763)',
        note: '在 Windows 的短生命周期 Hook 进程间缓存已找到的 Bun 路径，减少每次工具调用的同步命令查找，同时处理失效缓存。272 项相关 Bun 测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6763',
      },
      {
        title: 'fix(work-view): size review questions to fit and fill reviewBasis from show (#6767)',
        note: '按待评审内容体积和组数共同分批，默认最多 8 组并设置 600 KiB 内容预算，避免模型上下文溢出。复用已有详情填充评审依据，116 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6767',
      },
      {
        title: 'Check existing Chroma IDs before adding to avoid rebuild replays (#6769)',
        note: '让中断后恢复的 Chroma 索引重建先批量检查已有记录，只新增缺失 ID，原地更新已有内容，避免重复写入触发全库 ID 扫描。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6769',
      },
      {
        title: 'Match skill port defaults to the Windows worker (#6726)',
        note: '统一 5 个技能在 Windows 上查找后台 Worker 的默认端口计算，使时间线、周报和云同步等功能可连到已运行的 Worker，同时保留显式配置优先级。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6726',
      },
      {
        title: 'Refresh installed OpenCode plugins during unconfigured updates (#6722)',
        note: '修复从未保存 Agent 选择的安装升级时，OpenCode 仍加载旧插件的问题。检测已安装的插件并复用更新流程，使其与 CLI 一同更新。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6722',
      },
      {
        title: 'Preserve the saved timeline when weekly digest fetches fail (#6727)',
        note: '周报下载先写临时文件，成功后才替换既有时间线。下载失败时保留原数据并停止后续摘要任务，PR 记录显示 46 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6727',
      },
      {
        title: 'Add tunable observation-fact granularity for Chroma indexing (#6819)',
        note: '为 Chroma 观察事实索引增加逐条写入、合并写入和关闭事实索引 3 种模式。原问题报告中，事实文档占索引条目的 75.7%。大历史库可通过合并减少文档数量，相关套件 547 项测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6819',
      },
      {
        title: 'Install missing plugin dependencies from the SessionStart self-heal (#6777)',
        note: '修复 Anthropic Claude Code 市场自动更新插件后，新版本缺少依赖导致记忆钩子无法运行的问题。会话启动时复用现有安装脚本补齐依赖并重新检查，启动器套件 117 项测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6777',
      },
      {
        title: 'Auto-resolve concurrent copy and story heads in Shared My Work (#6953)',
        note: '修复两个同步设备同时更新自动生成的文案和构建叙述时，冲突会阻塞后续写入的问题。确定性选择展示版本，并允许新版本覆盖并发版本。保留人工决策记录的显式冲突处理，559 项 My Work 测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6953',
      },
      {
        title: 'Scope Claude quota cooldowns by the active credential identity (#7062)',
        note: '按当前 Claude 凭据区分配额冷却状态，避免更换账号或密钥后仍沿用旧暂停状态。6 项专项回归及 387 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7062',
      },
      {
        title: 'fix(launcher): fall back to Node when Windows App Control blocks the compiled launcher (#7063)',
        note: '改善 Windows 应用控制环境下的安装兼容性，原生启动器无法运行时使用受签名的 Node 运行时，并把启动模式纳入诊断。366 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7063',
      },
      {
        title: 'fix(codex): publish a copy-mode auth refresh before the private home is removed (#7046)',
        note: '修复 Windows 上 Codex 的隔离工作目录采用复制模式时，登录刷新无法同步的问题。优先保留较新的登录状态，并在清理临时目录前完成同步。158 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7046',
      },
      {
        title: 'Stop scheduled My Work refreshes after repeated agent failures (#6993)',
        note: '为 My Work 定时刷新增加失败上限，连续 3 次失败后暂停自动运行，并保留手动重试入口，减少持续失败带来的模型调用开销。124 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6993',
      },
      {
        title: 'Exempt Code Mode REPL inner reads from the File Read Gate (#7048)',
        note: '修复 Claude Code 的 Code Mode 编辑流程中，内部读取被误判为普通模型读取而中断的问题，并改进读取限制的提示文案。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7048',
      },
      {
        title: 'Route observer billing to each session\'s Claude account (#6997)',
        note: '为多人共用主机的 Claude Code 场景增加按会话选择观察任务账号的选项，使模型用量和配额暂停按会话对应的账号管理。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6997',
      },
      {
        title: 'Anchor observer framing in the Claude SDK system prompt and isolate observed text in summaries (#7042)',
        note: '把观察任务说明放入 Claude SDK 的系统提示，将待总结的会话文本作为独立输入，减少模型将原始对话误认成操作指令、导致摘要被丢弃的问题。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7042',
      },
      {
        title: 'feat(integrations): add Amp MCP recall client (#7011)',
        note: '为 Amp CLI 增加 MCP 记忆集成，支持主动保存、搜索和回看已有记忆。覆盖 Windows、macOS 和 Linux 的配置路径，Windows 路径通过模拟用例验证。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7011',
      },
      {
        title: 'test(work-view): regression test that the due-work check keeps the event loop free (#7003)',
        note: '为 My Work 后台到期检查补上事件循环回归，确保大规模 SQLite 读取期间服务仍可响应健康检查。该 PR 补齐回归验证，524 项 My Work 测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7004',
      },
      {
        title: 'test(search): cover /api/context/semantic keyword leg on the context reader (#7023)',
        note: '为语义搜索接口补上路由回归，验证关键词检索走独立读取线程，避免长提示词使健康检查无响应。327 项搜索相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/7023',
      },
      {
        title: 'fix(work-view): fall back when a gateway rejects response_schema (#6995)',
        note: '修复接入 Google Gemini 的 OpenAI 兼容网关拒绝结构化响应参数时，My Work 没有使用现有 JSON 回退的问题。123 项相关测试通过。',
        url: 'https://github.com/thedotmack/claude-mem/pull/6995',
      },
    ],
  },
  {
    name: 'infiniflow / ragflow',
    url: 'https://github.com/infiniflow/ragflow',
    stars: '94k+',
    desc: 'InfiniFlow 开源的 RAG 引擎，负责文档解析、索引和带引用的检索，可同步 Atlassian Confluence、Microsoft SharePoint、Google Drive，也支持 Amazon S3 和 Google Cloud Storage 等数据源。2025 年 1 月 24 日登顶 GitHub Trending 日榜，项目统计的 Docker 镜像累计拉取超过 400 万次。',
    recognition: {
      text: 'v1.1.0 修复同步文件名截断时破坏 UTF-8、把 Word 自动目录误当正文，以及共享数据集工作流使用错误租户的嵌入配置等问题。',
      links: [
        { label: 'v1.1.0', url: 'https://github.com/infiniflow/ragflow/releases/tag/v1.1.0' },
      ],
    },
    prs: [
      {
        title: 'Fix definitive empty metadata push-down results on Elasticsearch and OpenSearch (#23515)',
        note: '修复 Elasticsearch 和 OpenSearch 的元数据过滤已确认无匹配时，RAGFlow 仍重复执行内存扫描的问题。现在直接返回空结果，两个搜索后端和共享过滤逻辑的回归测试均通过。',
        url: 'https://github.com/infiniflow/ragflow/pull/23515',
      },
      {
        title: 'Preserve UTF-8 when truncating synced filenames (+73/-11)',
        note: '同步长 Confluence 页面名时，按字节截断可能切断 UTF-8 字符，生成 MySQL 无法写入的文件名。复用按字符边界截断的工具，同时保留扩展名和 255 字节限制。',
        url: 'https://github.com/infiniflow/ragflow/pull/22645',
      },
      {
        title: 'Use the Jin10 REST API in Go agent tools (#22814)',
        note: '将此前无法调用的金十数据工具接入 HTTPS API，支持快讯、财经日历、品种、行情与新闻五类查询。保留现有 Agent 的工具名和默认快讯调用，并验证从工具注册到发起 REST 请求的路径。',
        url: 'https://github.com/infiniflow/ragflow/pull/22814',
      },
      {
        title: 'Normalize the Intel macOS tokenizer architecture for CMake (#22774)',
        note: '修复 Intel Mac 上构建分词器时，Go 的 amd64 与 CMake 和 PCRE2 使用的 x86_64 命名不同，导致架构校验误拒绝兼容库的问题。统一传给 CMake 的架构名，7 项构建脚本用例通过，并验证 CMake 可成功生成构建文件。',
        url: 'https://github.com/infiniflow/ragflow/pull/22774',
      },
      {
        title: 'Use Word metadata to remove generated DOCX tables of contents (#22891)',
        note: '改用 Word 段落样式和目录链接识别自动生成的 DOCX 目录，避免误删紧随目录的正文标题或名为“目录”的页眉页脚。通过原生解析器的 2 项回归子用例，覆盖开启和关闭目录移除时的输出。',
        url: 'https://github.com/infiniflow/ragflow/pull/22891',
      },
      {
        title: "Resolve workflow embeddings in the shared dataset's tenant (#22968)",
        note: '修复工作流已经获准访问团队共享数据集，却无法加载其向量模型配置的问题。检索节点和 Agent 检索工具在数据集所属租户解析模型，同时保留当前调用者的权限校验。PR 记录显示 4 项专项回归通过。',
        url: 'https://github.com/infiniflow/ragflow/pull/22968',
      },
      {
        title: 'Match NumPy’s float64 addition order in PairwiseSum (#23039)',
        note: '将 Go 端的浮点累加顺序与 NumPy 2.4.0 的 float64 求和对齐，解决数值相消和舍入误差造成的结果差异。8 元素回归样例从错误的 0 恢复为 1，10 项专项用例通过。',
        url: 'https://github.com/infiniflow/ragflow/pull/23039',
      },
      {
        title: 'docs: drop stale Python tree references from Go comments (#23300)',
        note: '清理 Go 代码中指向已删除 Python 目录的 82 处注释，方便维护者追溯当前实现。增加构建检查扫描生产和测试代码的注释，防止旧引用再次引入。',
        url: 'https://github.com/infiniflow/ragflow/pull/23300',
      },
      {
        title: 'Require tenant context for canvas dataset retrieval (#22815)',
        note: '修复工作流画布未提供租户时的数据集检索问题。按画布状态或权限上下文确定租户，缺失时在查询数据集前返回。覆盖 Agent 搜索、数据集导航和 Wiki 查询，3 项专项回归通过。',
        url: 'https://github.com/infiniflow/ragflow/pull/22815',
      },
      {
        title: 'Fix OpenDataLoader nested table parsing and duplicate cell text (#23221)',
        note: '修复 Go 版 PDF 解析器忽略 OpenDataLoader 的嵌套表格和重复输出单元格文字的问题。按行列坐标恢复表格结构与合并单元格，4 项专项回归和解析器模块测试通过。',
        url: 'https://github.com/infiniflow/ragflow/pull/23221',
      },
    ],
  },
  {
    name: 'bytedance / deer-flow',
    url: 'https://github.com/bytedance/deer-flow',
    stars: '85k+',
    desc: '字节跳动开源的长程 Agent 框架，通过沙箱、记忆、工具和子 Agent 执行研究、编程与内容生成任务，可接入字节跳动火山引擎豆包、阿里云百炼 Qwen、OpenAI 和 Anthropic 等模型。2026 年 2 月 26 日登顶 GitHub Trending 日榜。',
    prs: [
      {
        title: 'fix(agents): pair tool results with malformed IDs when a sibling shares the name (#7822)',
        note: '模型返回的工具调用缺少 ID 时，同名但未执行的无效调用会妨碍正常结果配对。修正历史消息中的匹配逻辑，并用回归测试验证有效结果能关联到对应调用。',
        url: 'https://github.com/bytedance/deer-flow/pull/7822',
      },
      {
        title: 'fix(models): Refresh the native Gemini setup preset (#8787)',
        note: '更新字节跳动 DeerFlow 的 Google Gemini 原生接入向导，默认使用 Gemini 3.8 Flash，支持输入自定义模型 ID，并修正生成配置中的 SDK 密钥字段。同步更新中英文配置指南，PR 记录显示 311 项相关测试通过。',
        url: 'https://github.com/bytedance/deer-flow/pull/8787',
      },
    ],
  },
  {
    name: 'caddyserver / caddy',
    url: 'https://github.com/caddyserver/caddy',
    stars: '79k+',
    desc: 'Go 编写的跨平台 Web 服务器与反向代理，支持 HTTP/1.1、HTTP/2 和 HTTP/3。可通过 Let’s Encrypt 或 ZeroSSL 自动签发和续期 TLS 证书，Tailscale 官方也提供 Caddy 集成，为 .ts.net 域名获取证书。Docker Hub 官方镜像累计拉取超 7.8 亿次。',
    prs: [
      {
        title: 'fix: prevent read_body deadline from truncating long responses (#8400)',
        note: '读取请求体的空闲超时被错误保留为连接上的硬截止时间，导致长响应还在传输就被截断。修正超时清理，并用回归测试验证修复前后及两种配置分支的行为。',
        url: 'https://github.com/caddyserver/caddy/pull/8400',
      },
    ],
  },
  {
    name: 'nestjs / nest',
    url: 'https://github.com/nestjs/nest',
    stars: '77k+',
    desc: '面向 Node.js 的 TypeScript 后端框架，通过模块、依赖注入和装饰器组织服务，支持 Express 与 Fastify。adidas、Roche Diagnostics 和 Capgemini 的开发者曾在项目的公开讨论中披露实际采用。核心包 @nestjs/common 在 npm 近 30 天下载超 1 亿次。',
    recognition: {
      text: 'v12.6.2 恢复 applyDecorators 组合装饰器的 TypeScript 类型签名，避免类型推断丢失。',
      links: [
        { label: 'v12.6.2', url: 'https://github.com/nestjs/nest/releases/tag/v12.6.2' },
      ],
    },
    prs: [
      {
        title: 'fix(common): restore decorator signatures for applyDecorators (#18710)',
        note: '组合装饰器的推断返回类型混合了构造函数和方法描述符，同一组权限守卫与元数据装饰器用于控制器或处理方法时会触发 TypeScript TS1270。为类、方法和属性声明各自的调用签名，保留装饰器替换类或方法的能力。补齐类型回归，PR 记录显示 7,584 项测试通过。',
        url: 'https://github.com/nestjs/nest/pull/18710',
      },
    ],
  },
  {
    name: 'docling-project / docling',
    url: 'https://github.com/docling-project/docling',
    stars: '70k+',
    desc: 'IBM Research 开源的文档解析框架，可从 PDF、Word、PowerPoint 等文件提取版面与表格结构，供检索和模型训练使用。IBM 与 Red Hat 的 InstructLab 团队曾用它提取训练资料，IBM 还披露了 Red Hat OpenShift 和 IBM Granite 相关集成。2026 年 9 月 20 日登顶 GitHub Trending 日榜，PyPI 近 30 天下载超 430 万次。',
    prs: [
      {
        title: "fix(latex): emit theorem and proof headings with text formatting (#5754)",
        note: '将 LaTeX 的定理和证明标题写成带粗体或斜体的结构化文本，使 Markdown、HTML 和 JSON 正确呈现格式。上游报告 16 项环境解析测试通过。',
        url: 'https://github.com/docling-project/docling/pull/5754',
      },
      {
        title: "fix(latex): keep words apart across spacing and page macros (#5774)",
        note: '修复 LaTeX 的间距、换行或分页命令被移除后，相邻单词黏连的问题。按命令语义保留词间距或段落边界，251 项 LaTeX 测试通过。',
        url: 'https://github.com/docling-project/docling/pull/5774',
      },
      {
        title: "fix(latex): bracket labels for reference and citation macros (#5758)",
        note: '统一 LaTeX 引用和引文命令的导出格式，为原先直接混入正文的标签补上方括号。上游报告 235 项 LaTeX 测试通过。',
        url: 'https://github.com/docling-project/docling/pull/5758',
      },
      {
        title: "fix(latex): expand commands in zero-argument macro definitions (#5757)",
        note: "修复 LaTeX 零参数宏展开后把原始命令写入 Markdown 的问题。将宏展开内容按 LaTeX 解析，覆盖嵌套宏、间距与格式命令。上游报告 235 项 LaTeX 测试通过。",
        url: 'https://github.com/docling-project/docling/pull/5757',
      },
      {
        title: 'fix(latex): drop index entries and resolve glossary macros (#5750)',
        note: '修复 LaTeX 索引参数混入正文、术语引用被输出成内部键名的问题。解析时跳过索引标记，并将术语和缩写引用替换为定义文本。20 项专项回归和 254 项 LaTeX 测试通过。',
        url: 'https://github.com/docling-project/docling/pull/5750',
      },
      {
        title: 'fix: avoid OpenCV FIPS aborts with Databricks opt-out setting (#5430)',
        note: 'Databricks Serverless 将 FIPS 设为明确关闭时，OpenCV 的底层依赖仍可能在 OCR 注册阶段触发 SIGABRT，连关闭 OCR 的任务也受影响。仅在原生依赖加载前处理显式关闭值，并添加进程级回归验证。',
        url: 'https://github.com/docling-project/docling/pull/5430',
      },
      {
        title: 'fix: serialize PDFium rendering in Office backends (+247/-93)',
        note: 'Office 图形与图表转换共用非线程安全的 PDFium，并发处理时可能崩溃。按维护者反馈将六条渲染路径迁移到 docling-parse，保留 RGB 输出，并验证各路径的渲染和异常行为。',
        url: 'https://github.com/docling-project/docling/pull/5377',
      },
      {
        title: 'fix(pdf): report missing pages in the native pipeline (#5554)',
        note: '修复 PDF 后端提前结束时漏页却报告成功的问题。逐页报告缺失页，保留已完成页面及其原始页码和来源信息，零页时让 CLI 返回失败且不写输出。回归覆盖完整、部分和零页三种交付情况，并验证 CLI 的 HTML 输出和退出码。',
        url: 'https://github.com/docling-project/docling/pull/5554',
      },
      {
        title: 'fix(office): emit math-mode LaTeX for OMML symbols (#5667)',
        note: '修复 IBM Research 开源的 Docling 转换 Word 和 PowerPoint 公式时，将箭头等数学符号错误导出为文本模式命令、导致 KaTeX 渲染失败的问题。统一两种格式的数学符号转换，并验证 Markdown 导出。PR 记录显示 14 项专项回归和 311 项本地相关测试通过。',
        url: 'https://github.com/docling-project/docling/pull/5667',
      },
    ],
  },
  {
    name: 'prometheus / prometheus',
    url: 'https://github.com/prometheus/prometheus',
    stars: '67k+',
    desc: '源于 SoundCloud 的时序监控和告警项目，2018 年成为继 Kubernetes 之后第二个从 CNCF 毕业的项目。CNCF 公布的采用者包括 DigitalOcean 与 Uber，AWS 也提供兼容 PromQL 的托管服务。CNCF 2025 年度调查中，77% 的相关受访者已在生产环境使用 Prometheus。',
    recognition: {
      text: 'v3.17.0 修复查询编辑器误判合法 PromQL 的问题，支持末尾带小数点的数字、带下划线的十六进制字面量，以及大小写混用的时长关键字。',
      links: [
        { label: 'v3.17.0', url: 'https://github.com/prometheus/prometheus/releases/tag/v3.17.0' },
      ],
    },
    prs: [
      {
        title: 'web: ui: align literal and duration keyword parsing with PromQL (#20456)',
        note: 'Prometheus 查询编辑器会把后端可执行的十六进制字面量、尾点浮点数或大写时长关键字误报为语法错误。对齐前端解析器与 Go 后端，并测试合法写法、非法输入及普通函数的大小写规则。',
        url: 'https://github.com/prometheus/prometheus/pull/20456',
      },
    ],
  },
  {
    name: 'ClickHouse / ClickHouse',
    url: 'https://github.com/ClickHouse/ClickHouse',
    stars: '50k+',
    desc: '由 Yandex 为网站分析业务研发并开源的 C++ 列式 OLAP 数据库。Cloudflare 的 Ready Analytics 系统基于 ClickHouse，截至 2024 年 12 月存储超过 2 PiB，写入速率达每秒数百万行。ClickHouse 官方披露，其 Google Cloud 配置于 2026 年 3 月 11 日位列 ClickBench 综合榜第 1。',
    prs: [
      {
        title: 'fix: MySQL OK packet size accounting and optional field parsing (#129709)',
        note: '排查 Connector/J 9.x 兼容问题时发现 MySQL OK 包的两个独立缺陷。修正多字节 last_insert_id 的长度计算，以及可选字段缺省时的越界读取，各补一条协议测试。上游合并记录标注纳入 26.11。',
        url: 'https://github.com/ClickHouse/ClickHouse/pull/129709',
      },
      {
        title: 'fix: MOVE PART TO SHARD loses rows when source part is mutated mid-move (#130219)',
        note: '修复 ClickHouse 跨分片迁移数据分片时，源数据分片并发变更可能导致行丢失的问题。回归用例在修复前失败、修复后通过，项目更新日志将其列为关键缺陷修复，并标注纳入 26.12 及后续版本。',
        url: 'https://github.com/ClickHouse/ClickHouse/pull/130219',
      },
    ],
  },
  {
    name: 'milvus-io / milvus',
    url: 'https://github.com/milvus-io/milvus',
    stars: '46.8k+',
    desc: '由 Zilliz 发起的开源向量数据库，已成为 Linux 基金会旗下 LF AI & Data 的毕业项目。支持向量相似度搜索与结构化过滤，可用于 RAG 检索和 Agent 记忆，支持 NVIDIA CAGRA GPU 索引。GitHub 已获超过 4.68 万 Star。',
    prs: [
      {
        title: 'fix: compute fragment compaction row budgets exactly (#56213)',
        note: '修复 Milvus 按数据片段大小折算压实任务的行数预算时，浮点舍入导致预算偏高的问题。改用宽整数乘法和整数除法，在避免中间值溢出的同时精确向下取整。专项回归覆盖 256 MiB 片段与接近 int64 上限的配置，提取出的行数计算函数语句覆盖率达 100%。',
        url: 'https://github.com/milvus-io/milvus/pull/56213',
      },
    ],
  },
  {
    name: 'psf / black',
    url: 'https://github.com/psf/black',
    stars: '42k+',
    desc: 'Python Software Foundation 旗下的自动代码格式化工具，用统一的代码风格减少团队评审中的格式差异。Django、pandas 和 Datadog Agent 集成项目均采用 Black，项目也列出 Dropbox、Lyft、Mozilla 和 Tesla 为使用方。PyPI 近 30 天下载超过 1.1 亿次。',
    prs: [
      {
        title: 'Enable nested bracket hugging in preview mode (#5744)',
        note: '将多行列表或字典作为唯一参数时的紧凑括号排版纳入预览模式，减少多余换行，同时保留默认模式的输出。更新样式文档和回归样例，PR 记录显示 702 项常规测试和 105 项 Jupyter 专项测试通过。',
        url: 'https://github.com/psf/black/pull/5744',
      },
      {
        title: 'Keep bracket hugging consistent with nested magic trailing commas (#5837)',
        note: '修复列表或字典内的尾随逗号已经要求换行时，压平宽度判断仍阻止紧凑括号排版的问题。让嵌套结构遵循同一排版规则，361 项格式化测试通过。',
        url: 'https://github.com/psf/black/pull/5837',
      },
    ],
  },
  {
    name: 'volcengine / OpenViking',
    url: 'https://github.com/volcengine/OpenViking',
    stars: '42k+',
    desc: '由字节跳动火山引擎 Viking 团队发起并维护的 Agent 上下文数据库，统一管理记忆、知识和技能，并提供火山引擎托管接入。2026 年 3 月 14 日登顶 GitHub Trending 日榜。项目的 LoCoMo 基准中，Anthropic Claude Code 接入 OpenViking 后的准确率从 57.21% 升至 80.32%。',
    recognition: {
      text: 'v0.5.6 修复视觉模型调用未继承配置的推理强度，以及资源权限校验未正确限定账号范围的问题。',
      links: [
        { label: 'v0.5.6', url: 'https://github.com/volcengine/OpenViking/releases/tag/v0.5.6' },
      ],
    },
    prs: [
      {
        title: 'fix(config): preserve unset pgvector fields during resolution (#9671)',
        note: '修复集群级 pgvector 配置解析时将默认值误当成显式配置、导致合法连接配置被判为冲突的问题。保留字段的实际设置状态，4 项针对性回归和 65 项运行时配置测试通过。上游 PR 标注由 AI Agent 生成。',
        url: 'https://github.com/volcengine/OpenViking/pull/9671',
      },
      {
        title: "Fix VolcEngine Ark runtime install hint to use volcengine-ark-runtime (#9484)",
        note: "修正 Ark 运行时缺失时的安装提示，指向火山引擎 SDK 实际使用的 PyPI 包。同步和异步客户端各有一项回归测试通过。",
        url: 'https://github.com/volcengine/OpenViking/pull/9484',
      },
      {
        title: "fix(ragfs): keep late path-lock release idempotent after expiry cleanup (#9308)",
        note: "使路径锁租约到期并被后台清理后，调用方再执行释放也能成功完成，避免误报锁不匹配。上游 PR 报告 49 项锁管理测试通过。",
        url: 'https://github.com/volcengine/OpenViking/pull/9308',
      },
      {
        title: 'fix(memory): keep migrated profile events free of unrelated chat logs (#8670)',
        note: '修复历史用户资料迁移为记忆事件时，误存当前会话聊天记录的问题。标记缺少原始会话来源的事件，仅保存摘要。554 项相关测试通过。上游 PR 标注为 AI Agent 全自动生成。',
        url: 'https://github.com/volcengine/OpenViking/pull/8670',
      },
      {
        title: 'fix(vlm): inherit configured reasoning effort in LiteLLM requests (#7703)',
        note: 'VLM 调用经 LiteLLM 发出时，缺省请求参数会让已配置的推理强度失效，模型转而使用自己的默认值。在共享请求构造逻辑中补齐配置继承，并保留调用方显式覆盖的优先级。',
        url: 'https://github.com/volcengine/OpenViking/pull/7703',
      },
      {
        title: 'fix(acl): reject principals outside the resource account (#8117)',
        note: '跨账号 ACL 操作曾返回成功，但账号隔离使这些授权实际无法生效。统一校验授权主体的账号归属，让无效配置在写入前返回明确错误，并保持本账号授权语义。',
        url: 'https://github.com/volcengine/OpenViking/pull/8117',
      },
      {
        title: 'fix(gateway): recover from malformed streamed Anthropic tool arguments (#8142)',
        note: 'Anthropic 流式工具参数包含非法 JSON 转义时，网关原先会中断整条响应。为网关托管的工具调用增加解析恢复，仍无法解析时将错误交回模型，并在既有工具调用限额内继续处理。',
        url: 'https://github.com/volcengine/OpenViking/pull/8142',
      },
      {
        title: 'fix(gateway): make token counting independent of session tool state (#8866)',
        note: '将 Token 计数与会话工具状态隔离，避免 Claude Code 查询上下文时重复计入网关工具，并让带工具的计数与实际请求一致。PR 记录显示网关套件 1,525 项测试通过。',
        url: 'https://github.com/volcengine/OpenViking/pull/8866',
      },
      {
        title: 'fix(session): schedule auto-commit when installing a policy after capture (#8888)',
        note: '修复首批消息先于自动提交策略写入时，已达到阈值的会话仍漏掉提交的问题。策略安装后重新检查积压，并复用消息写入的调度逻辑，30 项策略相关单元测试通过。',
        url: 'https://github.com/volcengine/OpenViking/pull/8888',
      },
      {
        title: 'dsh-memory-plugin: make bundled-skill test compatible with DSH 0.2.3 (#8965)',
        note: '修复火山引擎 OpenViking 的记忆插件在 DeepSeek Harness 0.2.3-alpha.4 上的技能发现测试失败。更新测试夹具以支持新版宿主接口，在新版通过 6 项专项测试，旧版依赖下 63 项插件测试通过。',
        url: 'https://github.com/volcengine/OpenViking/pull/8965',
      },
      {
        title: 'fix(compile): publish cache shards with Windows extended-length paths (#8858)',
        note: '修复 Windows 路径超过 260 字符时，模型已有输出但编译无法发布缓存分片的问题。让缓存和本地沙箱文件操作支持 Windows 长路径，覆盖读写与列举，2 项专项回归和 113 项相关测试通过。',
        url: 'https://github.com/volcengine/OpenViking/pull/8858',
      },
      {
        title: 'fix(ragfs): keep path lock heartbeats running across stalled owners (#8422)',
        note: '修复 RAGFS 中一个路径锁持有者阻塞时，其他持有者的租约也无法续期的问题。按租约独立调度续期和过期清理，保留锁互斥保障。真实文件系统回归通过，RAGFS 另有 491 项库测试和 25 项集成测试通过。',
        url: 'https://github.com/volcengine/OpenViking/pull/8422',
      },
      {
        title: 'fix(magpie): ignore Codex runtime items in Responses turn detection (#9041)',
        note: '修复 OpenViking 的 Magpie 插件将 OpenAI Codex 的运行时上下文和设置更新误判为用户轮次的问题。模型请求保留这些信息，记忆注入与采集只定位真实提问。202 项相关测试通过。',
        url: 'https://github.com/volcengine/OpenViking/pull/9041',
      },
      {
        title: 'fix(dsh-memory-plugin): keep test home helper inside the plugin (#9180)',
        note: '修复 OpenViking 的 DeepSeek Harness 记忆插件被复制到独立目录测试时，4 个测试入口因依赖仓库外部文件而无法启动的问题。将测试辅助文件随插件打包，并增加检查防止再次引入外部相对依赖。独立环境通过 59 项兼容性测试，插件套件 64 项通过。',
        url: 'https://github.com/volcengine/OpenViking/pull/9180',
      },
      {
        title: 'fix(retrieval): count recall requests for dedup cooldown (#8925)',
        note: '修复一次用户交互产生多条工具消息时，记忆召回去重窗口提前到期的问题。改按召回请求计数，确保已返回的记忆在配置的 N 次召回内不重复出现。使用真实 AGFS 存储验证了 1 次和 5 次窗口，以及到期后恢复召回。',
        url: 'https://github.com/volcengine/OpenViking/pull/8925',
      },
    ],
  },
  {
    name: 'HKUDS / LightRAG',
    url: 'https://github.com/HKUDS/LightRAG',
    stars: '40k+',
    desc: '结合知识图谱与向量检索的 RAG 框架，既能匹配语义相近的文本，也可沿实体关系检索，对应论文收录于 Findings of EMNLP 2025。官方实现支持 OpenAI、Microsoft Azure OpenAI、Google Gemini 和 AWS Bedrock 接入。2025 年 4 月 8 日位列 GitHub Trending 日榜第 2，PyPI 近 30 天下载超 16 万次。',
    recognition: {
      text: 'v1.5.8 修复文本切块的溯源偏移和配置项布尔值解析。v1.5.9 候选版加入 RAGAS 导出结果的配对比较和 Bedrock 嵌入模型支持，并修复 Redis 文档分页顺序和问答缓存失效问题。',
      links: [
        { label: 'v1.5.8', url: 'https://github.com/HKUDS/LightRAG/releases/tag/v1.5.8' },
        { label: 'v1.5.9rc1', url: 'https://github.com/HKUDS/LightRAG/releases/tag/v1.5.9rc1' },
        { label: 'v1.5.9rc2', url: 'https://github.com/HKUDS/LightRAG/releases/tag/v1.5.9rc2' },
      ],
    },
    prs: [
      {
        title: 'fix(parser): read Word wrappers inside OMML equations and unify equation walkers (#5487)',
        note: '解析 Word 公式时保留修订插入、字段结果和超链接里的可见内容，避免公式漏项。统一正文、表格和旧版提取器的公式解析规则，上游报告 1,563 项相关测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5487',
      },
      {
        title: "Add OpenAI-compatible /v1 chat completions and models routes (#5301)",
        note: '新增 OpenAI 兼容的模型列表和聊天补全接口，支持普通响应、SSE 流式输出及检索模式选择，让 OpenAI 生态客户端直接接入 LightRAG。上游报告 687 项 API 路由测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5301',
      },
      {
        title: 'Install the observability extra in the official Docker images (#5140)',
        note: '为标准和精简两套官方 Docker 构建配置加入 Langfuse 客户端，方便部署后启用追踪。凭据已配置但客户端缺失时，给出可见告警。119 项相关测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5140',
      },
      {
        title: 'fix(chunker): verify token-window positions before attaching provenance (#4463)',
        note: '固定 token 窗口跨越 UTF-8 边界时，重复文本可能让来源标记指向错误位置。先校验窗口的解码锚点和映射，再写入溯源区间，无法可靠定位时省略区间。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4463',
      },
      {
        title: 'Use shared boolean parsing for reranking and JSON extraction defaults (+73/-2)',
        note: '重排和 JSON 实体抽取曾只接受 true，导致设置为 1、yes 或 on 时功能依然关闭。改用项目共享的布尔解析逻辑，并测试常用值和错误值告警。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4600',
      },
      {
        title: 'Support Cohere Embed v4 and model ARNs in Bedrock embeddings (#4728)',
        note: '修复 LightRAG 接入 AWS Bedrock 时误判推理配置 ID 和模型 ARN、错误解析 Cohere Embed v4 向量的问题，使单条和批量文本都能正确生成向量。提交记录显示 308 项相关离线测试通过，合并前还在真实 Bedrock 环境验证了 256、512、1024 和 1536 四种输出维度。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4728',
      },
      {
        title: 'Filter dangling edges from capped Neo4j fallback graphs (#4732)',
        note: 'Neo4j 在缺少 APOC 时使用备用遍历，达到节点上限后可能返回指向未入选节点的边。遍历结束后按实际返回的节点过滤边，保证子图可供下游直接使用。回归场景验证了 3 个节点只保留 2 条有效边，62 项相关离线测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4732',
      },
      {
        title: 'Report truncated neighbor scans in the Neo4j fallback (#4733)',
        note: '修复 Neo4j 备用遍历达到每个节点 1,000 条关系的扫描上限时，结果可能被误标为完整的问题。通过额外探测一条关系标记结果是否截断，遍历仍只处理前 1,000 条。PR 记录显示 64 项相关离线测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4733',
      },
      {
        title: 'Stabilize Redis document pagination with an ID tiebreaker (#4778)',
        note: '修复多篇文档排序值相同时，Redis 扫描顺序变化导致相邻页面重复或漏掉文档的问题。以文档 ID 作为次排序键，使结果与 MongoDB 和 PostgreSQL 一致。覆盖升序和降序翻页，PR 记录显示 492 项相关离线测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4778',
      },
      {
        title: 'Preserve literal HTML escapes in inserted document text (#4786)',
        note: '修复文档入库时提前解码 HTML 实体、改变原始文本与 URL 参数的问题。统一直接文本、自定义分块和自定义知识图谱的文本清理规则，并验证入库后的内容。PR 记录显示 1,679 项相关离线测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4786',
      },
      {
        title: 'Invalidate query-answer cache with a per-workspace corpus version (#4875)',
        note: '修复知识库更新后仍可能返回旧答案的问题。为每个工作区维护语料版本，纳入查询答案缓存键，让文档增删和图谱更新后自动重新检索，无需在写入时扫描清理旧缓存。PR 记录显示 6 项专项回归和 1,389 项 LLM 模块测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4875',
      },
      {
        title: 'Add paired comparison for exported RAGAS evaluation runs (#4994)',
        note: '为 LightRAG 增加离线 RAGAS 评测对比工具，按用例 ID 或原始问题匹配两轮结果，报告逐题分数变化、新增失败和未匹配样本。支持在 CI 中设置指标下降与新增失败阈值，无需重新调用模型。评测套件 43 项测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4994',
      },
      {
        title: 'fix(docx): nest numbered families under outlined unnumbered headings (#5008)',
        note: '修复 LightRAG 解析 Word 时把无编号标题和其编号子章节识别成同级的问题。按文档大纲还原连续编号章节的父子关系，让分块保留完整的章节路径，同时保留显式大纲和已有的内部层级。9 项专项回归和 1,220 项 DOCX 解析测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5008',
      },
      {
        title: 'Fix native Markdown table header loss when </thead> is omitted (#5104)',
        note: '修复原生 Markdown 解析遇到合法省略表头结束标签的 HTML 表格时丢失表头的问题，确保分块可继续复用原表头。11 项专项回归和 2,374 项解析及分块测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5104',
      },
      {
        title: 'Use short explicit IDs for Markdown image scanner stress cases (#5107)',
        note: '为 Markdown 图片扫描的长输入压力测试配置短 ID，避免 Windows 测试进程的环境变量长度限制使测试无法启动。保留内存断言，10 项专项检查和 336 项 Markdown 解析测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5107',
      },
      {
        title: 'Add optional source-document coverage metrics to RAGAS evaluation (#4998)',
        note: '为离线 RAGAS 评测补充来源文档覆盖指标，按文档去重后统计召回率、必需来源命中和可选精确率，便于定位检索漏掉的来源。无需调用模型，评测与文档检查套件共 52 项通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/4998',
      },
      {
        title: 'Keep final HTML table row when its optional end tag is omitted (#5105)',
        note: '修复 LightRAG 对大表格分块时，末行合法省略 HTML 行结束标签便被丢弃的问题，避免合计等关键数据在入库时遗漏。3 项专项回归覆盖不同的表体结束方式，分块与多模态处理相关套件共 589 项测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5105',
      },
      {
        title: 'Fix blank HTML table header detection with quoted > in attributes (#5110)',
        note: '修复 LightRAG 将带有大于号属性值的空白 HTML 表头误判为有内容的问题。改用 HTML 解析器提取可见文本，保留表格结构，避免分块重复插入空表头。2 项专项回归和 495 项解析相关测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5110',
      },
      {
        title: 'Fix HTML table row count for rows covered entirely by rowspans (#5112)',
        note: '修复 HTML 表格中整行都由上方跨行单元格占据时，解析结果少算行数的问题。原生 Markdown 和 MinerU 共用的解析器均受益，14 项专项回归和 2,310 项解析测试通过。',
        url: 'https://github.com/HKUDS/LightRAG/pull/5112',
      },
    ],
  },
  {
    name: 'istio / istio',
    url: 'https://github.com/istio/istio',
    stars: '38.5k+',
    desc: '由 Google、IBM 和 Lyft 的 Envoy 团队共同发起的服务网格，为 Kubernetes 应用提供流量管理、服务间安全和可观测性。2023 年成为 CNCF 毕业项目，毕业时已获得超过 20 家供应商的支持，Microsoft 也加入了 Istio 社区。',
    prs: [
      {
        title: 'Refresh Gateway API status after revision tag changes (#62970)',
        note: '修复 Istio 滚动升级中 revision tag 切换后，Gateway 和 ListenerSet 状态及关联路由数可能滞留在旧版本的问题。新接管的控制器会重新发布状态。覆盖 Istio Gateway 与 Agentgateway 两条路径，5 个相关 Go 包测试通过，专项回归连续运行 10 次通过。',
        url: 'https://github.com/istio/istio/pull/62970',
      },
    ],
  },
  {
    name: 'Tencent / WeKnora',
    url: 'https://github.com/Tencent/WeKnora',
    stars: '38k+',
    desc: '腾讯开源的 LLM 知识库平台，涵盖文档入库、检索问答、Agent 和 Wiki，可接入企业微信、腾讯云 COS、阿里云 OSS、AWS S3 与火山引擎 TOS。v0.5.2 的 Wiki 入库支持 4 万份文档规模的知识库。2025 年 11 月 1 日登顶 GitHub Trending 日榜。',
    recognition: {
      text: 'v0.9.1 修复火山引擎 TOS 文件因底层对象流不支持跳转而无法预览或下载的问题。',
      links: [
        { label: 'v0.9.1', url: 'https://github.com/Tencent/WeKnora/releases/tag/v0.9.1' },
      ],
    },
    prs: [
      {
        title: 'fix: decode knowledge TXT previews as UTF-8 (#6078)',
        note: '修复知识库预览 GBK 或 UTF-16 文本时的乱码。TXT 预览统一转为 UTF-8，保留字节范围读取，下载仍提供原始文件。上游报告 6 项预览回归子测试通过。',
        url: 'https://github.com/Tencent/WeKnora/pull/6078',
      },
      {
        title: "fix: reclaim idle Docker sandboxes on a schedule (#5878)",
        note: "每 5 分钟按空闲期限回收闲置 Docker 沙箱，并对单个 Docker 守护进程的托管容器数量施加上限，默认 16 个。四个沙箱相关 Go 包通过常规测试和竞态检测。",
        url: 'https://github.com/Tencent/WeKnora/pull/5878',
      },
      {
        title: "fix(sandbox): allow force delete when provider inventory is unverifiable (#6889)",
        note: "修复沙箱主机失联时，管理员无法清理残留配置的问题。仅在无法核实沙箱清单时允许显式强制清理，已确认运行中的沙箱继续受保护。服务和处理器测试通过。",
        url: 'https://github.com/Tencent/WeKnora/pull/6889',
      },
      {
        title: 'fix(wiki): restore Chinese keyword search and drop unused indexes (#6901)',
        note: '修复 PostgreSQL 全文检索无法匹配连续中文子串的问题。Wiki 标题、内容和别名改用子串匹配，保留标题的三元组索引，移除 5 个无效或冗余索引。已验证中文检索、索引命中和迁移回滚。',
        url: 'https://github.com/Tencent/WeKnora/pull/6901',
      },
      {
        title: 'fix: stream TOS files without unsupported seeking (+85/-1)',
        note: '对象存储 SDK 声明了 Seek，但底层响应流不能跳转，文件预览因而返回 HTTP 500。接入既有流式响应路径，保留校验和资源清理，并用实际 SDK 验证预览和下载行为。',
        url: 'https://github.com/Tencent/WeKnora/pull/5732',
      },
      {
        title: 'fix(docreader): stabilize XLSX percent-format comparisons (#5999)',
        note: '修复 XLSX 百分比测试因两次保存时间不同而误报的问题。重写后的文件按 ZIP 成员与内容比较，忽略修改时间，并保留对原始分数值和未改写文件的严格断言。',
        url: 'https://github.com/Tencent/WeKnora/pull/5999',
      },
      {
        title: 'fix: preserve MinerU image page locators through ingestion (#5558)',
        note: '修复图文混排 PDF 入库后，后续页的图片可能被归到前一页的问题。将 MinerU 的显式页码贯穿解析、缓存和入库，并校正分段 PDF 合并时的页码偏移。',
        url: 'https://github.com/Tencent/WeKnora/pull/5558',
      },
      {
        title: 'fix: support KB-scoped knowledge reparse routes (#5538)',
        note: '修复知识库内单文档和批量重解析接口返回 404 的问题。复用原有处理器和写权限校验，回归覆盖成功派发、知识库不匹配和只读用户被拒绝的场景。',
        url: 'https://github.com/Tencent/WeKnora/pull/5538',
      },
      {
        title: 'fix: rearm durable wiki work despite fresh retry spans (#5670)',
        note: 'Wiki 导入的重试心跳可能掩盖已经丢失的唤醒信号，让任务持续挂起。先检查持久化任务状态，再决定是否重新触发消费，保留原有 48 小时过期规则与每个知识库的限流。',
        url: 'https://github.com/Tencent/WeKnora/pull/5670',
      },
      {
        title: 'fix: clarify DocReader SSRF allowlist errors for web imports (#5737)',
        note: '完善网页导入被 DocReader 拒绝时的诊断信息，帮助运维区分配置来自哪个服务。两种 gRPC 读取接口均返回明确的拒绝原因，沿用既有安全校验。',
        url: 'https://github.com/Tencent/WeKnora/pull/5737',
      },
    ],
  },
  {
    name: 'qdrant / qdrant',
    url: 'https://github.com/qdrant/qdrant',
    stars: '35k+',
    desc: 'Rust 编写的分布式向量数据库，支持混合检索、过滤和分组。HubSpot 使用 Qdrant 执行语义搜索，其检索平台承载逾 200 亿条向量，服务 38 个以上团队。Qdrant 官方公布的生产使用方还包括 Canva、博世和罗氏。',
    prs: [
      {
        title: 'Trigger optimizers after snapshot unproxies segments (#12261)',
        note: '修复创建快照期间发生写入时，快照结束后分片优化无法及时启动的问题。快照完成后重新通知优化器，避免合并任务一直等到下一次写入。两组相关测试共 14 项通过。',
        url: 'https://github.com/qdrant/qdrant/pull/12261',
      },
      {
        title: "Validate resharding transfer target and scale-up finish replica state (#12182)",
        note: "给集群重分片增加迁移目标和扩容完成状态校验，避免迁移发往错误分片，或在新副本仍不可用时提前完成扩容。",
        url: 'https://github.com/qdrant/qdrant/pull/12182',
      },
      {
        title: "Abort registered shard transfers when dropping shards (#12183)",
        note: "在移除分片时同步结束已登记的迁移，避免旧迁移的清理操作把后来复用同一 ID 的新分片标记为失效。覆盖删除分片键、缩容完成和扩容取消三条路径。",
        url: 'https://github.com/qdrant/qdrant/pull/12183',
      },
      {
        title: 'Make consensus transfer start replay-safe when destination is recovering (#12181)',
        note: '修复目标副本正在恢复时，节点中途崩溃可能导致分片迁移无法重放、集群状态不一致的问题。调整迁移登记与副本状态的写入顺序，兼顾混合版本集群，补齐各中断点及节点重启后的共识回归测试。',
        url: 'https://github.com/qdrant/qdrant/pull/12181',
      },
      {
        title: 'test(model_testing): count zero-point optimizations when waiting for optimizer (#12033)',
        note: '修复模型测试把已完成但处理了 0 个数据点的优化误判为未运行、导致 30 秒超时的问题。根据已完成次数判断优化器进度，原有失败用例可通过，13 项模型测试通过。',
        url: 'https://github.com/qdrant/qdrant/pull/12033',
      },
      {
        title: "Skip non-local shards when refreshing payload index schema after partial recovery (#12092)",
        note: "修复局部分片快照恢复后刷新索引架构时访问远端分片，导致恢复在本地数据已就位后仍报错的问题。89 项集合模块集成测试通过。",
        url: 'https://github.com/qdrant/qdrant/pull/12092',
      },
      {
        title: 'Fix cosine normalization overflow for large query vectors (#12099)',
        note: '修复超大查询向量做余弦归一化时浮点溢出、导致相似度评分全部变为零的问题。溢出时切换到双精度计算，覆盖 4、16 和 32 维回归用例，33 项相关单元测试通过。',
        url: 'https://github.com/qdrant/qdrant/pull/12099',
      },
      {
        title: 'fix: group-by silently returns empty results (#11370)',
        note: '遇到不支持的 payload 值时，分组检索可能耗尽候选预算并返回空结果，调用方会误以为没有命中。定位候选处理的失败分支，补上修复前失败、修复后通过的回归用例。',
        url: 'https://github.com/qdrant/qdrant/pull/11370',
      },
      {
        title: 'fix: RecommendBestScore applies score_threshold in the wrong direction (#11350)',
        note: '推荐排序在欧氏距离下仍使用相似度的阈值方向，导致本应通过的结果被过滤。让比较方向取决于距离度量，并通过回归测试验证阈值边界。',
        url: 'https://github.com/qdrant/qdrant/pull/11350',
      },
      {
        title: 'Align keyword payload block intervals to UTF-8 boundaries (#11788)',
        note: '修复多字节关键词的公共前缀落在 UTF-8 字符内部时，索引块统计少算匹配记录的问题。统计前先对齐字符边界，使 HNSW 按实际命中量判断索引块大小。3 种存储场景的回归通过，映射索引模块共 49 项测试通过。',
        url: 'https://github.com/qdrant/qdrant/pull/11788',
      },
      {
        title: 'Fix missing geo index matches for wide antimeridian bounding boxes (#11927)',
        note: '修复跨国际日期变更线的宽范围查询在粗粒度 Geohash 下漏掉地理索引命中的问题。无法完整覆盖时回退到下一档精度，地理索引模块 51 项测试和索引集成套件 8 项测试通过。',
        url: 'https://github.com/qdrant/qdrant/pull/11927',
      },
      {
        title: 'test: allow more time for shard transfer failure reporting on Windows CI (#11982)',
        note: '将 Windows CI 中分片传输失败报告的测试等待时间从 10 秒延长到 30 秒，为退避重试预留时间，减少偶发超时。原有中止信号和集合状态断言继续执行，修改后的 4 项相关集成测试在 Linux WSL 通过。',
        url: 'https://github.com/qdrant/qdrant/pull/11982',
      },
    ],
  },
  {
    name: 'promptfoo / promptfoo',
    url: 'https://github.com/promptfoo/promptfoo',
    stars: '28.2k+',
    desc: '已加入 OpenAI 的开源 LLM 评测工具，支持在本地和 CI 中用同一组用例比较模型、提示词与 Agent 输出。OpenAI 官方迁移指南将其推荐为原 Evals 工作流的替代工具，并披露超过 25% 的《财富》美国 500 强企业使用 Promptfoo。',
    prs: [
      {
        title: 'fix: select-best criteria are not rendered with test vars (#12079)',
        note: '修复 select-best 比较评测时将未渲染的模板变量交给裁判模型的问题，使模型按当前用例的实际条件评选输出。覆盖比较断言的运行时回归，并同步更新评测配置文档。',
        url: 'https://github.com/promptfoo/promptfoo/pull/12079',
      },
    ],
  },
  {
    name: 'PrefectHQ / fastmcp',
    url: 'https://github.com/PrefectHQ/fastmcp',
    stars: '28k+',
    desc: 'Prefect 维护的 Python MCP 框架，可将 Python 函数和 OpenAPI 描述转为 MCP 工具，也支持发布资源与提示模板。Anthropic 将 FastMCP 1.0 纳入官方 MCP Python SDK。2026 年 7 月 20 日位列 GitHub Trending 日榜第 8，PyPI 近 30 天下载超 6,800 万次。',
    recognition: {
      text: 'v4.2.0 修复带会话参数的 MCP 资源注册失败。v4.2.5 修复 OpenAPI Cookie 参数传入数组或对象时的序列化错误。',
      links: [
        { label: 'v4.2.0', url: 'https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.0' },
        { label: 'v4.2.5', url: 'https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.5' },
      ],
    },
    prs: [
      {
        title: 'fix: `session: UserSession` on a resource or resource template fails at registration (#6198)',
        note: '带 UserSession 依赖的 MCP 资源和资源模板会在注册阶段报错。修复资源注册与会话依赖注入的衔接，让这些资源可以正常注册，并在调用时访问会话上下文。',
        url: 'https://github.com/PrefectHQ/fastmcp/pull/6198',
      },
      {
        title: 'fix: from_openapi: cookie parameters with array/object values send Python repr strings (+242/-8)',
        note: '从 OpenAPI 生成的工具把数组和对象 Cookie 参数发成 Python 对象的显示文本，后端难以按协议解析。修正结构化参数的序列化，补上请求回归测试。',
        url: 'https://github.com/PrefectHQ/fastmcp/pull/6171',
      },
    ],
  },
  {
    name: 'rollup / rollup',
    url: 'https://github.com/rollup/rollup',
    stars: '26k+',
    desc: '面向 JavaScript ES 模块的打包器，提供摇树优化、代码分割和多格式输出。Vite 7 使用 Rollup 进行生产构建，Google 开源的 Web Components 库 Lit 也在构建配置中使用 Rollup。npm 的 rollup 包近 30 天下载超 7.1 亿次。',
    recognition: {
      text: 'v4.68.9 修复分块哈希计算中的依赖引用顺序。v4.69.0 让通过 API 加载配置时也能应用传入的环境选项。v5.0.3 点名记录对象属性用作模板标签时的构建崩溃修复。',
      links: [
        { label: 'v4.68.9', url: 'https://github.com/rollup/rollup/releases/tag/v4.68.9' },
        { label: 'v4.69.0', url: 'https://github.com/rollup/rollup/releases/tag/v4.69.0' },
        { label: 'v5.0.3', url: 'https://github.com/rollup/rollup/releases/tag/v5.0.3' },
      ],
    },
    prs: [
      {
        title: 'Prevent entry chunks from exposing exports of other entries (#6806)',
        note: '修复入口模块互相引用时，打包产物错误暴露其他入口导出的问题，避免 CommonJS 的默认函数导出变成对象。上游报告 1,308 项功能测试和 1,244 项分块输出测试通过。PR 标注由 AI Agent 编写。',
        url: 'https://github.com/rollup/rollup/pull/6806',
      },
      {
        title: "Defer tagged template call interaction until after binding (#6767)",
        note: "修复使用对象属性作为模板标签时可能触发的构建崩溃。在绑定完成后再分析调用，避免访问尚未绑定的节点。上游报告 6,239 项测试通过，v5.0.3 发布说明点名。",
        url: 'https://github.com/rollup/rollup/pull/6767',
      },
      {
        title: 'Preserve dependency reference order in chunk hashes (#6686)',
        note: '调整间接依赖的导入顺序后，父 chunk 内容可能变化但文件名哈希不变，带来旧缓存命中的风险。将重复引用的位置和目标纳入哈希计算，并补齐间接依赖重排回归。PR 记录显示 5,685 项 Node 测试通过。',
        url: 'https://github.com/rollup/rollup/pull/6686',
      },
      {
        title: 'Apply environment options when loading Rollup configs programmatically (#6690)',
        note: '修复 JavaScript API 加载 Rollup 配置时忽略环境变量选项的问题。复用 CLI 的解析逻辑，在配置执行前写入环境变量，使自定义构建脚本能像命令行一样按环境选择入口或构建参数。新增 ESM 和 CommonJS 两种配置的回归用例，PR 记录显示 249 项相关测试通过。',
        url: 'https://github.com/rollup/rollup/pull/6690',
      },
    ],
  },
  {
    name: 'HKUDS / RAG-Anything',
    url: 'https://github.com/HKUDS/RAG-Anything',
    stars: '25k+',
    desc: '香港大学数据科学团队开源的多模态 RAG 框架，基于 LightRAG 统一索引和检索文本、图片、表格与公式。支持 IBM Research 开源的 Docling 和 MinerU 作为解析器，官方示例接入 OpenAI 的视觉和向量模型。GitHub 已获超过 2.5 万 Star。',
    prs: [
      {
        title: 'Honor multimodal KG skip mode during individual retries (#509)',
        note: '修复多模态批量写入失败、回退为逐项重试时丢失知识图谱跳过设置的问题。让内置处理器在重试时继续跳过实体和关系抽取，并保留可检索的内容块。使用真实本地存储验证 4 项专项用例。',
        url: 'https://github.com/HKUDS/RAG-Anything/pull/509',
      },
    ],
  },
  {
    name: 'apache / rocketmq',
    url: 'https://github.com/apache/rocketmq',
    stars: '22.6k+',
    desc: '源于阿里巴巴高并发电商业务的 Apache 顶级项目。阿里云提供兼容 Apache RocketMQ 核心 API 的托管服务 ApsaraMQ for RocketMQ。项目以万亿级消息为设计目标，用于异步解耦和突发流量缓冲。',
    prs: [
      {
        title: 'fix: CompressionType.of fails under the Turkish locale (#11514)',
        note: 'RocketMQ 用系统地区规则转换压缩算法名称，土耳其语环境会把合法的 zlib 识别为未知类型。改用固定地区规则，并用土耳其语环境验证修复。',
        url: 'https://github.com/apache/rocketmq/pull/11514',
      },
    ],
  },
  {
    name: 'redis / go-redis',
    url: 'https://github.com/redis/go-redis',
    stars: '22k+',
    desc: 'Redis 官方支持的 Go 客户端，支持 Cluster、Sentinel、流水线和发布订阅。CNCF 的持续交付项目 Argo CD 在源码中直接使用 go-redis v9。Go Packages 收录的 v9 主包导入记录超过 1.6 万条。',
    recognition: {
      text: 'v9.24.0 避免连接被拒绝后重复执行拨号重试，默认配置下报错等待从约 1.7 秒缩短到 0.4 秒。v9.24.1 修复游标迭代时批量读取重复返回已读元素的问题。',
      links: [
        { label: 'v9.24.0', url: 'https://github.com/redis/go-redis/releases/tag/v9.24.0' },
        { label: 'v9.24.1', url: 'https://github.com/redis/go-redis/releases/tag/v9.24.1' },
      ],
    },
    prs: [
      {
        title: "fix(build): avoid generic instantiation for client cleanups (#4544)",
        note: "移除客户端清理路径中造成代码膨胀的泛型实例化，缓解低内存构建环境的压力。上游编译检查中，go.shape 函数由 3,063 个降到 72 个，抽样的 Redis 命令包装函数由 24 个降为 0。",
        url: 'https://github.com/redis/go-redis/pull/4544',
      },
      {
        title: 'fix: proto — no nesting depth limit when reading RESP3 replies (#4296)',
        note: '为 go-redis 的 RESP3 回复解析增加嵌套深度上限，保护客户端处理异常输入时的稳定性。补齐深度边界测试，修复前后对比的 6 类解析基准中，每次操作的内存分配量与次数相同。',
        url: 'https://github.com/redis/go-redis/pull/4296',
      },
      {
        title: 'fix(pool): wait for idle reauthentication (#4313)',
        note: '凭据轮换期间，暂不可用的空闲连接在池已满时会触发连接池耗尽错误。只有在硬上限已满时才等待重认证，仍有容量时继续拨号，保留常规获取路径。',
        url: 'https://github.com/redis/go-redis/pull/4313',
      },
      {
        title: 'fix(tx): discard uncleared transaction state (#4316)',
        note: '事务退出时若无法确认清理成功，连接留在池中会污染后续请求。明确检查事务清理结果，并将状态无法确认的连接移出连接池，保留原始事务错误。',
        url: 'https://github.com/redis/go-redis/pull/4316',
      },
      {
        title: 'fix: multidb — FD outcomes settle into the window after a reselect of the active member (#4283)',
        note: 'MultiDB 切换活跃节点后，旧请求的迟到结果可能被计入新一轮熔断和故障检测。把异步结果与发起时的故障切换周期关联，避免旧结果干扰当前节点的健康判断。',
        url: 'https://github.com/redis/go-redis/pull/4283',
      },
      {
        title: 'fix(pool): return acquired idle connections (#4322)',
        note: '空闲连接扫描在最后一次尝试已拿到可用连接时，仍可能误报连接池耗尽，并让连接滞留在占用状态。获取成功即返回，测试覆盖 FIFO、LIFO 两种策略和 Get、TryGet 两个入口。',
        url: 'https://github.com/redis/go-redis/pull/4322',
      },
      {
        title: 'fix: reselect after endpoint dial exhaustion (#4331)',
        note: '单个地址拨号耗尽后，集群路由曾提前退出，错过拓扑更新后已经可用的候选节点。保留有界的重选机会，并按只读路由规则选择 SCAN 的候选副本。',
        url: 'https://github.com/redis/go-redis/pull/4331',
      },
      {
        title: 'fix(retry): stop replaying failed dial sequences (#4304)',
        note: '命令或路由的外层重试会反复启动同一地址已耗尽的拨号序列，放大连接失败时的等待。按连接获取过程记录已耗尽的地址，同时保留尝试其他节点的机会。',
        url: 'https://github.com/redis/go-redis/pull/4304',
      },
      {
        title: 'fix(scan): resume Vals from the iterator position (#4428)',
        note: '修复先调用 Next 或提前退出 range 后，再调用 Vals 会从当前页开头重复返回键的问题。统一迭代位置并在交付每个键前推进游标，保证续扫从下一项开始。补齐两种续扫场景的回归测试，并在 Redis 8.12 集群环境验证。',
        url: 'https://github.com/redis/go-redis/pull/4428',
      },
    ],
  },
  {
    name: 'bytecodealliance / wasmtime',
    url: 'https://github.com/bytecodealliance/wasmtime',
    stars: '18k+',
    desc: 'Bytecode Alliance 开发的 WebAssembly 运行时，提供 Cranelift 编译器和 WASI 接口。联盟由 Mozilla、Fastly、Intel 和 Red Hat 共同发起。Shopify 曾在生产中采用，Fastly Compute 的官方文档也确认使用 Wasmtime 执行边缘代码，1.0 发布时已累计处理万亿级请求。',
    prs: [
      {
        title: 'fix: Copying collector grow-vs-collect heuristic compares against the whole heap (#15207)',
        note: '复制式 GC 判断该扩堆还是回收时，将阈值与整个堆比较，偏离了实际可用的活动半空间容量。按活动半空间修正判断，并验证触发条件的边界。',
        url: 'https://github.com/bytecodealliance/wasmtime/pull/15207',
      },
      {
        title: 'fix: Core dumps of custom-page-size memories truncate their data and declare the wrong size (#15275)',
        note: '自定义页大小的 Wasm 内存在生成 core dump 时会丢失尾部数据，转储中的尺寸声明也不准确。补齐页大小元数据与末尾数据，回归覆盖自定义页大小。',
        url: 'https://github.com/bytecodealliance/wasmtime/pull/15275',
      },
    ],
  },
  {
    name: 'opensandbox-group / OpenSandbox',
    url: 'https://github.com/opensandbox-group/OpenSandbox',
    stars: '17k+',
    desc: '阿里巴巴发起并捐献给 Linux Foundation 旗下 AAIF 的 Agent 隔离执行平台，支持 Docker 和 Kubernetes，提供 Python、TypeScript、Java、Go 等 SDK。官方在阿里云 ACK 双节点环境进行串行验证，103 次运行时创建的中位耗时为 39.43 ms。',
    recognition: {
      text: '1.3.0 将旧版 SSE 的解析改为线性处理，修复带 UTF-8 BOM 的响应丢失首个事件，并让专用 Pod 的元数据更新正确反映到 Kubernetes。',
      links: [
        { label: '1.3.0', url: 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.0' },
        { label: '1.3.0-rc.1', url: 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.0-rc.1' },
        { label: '1.3.0-rc.3', url: 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.0-rc.3' },
        { label: '1.3.0-rc.4', url: 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.0-rc.4' },
        { label: '1.3.1-rc.1', url: 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.1-rc.1' },
        { label: '1.3.1-rc.2', url: 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.1-rc.2' },
        { label: '1.3.1-rc.3', url: 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/release-1.3.1-rc.3' },
      ],
    },
    prs: [
      {
        title: "test(sdk-kotlin): wait for reconcile tick in forced shutdown pool test (#3997)",
        note: '修复 Kotlin SDK 中强制关闭沙箱池测试的竞争，等待协调周期结束后再校验清理状态。目标测试连续重复 2,000 次通过，沙箱池 61 项测试通过。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3997',
      },
      {
        title: 'kubernetes: preserve live Pod after a failed pause (#3514)',
        note: '修复 Kubernetes 池化沙箱暂停失败后，旧的调度状态仍把运行中的 Pod 标记为可释放、导致其被误删的问题。快照失败后重建调度状态，并补回归测试验证 Pod 保留。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3514',
      },
      {
        title: 'fix(python-sdk): normalize legacy SSE streams in linear time (#2845)',
        note: '旧版 SSE 事件分块到达时，SDK 会反复扫描或复制已有缓冲区，大事件的 CPU 开销随长度呈二次增长。用扫描游标和批量清理改为线性处理，并测试跨块边界和 CPU 增长。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/2845',
      },
      {
        title: 'feat(server): optionally sync metadata labels to dedicated Pods (#2869)',
        note: '专用 Pod 的标签曾不会随沙箱元数据更新，依赖这些标签的 Kubernetes NetworkPolicy 可能读到旧值。新增默认关闭的同步选项，覆盖标签更新、删除与 Pod 重建。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/2869',
      },
      {
        title: 'fix(python-sdk): log propagated failures at debug level (#2996)',
        note: 'Python SDK 文件读取失败时会抛出结构化异常并重复写 ERROR，即使调用方已捕获也可能触发告警。把已向上传递的错误日志改为 DEBUG，保留原有异常与 HTTP 细节。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/2996',
      },
      {
        title: 'fix(egress): resolve exchange credentials from admitted snapshots (+775/-106)',
        note: '出口凭证交换与准入快照的处理不一致时，凭证配置虽然创建成功，沙箱仍无法通过就绪检查。让凭证解析绑定已准入的快照和身份，统一就绪判断与运行时行为。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/2930',
      },
      {
        title: 'fix(kubernetes): exclude missing allocated pods from pool scaling (+83/-5)',
        note: '沙箱预留的 Pod 已经消失时，原有计数仍可能触发多创建一个空闲 Pod。让目标容量和当前容量使用同一组实际存在的 Pod，同时保留预留记录供状态统计。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/2991',
      },
      {
        title: 'fix(sdk-kotlin): surface execution handler failures (+119/-18)',
        note: 'Kotlin SDK 会吞掉事件回调的异常，导致应用收到看似正常结束的执行结果。把回调故障交给现有异常转换逻辑，停止后续事件处理并保留原始错误原因。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/2994',
      },
      {
        title: 'fix(server): let operators pin the execd isolation config path (+194/-11)',
        note: '为 Docker、Kubernetes 和预热池提供一致的 execd 隔离配置路径选项。启用后由运维指定的路径优先，便于跨部署方式统一下发隔离策略。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3021',
      },
      {
        title: 'fix(execd): serve the whole file for multiple byte ranges (+79/-7)',
        note: '客户端请求多个可满足的字节区间时，下载接口曾返回 206 却只发送第一个区间。修复后回退到 HTTP 200 并发送完整文件，覆盖常规和隔离会话下载路径。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3034',
      },
      {
        title: 'fix(execd): time out unacknowledged Jupyter executions (#3083)',
        note: 'Jupyter 内核未确认请求时，执行流会一直占用会话。增加 5 秒确认超时，超时后结束响应并释放会话，已确认的长任务仍可继续运行。补齐单测与集成验证。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3083',
      },
      {
        title: 'fix(kubernetes): add opt-in workload cache filters (#3158)',
        note: '共享 Kubernetes 集群中，控制器默认缓存无关的 Pod 和 Job，可能在启动时耗尽内存。为两类工作负载增加可选标签过滤，并接入 Helm 配置。5 个启动用例验证了默认行为、命名空间范围和标签过滤。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3158',
      },
      {
        title: 'test(execd): detect lifecycle FD leaks by descriptor identity (#3194)',
        note: '修复并发关闭沙箱的回归测试中，其他文件描述符同时关闭会干扰进程总数比较的问题。按描述符编号和 procfs 指向逐项比对，仍能发现复用编号的泄漏。加入干扰场景后，旧断言连续 100 次失败，新断言连续 100 次通过。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3194',
      },
      {
        title: 'test(kotlin-sdk): wait for warmup enqueue before logging assertions (#3195)',
        note: '修复 Kotlin SDK 预热池的日志测试偶发读到空队列的问题。等待任务实际入队后再触发延迟就绪摘要，保留结构化日志断言和时间限制。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3195',
      },
      {
        title: 'fix(kubernetes): expose Pod disruption in sandbox failure status (#3227)',
        note: '将 Kubernetes Pod 中断原因传递到沙箱生命周期 API，并保留容器退出详情，使调用方能区分节点压力驱逐等基础设施中断与工作负载自身失败。PR 记录显示 4 项 HTTP 回归和 7 个控制器包的测试通过，服务端共 3,259 项测试通过，覆盖率为 87.37%。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3227',
      },
      {
        title: 'fix(egress): wait for proxy confirmation of Fast Sandbox Vault mutations (#3217)',
        note: '让 Fast Sandbox Vault 的写入和删除在出站代理确认新策略生效后才返回成功，使调用方可以据此判断后续请求是否会使用更新后的策略。覆盖 v1 和 v2 两条路径，4 项专项回归通过，并连续 3 次通过 Go 竞态检测。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3217',
      },
      {
        title: 'fix(execd): apply QoS scheduler via raw syscall for musl builds (#3308)',
        note: '修复静态 musl 构建中，沙箱命令和终端会话无法应用进程 QoS 调度策略的问题。启动器改用 Linux 系统调用，兼容 musl 和 glibc。PR 记录显示 2 个 Go 包的测试通过，并在 Alpine 静态构建中实测确认 SCHED_IDLE 生效。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3308',
      },
      {
        title: 'fix(execd): batch cgroup QoS subtree setup writes (#3328)',
        note: '降低批量创建沙箱时的 cgroup 初始化开销，将 CPU、内存和进程数控制器的写入由最多 3 次合并为 1 次，跳过已启用的控制器和无需执行的进程迁移。专项回归及 runtime、cgroupfs、isolation 三个 Go 包的测试通过。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3328',
      },
      {
        title: 'fix(server): persist Compose server state across container recreation (#3350)',
        note: '为 Docker Compose 示例的服务端状态目录增加持久卷，避免容器重建后丢失沙箱续期和元数据修改。覆盖状态挂载、沙箱续期和元数据更新，PR 记录显示 48 项相关测试和 3,510 项服务端测试通过。',
        url: 'https://github.com/opensandbox-group/OpenSandbox/pull/3350',
      },
    ],
  },
  {
    name: 'The-PR-Agent / pr-agent',
    url: 'https://github.com/The-PR-Agent/pr-agent',
    stars: '16k+',
    desc: 'Qodo 发起的开源 AI 代码评审工具，根据代码变更与关联工单生成 PR 描述和审查建议。支持 Microsoft 旗下 GitHub、Azure DevOps，以及 GitLab、Atlassian Bitbucket 和 AWS CodeCommit。PyPI 的 pr-agent 包近 30 天下载超 9 万次。',
    recognition: {
      text: 'v0.51.0 修复 GitLab、Linear 和 Asana 的工单上下文范围校验，以及 GitHub 评论历史分页时的超时测试不稳定问题。',
      links: [
        { label: 'v0.51.0', url: 'https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0' },
      ],
    },
    prs: [
      {
        title: 'fix: guard GitLab ticket context with project issue visibility (#4932)',
        note: 'GitLab 评审中的工单上下文读取增加项目可见性检查。读取前核对工单的可见范围是否覆盖合并请求的受众，避免受限内容被带入评审输出。',
        url: 'https://github.com/The-PR-Agent/pr-agent/pull/4932',
      },
      {
        title: 'Use Markdown review identity markers on Bitbucket Server (#5136)',
        note: 'Bitbucket Server 和 Data Center 上的持久化评审偶尔会显示本应隐藏的身份标记。改用兼容的 Markdown 标记，同时识别历史格式，让重复评审能继续更新原评论。',
        url: 'https://github.com/The-PR-Agent/pr-agent/pull/5136',
      },
      {
        title: 'test: make the GitHub comment history deadline test deterministic (#5171)',
        note: '让 GitHub 评论历史的分页超时测试使用独立的受控时钟，避免 CI 调度延迟提前耗尽测试预算。保留分页顺序和超时断言，并验证每次请求收到的剩余时间。PR 记录显示 Python 3.14 下相关 181 项测试通过。',
        url: 'https://github.com/The-PR-Agent/pr-agent/pull/5171',
      },
      {
        title: 'fix: let hosts scope Linear and Asana ticket context (#5209)',
        note: '为 PR Agent 增加由部署方管理的工单访问范围，可按 Linear 团队和 Asana 项目限制进入模型上下文的工单，保护跨团队评审中的工单信息。PR 记录显示 12 项专项回归测试通过。',
        url: 'https://github.com/The-PR-Agent/pr-agent/pull/5209',
      },
    ],
  },
  {
    name: 'neuml / txtai',
    url: 'https://github.com/neuml/txtai',
    stars: '13.8k+',
    desc: 'NeuML 开源的语义搜索和 LLM 工作流框架，结合稀疏和稠密向量索引、图网络及关系数据库，支持混合检索和 RAG。稠密向量检索默认使用 Meta 开源的 Faiss，GitHub 已获超过 1.38 万 Star。',
    prs: [
      {
        title: 'Clamp Faiss search results to the index count (#1842)',
        note: '将 Faiss 查询上限限制在实际索引条数，避免返回不存在的结果，并让非正数上限返回空列表。覆盖 6 类查询边界，18 项相关测试通过。上游 PR 标注由自动化编码 Agent 准备。',
        url: 'https://github.com/neuml/txtai/pull/1842',
      },
    ],
  },
  {
    name: 'pypa / pipx',
    url: 'https://github.com/pypa/pipx',
    stars: '13k+',
    desc: 'PyPA 维护的 Python CLI 安装器，为不同工具创建独立虚拟环境，避免命令行应用依赖互相干扰。Canonical 的 Ubuntu 24.04 软件仓库提供 pipx，Poetry 官方文档也列出 pipx 安装方式。PyPI 近 30 天下载超 420 万次。',
    recognition: {
      text: '发布说明涵盖旧环境缺少预装记录时的重装确认、解释器权限检查提示，以及批量升级不显示进度、uv 后端忽略安装格式重置、无效脚本命令名提示不清等问题。1.21.6 点名记录共享 pip 版本诊断、离线修复提示和批量升级前的修复。',
      links: [
        { label: '1.18.17', url: 'https://github.com/pypa/pipx/releases/tag/1.18.17' },
        { label: '1.19.0', url: 'https://github.com/pypa/pipx/releases/tag/1.19.0' },
        { label: '1.19.2', url: 'https://github.com/pypa/pipx/releases/tag/1.19.2' },
        { label: '1.20.0', url: 'https://github.com/pypa/pipx/releases/tag/1.20.0' },
        { label: '1.21.0', url: 'https://github.com/pypa/pipx/releases/tag/1.21.0' },
        { label: '1.21.1', url: 'https://github.com/pypa/pipx/releases/tag/1.21.1' },
        { label: '1.21.6', url: 'https://github.com/pypa/pipx/releases/tag/1.21.6' },
      ],
    },
    prs: [
      {
        title: "🐛 fix(shared): report and repair outdated shared pip (#2778)",
        note: "共享 pip 版本过旧时显示已安装版本，并在 Python 自带合适版本时提供离线修复。批量升级先尝试修复共享 pip，再检查应用更新。1.21.6 发布说明点名。",
        url: 'https://github.com/pypa/pipx/pull/2778',
      },
      {
        title: "🐛 fix(uninstall): report environments left on disk (#2769)",
        note: "卸载无法移入回收站且无法删除的环境时返回失败，并列出留在磁盘上的环境。批量卸载继续处理其他环境，JSON 输出能区分部分成功与全部失败。",
        url: 'https://github.com/pypa/pipx/pull/2769',
      },
      {
        title: '✨ feat(reinstall): confirm missing preinstall history (#2746)',
        note: '为单个和批量重装加入显式确认选项。旧版本缺少预装历史时，确认原环境没有预装依赖即可在升级 Python 后重建，已记录的依赖仍按原配置恢复。',
        url: 'https://github.com/pypa/pipx/pull/2746',
      },
      {
        title: '🐛 fix(venv): explain why pipx refuses an interpreter (#2750)',
        note: '改进 pipx 拒绝使用 Python 解释器时的诊断，指出具体路径和触发检查的写权限。路径归其他账号所有时显示所有者 ID，并建议改用可信解释器重装。',
        url: 'https://github.com/pypa/pipx/pull/2750',
      },
      {
        title: 'docs(environment): explain what --value prints for unset variables (#2450)',
        note: '完善 CLI 帮助和文档，说明 --value 何时读取原始环境变量、何时返回推导值。用户排查配置时可以区分空输出与 pipx 实际采用的默认行为。',
        url: 'https://github.com/pypa/pipx/pull/2450',
      },
      {
        title: 'fix(run): honor binary format resets with uv (#2483)',
        note: 'uv 后端曾忽略安装选项中的 :none: 重置，导致用户解除限制后仍无法从源码包安装。按传入顺序处理格式选项，让应用和脚本的后续覆盖都正确生效。',
        url: 'https://github.com/pypa/pipx/pull/2483',
      },
      {
        title: 'Validate PEP 723 script app names before installation (#2511)',
        note: '安装 PEP 723 脚本时，文件名可能生成 pip 和 uv 无法接受的包名。安装前校验应用名，并提示用 --app 显式指定合法名称，补齐测试和文档。',
        url: 'https://github.com/pypa/pipx/pull/2511',
      },
      {
        title: 'fix(expose): restore the required hooks check (#2657)',
        note: '修复主分支必需的 Simplint 检查失败，将应用暴露校验合并到唯一调用处，保持 pipx 对非法应用名的拒绝逻辑和告警文案。',
        url: 'https://github.com/pypa/pipx/pull/2657',
      },
      {
        title: 'fix(upgrade-all): show progress while checking for updates (#2735)',
        note: '为 pipx 批量升级的版本检查加入进度反馈，即使所有应用都已是最新版，也能看出命令正在检查。终端显示进度动画，重定向或详细输出时改用文本，静默及 JSON 模式保持可脚本化。',
        url: 'https://github.com/pypa/pipx/pull/2735',
      },
    ],
  },
  {
    name: 'Arize-ai / phoenix',
    url: 'https://github.com/Arize-ai/phoenix',
    stars: '12.3k+',
    desc: 'Arize AI 开源的 LLM 与 Agent 可观测性及评估平台，基于 OpenTelemetry 与 OpenInference 采集调用链，可追踪模型、检索与工具调用。官方提供 OpenAI、Anthropic、Google Vertex AI、Amazon Bedrock 及 Vercel AI SDK 等集成。PyPI 近 30 天下载超 58 万次。',
    prs: [
      {
        title: 'fix: make playground task timeout configurable (#16545)',
        note: '高推理强度模型在流式输出的两段内容之间可能停顿超过 90 秒，触发 Playground 提前取消。新增环境变量配置等待下一段输出的超时时间，默认仍为 90 秒，并补齐参数校验、流式停顿回归测试和自托管配置文档。',
        url: 'https://github.com/Arize-ai/phoenix/pull/16545',
      },
    ],
  },
  {
    name: 'lancedb / lancedb',
    url: 'https://github.com/lancedb/lancedb',
    stars: '12k+',
    desc: '面向图像、视频和文本等多模态数据的检索库，支持向量和全文检索。LanceDB 披露其商业平台客户包括 Netflix、Microsoft AI 和 Midjourney，开源库截至 2026 年 11 月累计下载超 1.2 亿次，PyPI 近 30 天下载超 650 万次。',
    recognition: {
      text: 'Beta 版发布说明涵盖查询超时后释放结果流、Java 构建下载失败时回退到已安装的 Maven，以及标量索引和向量列的兼容性修复。',
      links: [
        { label: 'v0.42.0-beta.26', url: 'https://github.com/lancedb/lancedb/releases/tag/v0.42.0-beta.26' },
        { label: 'v0.43.0-beta.0', url: 'https://github.com/lancedb/lancedb/releases/tag/v0.43.0-beta.0' },
        { label: 'v0.43.0-beta.1', url: 'https://github.com/lancedb/lancedb/releases/tag/v0.43.0-beta.1' },
        { label: 'v0.43.0-beta.6', url: 'https://github.com/lancedb/lancedb/releases/tag/v0.43.0-beta.6' },
        { label: 'v0.43.0-beta.8', url: 'https://github.com/lancedb/lancedb/releases/tag/v0.43.0-beta.8' },
        { label: 'v0.43.0-beta.10', url: 'https://github.com/lancedb/lancedb/releases/tag/v0.43.0-beta.10' },
      ],
    },
    prs: [
      {
        title: "fix(nodejs): reject DataView values in list columns (#6695)",
        note: '修复 Node.js 写入列表列时，传入不支持的 DataView 可能静默变成空列表的问题。补齐跨执行环境的类型校验，上游报告 938 项 Arrow 相关测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/6695',
      },
      {
        title: "fix: clean up uncommitted insert data on failure or cancellation (#5399)",
        note: '修复并行插入失败或被取消后留下未提交数据文件的问题。统一停止剩余写入任务并清理未提交文件，避免本地磁盘和对象存储持续积累孤立数据。两个清理回归用例通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5399',
      },
      {
        title: "fix(python): replace stale relevance scores before hybrid rank fusion (#6638)",
        note: '修复混合与多向量检索在融合排序前保留旧相关性列，遇到列类型不一致或重复列时合并失败的问题。融合时先移除旧分数，再计算本轮排名，1,105 项重排序测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/6638',
      },
      {
        title: "docs: explain how to permanently erase deleted data (#6148)",
        note: "补充嵌入式和企业版的永久数据擦除指南，说明压缩、旧版本清理、索引重建及备份与分支副本的处理。两项文档回归与嵌入式示例测试通过。",
        url: 'https://github.com/lancedb/lancedb/pull/6148',
      },
      {
        title: "fix(nodejs): use ephemeral ports for remote mock database tests (#6038)",
        note: '让 Node.js 远程数据库测试使用系统分配的本地端口，避免 CI 中固定端口冲突导致发布测试偶发失败。新增端口冲突回归，20 项相关测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/6038',
      },
      {
        title: "feat(python): allow iterating over synchronous query builders (#6023)",
        note: '让 Python 同步查询构建器可直接迭代，统一覆盖向量、全文、混合检索和普通扫描。上游报告 500 项 Python 查询测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/6023',
      },
      {
        title: 'fix(java): keep Maven coordinates in sync with release tags (+104/-28)',
        note: 'Java SDK 的两个 POM 曾停留在上一个预发布版本，导致 Maven 产物坐标与发布标签错位。将两处版本纳入共享升版配置，让预发布与正式发布使用相同的版本来源。',
        url: 'https://github.com/lancedb/lancedb/pull/5151',
      },
      {
        title: 'feat: support IN subqueries in Embedded search filters (#5223)',
        note: '为 LanceDB 嵌入式向量搜索和全文搜索增加 SQL IN 子查询。借助 DataFusion 在排序前根据同命名空间内另一张表的键筛选候选行，让跨表条件能正确参与 Top-K 搜索。PR 记录显示 3 套 Node.js 测试共 225 项通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5223',
      },
      {
        title: 'fix: validate scalar index types with Lance trainers (#5147)',
        note: '用底层 Lance 的索引训练规则校验 Arrow 字段，使 Binary、LargeBinary 和 LargeUtf8 三种类型可创建 BTree 索引，并统一 Embedded 与 Enterprise 的自动索引选择。PR 记录显示 61 项相关 Rust 测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5147',
      },
      {
        title: 'fix(java): fall back to curl when Maven Wrapper wget fails (#5231)',
        note: '修复 Java Beta 发布任务在 Maven 缓存为空且 wget 下载失败时提前退出的问题。复用 curl 下载并保留归档校验与缓存逻辑。验证了冷缓存下的本地发布流程，40 项 CI 脚本测试和 37 项 Java 核心测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5231',
      },
      {
        title: 'fix(python): honor bad-vector policies for inferred vector columns (#5243)',
        note: '让 Python SDK 对自动推断的向量列正确处理维度不一致和 NaN，在建表、追加和覆盖时应用报错、丢弃、填充或置空策略，同时保留显式变长列表的语义。PR 记录显示 28 项专项回归和 822 项受影响模块测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5243',
      },
      {
        title: 'fix(java): fall back to installed Maven when wrapper download fails (#5471)',
        note: '修复 LanceDB Java 发布任务在 wget 和 curl 均无法下载 Maven 时提前退出的问题。优先保留锁定版本，下载或解包失败后使用环境中已安装的 Maven。49 项 CI 测试和 38 项 Java 核心测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5471',
      },
      {
        title: 'fix: release timed-out query streams (#5531)',
        note: '修复全文查询超时后仍持有索引加载资源，导致同一会话的后续查询长时间等待的问题。超时时立即释放底层执行流，在 Node.js 仍持有读取器时也能继续查询。专项回归和 36 项查询模块测试通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5531',
      },
      {
        title: 'fix(python): lazily import namespace client on lancedb import (#5569)',
        note: '让 LanceDB Python 包仅在需要命名空间客户端时才加载其依赖，缩短嵌入式使用场景的导入路径。PR 分析显示该客户端原先约占一半导入耗时，专项回归通过。',
        url: 'https://github.com/lancedb/lancedb/pull/5569',
      },
    ],
  },
  {
    name: 'mark3labs / mcp-go',
    url: 'https://github.com/mark3labs/mcp-go',
    stars: '9.2k+',
    desc: 'MCP 的 Go 实现，支持 stdio、SSE 和 Streamable HTTP，提供客户端与服务端能力。Grafana Labs 的分布式追踪项目 Tempo 在公开依赖清单中引用 mcp-go。Go Packages 记录其 server 包被超过 2,800 个 Go 模块引用。',
    recognition: {
      text: 'v1.7.0 修复无状态 Streamable HTTP 的 GET 流隔离问题。v1.8.0 修复服务端收到 JSON-RPC 空结果时仍错误回复，以及相关消息处理问题。',
      links: [
        { label: 'v1.7.0', url: 'https://github.com/mark3labs/mcp-go/releases/tag/v1.7.0' },
        { label: 'v1.8.0', url: 'https://github.com/mark3labs/mcp-go/releases/tag/v1.8.0' },
      ],
    },
    prs: [
      {
        title: "feat(client): allow custom JSON-RPC request ID generation (#1451)",
        note: "让默认 JSON-RPC 请求 ID 跨客户端实例递增，并提供自定义生成器，避免另一个客户端续接多轮 MCP 请求时复用原 ID。竞态检测和跨客户端端到端测试通过。",
        url: 'https://github.com/mark3labs/mcp-go/pull/1451',
      },
      {
        title: 'Isolate stateless Streamable HTTP GET streams (+129/-9)',
        note: '无状态模式下，并发 GET 事件流会竞争同一个通知通道，一条连接关闭还可能注销另一条。为每条匿名流分配独立内部标识，让广播和断开清理按连接执行。',
        url: 'https://github.com/mark3labs/mcp-go/pull/1328',
      },
      {
        title: 'Honor the full client input retry limit (#1392)',
        note: '修复 MCP 客户端将首次请求计入重试额度、导致服务端要求补充输入时提前失败的问题。工具调用、提示词获取和资源读取均可用满配置的重试次数，覆盖 3 条路径中的成功与额度耗尽场景，6 项专项回归通过。',
        url: 'https://github.com/mark3labs/mcp-go/pull/1392',
      },
      {
        title: 'fix(server): consume JSON-RPC null results without replying (#1393)',
        note: '修复 MCP 服务端把结果显式为 null 的 JSON-RPC 响应误判成请求并返回错误的问题。同步调整分发模板与生成代码，保留正常 Ping 请求的响应行为，PR 记录显示根模块全量测试在 Go 竞态检测下通过。',
        url: 'https://github.com/mark3labs/mcp-go/pull/1393',
      },
      {
        title: 'fix(server): close GET stream when DELETE terminates a session (#1441)',
        note: '让 MCP 服务端关闭会话时同步结束仍打开的 GET SSE 流，避免客户端继续等待或服务端停机超时。覆盖会话删除和停机两项专项回归，服务端 Go 竞态测试与根模块全量测试通过。',
        url: 'https://github.com/mark3labs/mcp-go/pull/1441',
      },
      {
        title: 'fix(mcp): preserve large integer progress tokens during JSON decoding (#1470)',
        note: '修复 MCP 进度令牌经 JSON 解码后被浮点数舍入的问题，避免大整数令牌失真而无法关联请求与进度通知。在 4 条解码路径保留原始数值，兼容字符串和小整数令牌。专项回归和 MCP 包的竞态检测通过。',
        url: 'https://github.com/mark3labs/mcp-go/pull/1470',
      },
    ],
  },
  {
    name: 'google / adk-go',
    url: 'https://github.com/google/adk-go',
    stars: '9k+',
    desc: 'Google 开源的 Go 版 Agent Development Kit，用于开发、评估与部署多 Agent 应用，可组合串行、并行和循环工作流。可接入 Google Gemini 和 Vertex AI，也提供 OpenAI 模型适配器。Go 版于 2026 年发布 1.0，GitHub 已获超过 9,000 Star。',
    recognition: {
      text: 'v2.9.0 修复子 Agent 的代码执行产物混入结构化回复，导致 JSON 校验失败的问题。v2.10.0 点名记录了上下文压缩错误脱敏及 SQLite 记忆检索的 Python 内容规范化。',
      links: [
        { label: 'v2.9.0', url: 'https://github.com/google/adk-go/releases/tag/v2.9.0' },
        { label: 'v2.10.0', url: 'https://github.com/google/adk-go/releases/tag/v2.10.0' },
      ],
    },
    prs: [
      {
        title: 'fix(llmagent): store parsed OutputSchema value under OutputKey (#2801)',
        note: '配置输出 Schema 时，先校验模型响应，再把解析后的结构化对象写入 Agent 状态。校验错误会反馈给调用方，避免下游工作流拿到无效数据。全量 Go 测试及相关模块竞态检测通过。',
        url: 'https://github.com/google/adk-go/pull/2801',
      },
      {
        title: "fix(backport): retire declined v1 queue entries (#2710)",
        note: '修复 v1 回移 PR 被关闭后仍留在待处理队列的问题。明确归档维护者已拒绝的条目，并提供重新入队提示，减少重复处理。受影响模块通过竞态检测。',
        url: 'https://github.com/google/adk-go/pull/2710',
      },
      {
        title: "test(agentanalytics): use fake time for GCS cooldown tests (#2776)",
        note: '用 Go 虚拟时钟替换依赖真实时间的 Google Cloud Storage 上传冷却测试，避免调度暂停引起偶发失败。两项关键测试各重复运行 100 次。',
        url: 'https://github.com/google/adk-go/pull/2776',
      },
      {
        title: "fix(compaction): redact summarizer panic values from spans and runner errors (#2947)",
        note: "防止上下文压缩组件异常时将可能含有会话内容的错误原值写入链路追踪或返回给调用方。压缩与运行器模块的常规测试和竞态检测通过，v2.10.0 发布说明点名。",
        url: 'https://github.com/google/adk-go/pull/2947',
      },
      {
        title: 'fix(agenttool): keep code artifacts out of structured replies (#2468)',
        note: '子 Agent 同时生成结构化回答和代码执行产物时，AgentTool 会把两者拼在一起，导致合法 JSON 在 schema 校验前就解析失败。对声明了输出 schema 的回复按顺序重组回答文本，兼容 JSON 字段跨片段的情况。补齐 4 个回归用例，并对 6 个相关 Go 包运行竞态检测。',
        url: 'https://github.com/google/adk-go/pull/2468',
      },
      {
        title: 'fix(openaimodel): split reasoning from candidate token usage (#2511)',
        note: '修复 OpenAI Chat Completions 和 Responses 适配器重复统计推理 Token 的问题。回归用例中，实际输出 50 个 Token（含 38 个推理 Token），修复前遥测误报为 88 个。统一拆分推理与非推理输出，覆盖流式及非流式响应，24 个测试用例通过。',
        url: 'https://github.com/google/adk-go/pull/2511',
      },
      {
        title: 'fix(memory): preserve Vertex AI Memory Bank result metadata (#2577)',
        note: '修复 Vertex AI Memory Bank 检索结果丢失作者和更新时间的问题，使预加载提示和结构化返回保留同一份元数据。3 个回归用例覆盖有时间、缺少时间和显式 Unix 纪元三种情况。',
        url: 'https://github.com/google/adk-go/pull/2577',
      },
      {
        title: 'fix(sqlitememory): normalize Python content during search (#2593)',
        note: '修复 Google ADK Go 搜索 ADK Python 写入的 SQLite 记忆时丢失非文本内容的问题。兼容字段命名和字节编码差异，并保护工具数据原样往返，PR 记录验证了 5 个变异场景。',
        url: 'https://github.com/google/adk-go/pull/2593',
      },
      {
        title: 'fix(agentanalytics): keep a second worker under its launcher (#2552)',
        note: '修复 Google ADK Go 中并发启动第二个 worker 时，分析追踪可能把它挂到第一个 worker 的子节点下的问题。保留实际启动者的父子关系，4 项专项用例通过。',
        url: 'https://github.com/google/adk-go/pull/2552',
      },
    ],
  },
  {
    name: 'pydantic / monty',
    url: 'https://github.com/pydantic/monty',
    stars: '8.9k+',
    desc: 'Pydantic 用 Rust 开发的 Python 沙箱，为 Agent 执行生成代码提供会话级资源限制。Pydantic AI Harness 的 CodeMode 用 Monty 运行代理脚本，官方示例展示了 Anthropic Claude 的接入。官方基准中，从预热池获取开源沙箱并运行 10 条 REPL 命令约需 1.2 ms。',
    recognition: {
      text: 'v1.7.0 在格式化 JSON 整数前检查缩进所需内存，避免过大的缩进引发异常分配。',
      links: [
        { label: 'v1.7.0', url: 'https://github.com/pydantic/monty/releases/tag/v1.7.0' },
      ],
    },
    prs: [
      {
        title: 'fix: preflight JSON integer indentation allocations (#1367)',
        note: '修复 JSON 格式化的内存分配未受会话配额约束的问题，让超出预算的操作返回 MemoryError。子进程回归覆盖两种 JSON API，并验证错误后仍能复用工作进程。',
        url: 'https://github.com/pydantic/monty/pull/1367',
      },
      {
        title: 'Preserve sandbox class identity across the host boundary (#1532)',
        note: '统一导出沙箱类和实例时的类型表示，避免二者同时跨越宿主边界时破坏引用图。保留 Python 宿主回传后的类身份，并覆盖 Rust 和 JavaScript 表示。Python 套件 1,853 项测试通过。',
        url: 'https://github.com/pydantic/monty/pull/1532',
      },
      {
        title: 'Implement date.isocalendar() and document its named-tuple result (#1555)',
        note: '为 Monty Python 沙箱实现 date.isocalendar()，datetime 也可继承使用。返回支持属性访问和索引的年、周、星期三字段命名元组，并记录与 CPython 类型身份的差异。Monty 与 CPython 两套专项用例通过。',
        url: 'https://github.com/pydantic/monty/pull/1555',
      },
      {
        title: 'Pin ZIP entry timestamps when packaging typeshed (#1563)',
        note: '为 Monty 打包 typeshed 的 ZIP 条目固定时间戳，避免构建时间改变归档字节，提高构建可复现性。验证启用 ZIP 时间特性后仍使用固定值，4 项单元测试和 1 项文档测试通过。',
        url: 'https://github.com/pydantic/monty/pull/1563',
      },
      {
        title: 'Dispatch call-only methods through builtin types (#1561)',
        note: '修复 Monty 沙箱通过 int、slice 等内置类型直接调用方法时误报属性不存在的问题，补齐内置分发和接收者类型校验。Monty 与 CPython 的专项对比测试通过。',
        url: 'https://github.com/pydantic/monty/pull/1561',
      },
    ],
  },
  {
    name: 'prometheus / alertmanager',
    url: 'https://github.com/prometheus/alertmanager',
    stars: '8.7k+',
    desc: 'Prometheus 的告警管理组件，负责去重、分组和路由，可将告警发到 Salesforce 旗下 Slack、Microsoft Teams 或 PagerDuty。AWS 的托管 Prometheus 服务也提供 Alertmanager 配置接口，并支持与 Amazon Managed Grafana 集成。Docker Hub 镜像累计拉取超 4.9 亿次。',
    prs: [
      {
        title: 'app: outlast Prometheus client idle connections (#5744)',
        note: '告警每 90 秒重发一次时，恰好撞上服务端原有的 90 秒空闲超时，告警 POST 可能出现 EOF。将服务端超时调至 6 分钟，晚于客户端的 5 分钟，并验证两个监听器的超时设置。',
        url: 'https://github.com/prometheus/alertmanager/pull/5744',
      },
    ],
  },
  {
    name: 'woodpecker-ci / woodpecker',
    url: 'https://github.com/woodpecker-ci/woodpecker',
    stars: '8.3k+',
    desc: '社区维护的开源 CI/CD 系统，源自 Drone CI 0.8，Drone 现由 Harness 维护。Woodpecker 可接入 GitHub、GitHub Enterprise 和 Atlassian Bitbucket Cloud，支持 Docker、Kubernetes 和本地执行三种后端。GitHub 已获超过 8,300 Star。',
    prs: [
      {
        title: 'Document initial Woodpecker admins in the Compose quickstart (#7662)',
        note: '补齐当前版和 v3.21 的 Docker Compose 快速入门，说明怎样显式指定首批管理员。示例默认不向任何账号授予管理员权限，两个文档回归用例通过。',
        url: 'https://github.com/woodpecker-ci/woodpecker/pull/7662',
      },
      {
        title: 'Fix kubernetes init containers to avoid slow permission init container startup (#7709)',
        note: '优化 Kubernetes 构建 Pod 的权限初始化容器。问题报告中，旧配置会让每个工作流的首个 Pod 多等约 10 秒。将 CPU 上限从 5m 调至 100m，保留 5m 的请求量，并复用节点已有镜像、明确临时存储配额。2 项专项回归和 Kubernetes 后端 Go 测试通过。',
        url: 'https://github.com/woodpecker-ci/woodpecker/pull/7709',
      },
    ],
  },
  {
    name: 'oomol-lab / open-connector',
    url: 'https://github.com/oomol-lab/open-connector',
    stars: '6.3k+',
    desc: 'OOMOL Lab 开源的 SaaS 授权与连接网关，面向 AI Agent 统一管理 OAuth 授权和工具调用。项目资料列出 1,700 多个 SaaS 服务，通过 SDK、CLI、MCP、HTTP 和 OpenAPI 接入，目录覆盖 GitHub、Google Gmail、BigQuery 和 Notion，并支持部署到 Cloudflare Workers。',
    recognition: {
      text: 'v1.12.0 将 xixi-box 列入首次贡献者名单，并收录 Granola 截图附件与笔记解析的修复。',
      links: [
        { label: 'v1.12.0', url: 'https://github.com/oomol-lab/open-connector/releases/tag/v1.12.0' },
      ],
    },
    prs: [
      {
        title: 'fix(todoist): route task moves through Todoist move endpoint (#1126)',
        note: '修复 Todoist 任务无法移到指定项目、分区或父任务的问题，并新增独立的移动操作。回归覆盖只移动、移动并更新及拒绝多个目的地。上游报告 18 项相关测试通过。',
        url: 'https://github.com/oomol-lab/open-connector/pull/1126',
      },
      {
        title: "feat(providers): add Meituan Business AI Hub tools (#1111)",
        note: "为美团 AI Hub 新增企业连接，覆盖天气、时间和视觉 AI 三类共 19 个工具，包括 OCR、图像标签和图像生成。上游 PR 报告 5 项执行器测试通过。",
        url: 'https://github.com/oomol-lab/open-connector/pull/1111',
      },
      {
        title: "Tolerate bare ampersands in Granola MCP XML notes (#1117)",
        note: "兼容 Granola MCP 笔记中未转义的符号，保留已有标记与实体，并在解析失败时给出具体校验原因。22 项 Granola 测试通过，修复收录于 v1.12.0。",
        url: 'https://github.com/oomol-lab/open-connector/pull/1117',
      },
      {
        title: "Fix Granola MCP XML parsing for screenshot meetings (#1119)",
        note: "让含屏幕共享截图的 Granola 会议笔记可以正常读取，并保留附件元数据。21 项 Granola 测试通过，修复收录于 v1.12.0。",
        url: 'https://github.com/oomol-lab/open-connector/pull/1119',
      },
      {
        title: 'feat(custom-mcp): expose read-only MCP resources through /mcp (#1082)',
        note: '让自定义 MCP 连接通过统一入口列出资源、列出资源模板和读取内容。资源路由沿用现有连接授权规则，上游 PR 报告 92 项相关测试通过。',
        url: 'https://github.com/oomol-lab/open-connector/pull/1082',
      },
      {
        title: 'fix(sunsama_mcp): include client_name in OAuth client registration setup (#1034)',
        note: '更新 Sunsama 的 OAuth 动态客户端注册指引，补齐服务端要求的应用名称，恢复管理员获取客户端 ID 的配置流程。42 项相关 Vitest 测试和 23,107 项目录示例检查通过。',
        url: 'https://github.com/oomol-lab/open-connector/pull/1034',
      },
      {
        title: 'figma: migrate project actions to v2 folder endpoints (#1060)',
        note: '将 OpenConnector 的 3 项 Figma 项目读取操作迁移到 v2 文件夹接口，适配新版令牌权限和响应结构，并保留旧接口回退以兼容已有连接。6 项专项回归通过，涉及供应商集成的完整套件共 2,840 项测试通过。',
        url: 'https://github.com/oomol-lab/open-connector/pull/1060',
      },
      {
        title: 'fix(slack): stop requesting restricted search scopes by default (#1055)',
        note: '缩小 Slack 用户 OAuth 的默认授权范围，让新连接按需显式申请消息搜索权限。更新中英文授权说明，区分普通消息搜索和上下文搜索。59 项 OAuth 测试和 23,190 项目录示例检查通过。',
        url: 'https://github.com/oomol-lab/open-connector/pull/1055',
      },
    ],
  },
  {
    name: 'agentgateway / agentgateway',
    url: 'https://github.com/agentgateway/agentgateway',
    stars: '6k+',
    desc: '由 Solo.io 发起、现为 Linux Foundation 旗下 AAIF 项目的 Rust 网关，统一代理 MCP 与 A2A 流量，集中处理鉴权、限流和可观测性，并支持接入 AWS Bedrock、Google Vertex AI、Microsoft Azure 和 Anthropic Claude。官方在 8 个 vLLM 后端的路由测试中，将首个 Token 的 p90 延迟从普通 Kubernetes Service 的 135.6 秒降至 0.2 秒。',
    recognition: {
      text: 'v1.8.0 修复 Windows 下用户目录定位错误，以及 CLI 把版本号显示为布尔值的问题。',
      links: [
        { label: 'v1.8.0', url: 'https://github.com/agentgateway/agentgateway/releases/tag/v1.8.0' },
      ],
    },
    prs: [
      {
        title: 'fix: Windows CLI shows version as True (#4276)',
        note: 'Windows 上的版本探测可能把布尔值当作版本输出，影响 CLI 与调用脚本读取版本。修正类型处理，并用回归用例验证修复前后的结果。',
        url: 'https://github.com/agentgateway/agentgateway/pull/4276',
      },
      {
        title: "fix: resolve the user's home directory on Windows (#4264)",
        note: 'Windows 上沿用 Unix 的 HOME 查找方式会让默认配置文件无法定位。按平台选择主目录来源并跳过空值，用户可直接使用默认的配置发现流程。',
        url: 'https://github.com/agentgateway/agentgateway/pull/4264',
      },
    ],
  },
  {
    name: 'kgateway-dev / kgateway',
    url: 'https://github.com/kgateway-dev/kgateway',
    stars: '5.7k+',
    desc: '由 Solo.io 发起、前身为 Gloo 的 Kubernetes 原生 API 网关，基于 Envoy 和 Kubernetes Gateway API 提供路由与流量治理。项目进入 CNCF Sandbox，GitHub 已获超过 5,700 Star。',
    prs: [
      {
        title: 'Include the final DATA frame in buffered transformations (#15118)',
        note: '修复 Envoy 缓冲模式转换请求和响应时可能漏掉最后一个 DATA 帧的问题，避免正文截断和长度不一致。覆盖分帧与共享缓冲区场景，2 项专项回归和 80 项 Rust 工作区测试通过。',
        url: 'https://github.com/kgateway-dev/kgateway/pull/15118',
      },
    ],
  },
  {
    name: 'python / typeshed',
    url: 'https://github.com/python/typeshed',
    stars: '5k+',
    desc: 'Python 的公共类型存根仓库，为标准库和第三方包提供注解。Microsoft Pyright 随工具分发 Typeshed 标准库存根，Visual Studio Code 的 Pylance 语言服务以 Pyright 为基础，用于类型诊断与代码补全。Typeshed 维护的 types-requests 存根包在 PyPI 近 30 天下载超 8,100 万次。',
    prs: [
      {
        title: 'Narrow real math and cmath constants to float (#16886)',
        note: '类型检查器曾把 math 和 cmath 的 pi、inf 等常量推断为 float | int。依据 CPython 的实际初始化行为改为 Final[float]，让调用方可直接使用浮点类型的方法。',
        url: 'https://github.com/python/typeshed/pull/16886',
      },
    ],
  },
  {
    name: 'ruvnet / RuVector',
    url: 'https://github.com/ruvnet/RuVector',
    stars: '4.7k+',
    desc: 'Rust 编写的向量检索引擎，支持 HNSW、嵌入式部署、PostgreSQL 扩展和 WebAssembly。原生模块兼容修复涉及 NVIDIA Jetson AGX Xavier 与树莓派 4 等边缘设备。npm 的 ruvector 包近 30 天下载超 78 万次。',
    prs: [
      {
        title: 'fix: native modules crash (SIGILL) on ARMv8.2 CPUs without LRCPC (#1384)',
        note: '部分 ARMv8.2 边缘设备缺少原生模块所用的 LRCPC 指令，模块启动时会触发 SIGILL。修正编译兼容性，让匹配该架构的模块能在这些设备上运行。',
        url: 'https://github.com/ruvnet/RuVector/pull/1384',
      },
      {
        title: 'fix: @ruvector/core 0.1.30 HNSW misses results on very small graphs (#1299)',
        note: '0.1.30 版 HNSW 在节点极少时存在遍历边界错误，索引正常仍可能漏掉应返回的结果。修正层遍历条件，并用小规模图验证召回。',
        url: 'https://github.com/ruvnet/RuVector/pull/1299',
      },
    ],
  },
  {
    name: 'pydantic / logfire',
    url: 'https://github.com/pydantic/logfire',
    stars: '4.5k+',
    desc: 'Pydantic 的 OpenTelemetry 可观测性平台，为应用与 Agent 记录日志、追踪与用量。官方提供 Google ADK 等集成，其 AI Gateway 可接入 OpenAI、Anthropic、Google 与 Amazon Bedrock。Pydantic 公布的 AutonomyAI 生产案例中，Logfire 在 3 周内接收超过 3,500 万条 Span。',
    recognition: {
      text: 'v6.1.0 修复详细控制台无法正确展示非对象序列化结果的问题，并统一日志处理器中的源文件路径。',
      links: [
        { label: 'v6.1.0', url: 'https://github.com/pydantic/logfire/releases/tag/v6.1.0' },
      ],
    },
    prs: [
      {
        title: 'Render non-object model serializer output in the verbose console (#2870)',
        note: 'Pydantic 自定义序列化器返回字符串或列表时，verbose 控制台会把值当字典处理，导致整条记录的属性被丢弃。按返回类型渲染，保留异常排查所需的日志上下文。',
        url: 'https://github.com/pydantic/logfire/pull/2870',
      },
      {
        title: 'Normalize source paths in Logfire logging handlers (#2942)',
        note: '统一 Python 标准库 logging 与 Loguru 导出的源文件路径，使同一文件的日志可按 code.filepath 归为一组。工作目录内使用相对路径，目录外保留绝对路径。PR 记录显示 199 项相关测试通过。',
        url: 'https://github.com/pydantic/logfire/pull/2942',
      },
    ],
  },
  {
    name: 'gptme / gptme',
    url: 'https://github.com/gptme/gptme',
    stars: '4.5k+',
    desc: '开源终端 Agent 框架，支持代码编辑、命令执行和网页访问，并提供可配置的模型与工具评测。官方支持 OpenAI、Anthropic、Google Gemini 和 DeepSeek 等模型，评测工具还可对接 Claude Code。项目公布的 PyPI 近 30 天下载超 2.3 万次。',
    recognition: {
      text: 'v0.38.0 修复六反引号代码块解析和 Claude Code 评测工具范围约束。v0.39.0 保留 Shell heredoc 内容并修复启动时工作目录已删除导致的失败。开发预发布版还修复 MCP 工具调用报错和退出时的会话清理。',
      links: [
        { label: 'v0.38.0', url: 'https://github.com/gptme/gptme/releases/tag/v0.38.0' },
        { label: 'v0.39.0', url: 'https://github.com/gptme/gptme/releases/tag/v0.39.0' },
        { label: 'v0.38.1.dev20261201', url: 'https://github.com/gptme/gptme/releases/tag/v0.38.1.dev20261201' },
        { label: 'v0.39.1.dev20261204', url: 'https://github.com/gptme/gptme/releases/tag/v0.39.1.dev20261204' },
      ],
    },
    prs: [
      {
        title: "fix(server): write task files atomically to avoid data loss on failed save (#6209)",
        note: '将任务记录改为原子写入，避免磁盘空间不足或序列化失败时破坏已有任务。上游报告 99 项任务 API 测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6209',
      },
      {
        title: 'fix(server): revoke pending tool approvals when editing or deleting messages (#6213)',
        note: '编辑或删除消息后撤销已失效的工具审批，并同步更新各客户端的审批状态，避免已经移出会话的工具调用继续执行。上游 PR 报告 458 项服务端相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6213',
      },
      {
        title: 'fix(browser): return only images produced by the current PDF conversion (#6201)',
        note: '修复复用输出目录时混入旧 PDF 页图的问题。回归用例覆盖 12 页文件转换后再处理 3 页文件的情况，上游 PR 报告 129 项浏览器工具测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6201',
      },
      {
        title: 'fix(config): validate chat.tool_format at the API boundary (#6220)',
        note: '在会话配置写入前校验工具调用格式，向客户端返回明确的配置错误，避免无效配置持久化并影响后续操作。上游 PR 报告 418 项 v2 服务端测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6220',
      },
      {
        title: 'fix(server): reject NUL bytes in avatar and gptodo path parameters (#6221)',
        note: '为头像和任务接口补齐路径输入校验，对无效路径返回客户端错误，避免触发服务端异常。上游 PR 报告 156 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6221',
      },
      {
        title: 'fix(subagent): stop pipeline stages after overall timeout (#6205)',
        note: '让子 Agent 流水线在总时限到达后停止启动新阶段并取消仍在运行的阶段，减少多余的模型调用和预算消耗。上游 PR 报告 141 项工具测试和 376 项子 Agent 单元测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6205',
      },
      {
        title: 'fix(shell): preserve earlier background jobs on ordinary timeout (#6207)',
        note: '修复 Unix 持久 Shell 中前台命令超时误终止此前后台任务的问题。常规超时优先清理当前命令，Shell 卡住时仍可执行有时限的恢复。上游 PR 报告 267 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6207',
      },
      {
        title: 'fix(hashline_edit): leave a truly empty file when all lines are cut (#6212)',
        note: '修复移除文件全部内容后仍残留一个换行符的问题，使编辑工具能生成真正的零字节文件。上游 PR 报告 327 项编辑工具测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6212',
      },
      {
        title: 'fix(save): separate append content for non-UTF-8 files and preserve CRLF (#6204)',
        note: '修复向非 UTF-8 文件追加内容时新旧行黏连、以及 CRLF 文件混入 LF 的问题，保留原编码和换行格式。上游 PR 报告 121 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6204',
      },
      {
        title: 'fix(subagent): report timeout and cancel agents in capped parallel runs (#6186)',
        note: '修复并发数受限时，超过总时限的子 Agent 仍被返回为运行中、继续占用执行资源的问题。到期后明确标记超时并取消仍在运行的子任务，上游 PR 报告 71 项并发、预算及取消相关测试通过。上游 PR 披露由自动化编码 Agent 编写。',
        url: 'https://github.com/gptme/gptme/pull/6186',
      },
      {
        title: 'fix(webui): queue rapid sends instead of dropping the middle message (#6200)',
        note: '修复前一条请求尚未完成时，连续发送三条消息会静默丢失中间一条的问题。普通消息按发送顺序排队并持久化，上游 PR 报告会话模块 204 项测试通过。上游 PR 披露使用自主 Agent 辅助。',
        url: 'https://github.com/gptme/gptme/pull/6200',
      },
      {
        title: 'fix(server): clear stale sibling interrupts when resuming a conversation (#6215)',
        note: '修复跨标签页恢复会话后，其他会话实例仍沿用旧中断标记、导致来自其他 Agent 的消息一直排队的问题。恢复时同步清除同一会话的中断状态，上游 PR 报告 307 项会话测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6215',
      },
      {
        title: 'fix(subagent): reject unknown IDs in subagent_wait_any (#6202)',
        note: '在并行等待前校验子 Agent ID，避免拼错的 ID 被当作最先完成的任务，导致仍在运行的子 Agent 被误取消。上游 PR 报告 595 项非慢速相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6202',
      },
      {
        title: 'fix(hashline_edit): preserve trailing whitespace on final content line (#6196)',
        note: '修复按行编辑时末行的有效空格被删除的问题，保留字符串中的尾部空格和 Markdown 硬换行。上游 PR 报告 326 项编辑工具测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6196',
      },
      {
        title: 'fix(computer): pass macOS cliclick typing text unquoted (#6188)',
        note: '修复 macOS 模拟键入时多出的引号，保留含空格、标点或分段输入的原始文本。上游 PR 报告 178 项桌面操作和传输相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6188',
      },
      {
        title: 'fix(logmanager): keep undone history when retrying a failed transcript write (#6118)',
        note: '修复会话记录写入失败后重试可能恢复已撤销消息的问题。重试以磁盘上的最新会话记录为准，并跳过已经写入的消息。上游 PR 报告 243 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6118',
      },
      {
        title: 'fix(webui): ignore stale chat config loads across conversation switches (#6180)',
        note: '修复切换会话时旧设置请求覆盖新会话状态的问题，确保新会话能重新加载自己的设置。上游 PR 报告 18 组 Hook 测试共 422 项通过。',
        url: 'https://github.com/gptme/gptme/pull/6180',
      },
      {
        title: 'feat(server): add explicit public URL for A2A discovery (#6143)',
        note: '为 A2A Agent 发现增加显式公网地址配置，让 HTTPS 反向代理后的服务发布正确的 HTTPS 端点，并在启动时校验地址。上游 PR 报告 112 项代理相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6143',
      },
      {
        title: 'fix(webui): collapse provider credit-limit dumps into actionable errors (#6136)',
        note: '把模型供应商余额不足时的大段原始响应改为简明提示，提供切换模型、供应商或充值的处理选项，并保留可展开的诊断详情。上游 PR 报告 205 项相关界面测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6136',
      },
      {
        title: 'fix(eval): keep CLI logging off discarded capture streams (#6128)',
        note: '修复评测 CLI 嵌入其他工具后，临时输出流被回收导致警告和错误日志丢失的问题。保留宿主程序的日志配置，上游 PR 报告 64 项评测测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6128',
      },
      {
        title: 'fix(prompts): skip non-regular user-level agent files (#6113)',
        note: '修复加载用户级 Agent 指令时被异常文件阻塞的问题，并确保只有成功读取的文件才会进入指令上下文。上游 PR 报告 196 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/6113',
      },
      {
        title: 'fix(server): re-sort conversation cache after in-place updates (#5921)',
        note: '修复已有会话收到新消息后缓存顺序没有刷新、导致最近更新的会话最多约 30 秒无法出现在限量列表的问题。更新后按修改时间重新排序，上游 PR 报告 148 项服务端相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5921',
      },
      {
        title: 'fix(memory): ignore unusable CLAUDE_CONFIG_DIR values for the CC memory root (#5813)',
        note: '修复相对路径和仅含空白的配置值把 Claude Code 记忆写入当前工作目录的问题。无效路径回退到默认目录，304 项相关记忆测试通过。上游 PR 标注由 AI Agent 编写，未声明人工审阅。',
        url: 'https://github.com/gptme/gptme/pull/5813',
      },
      {
        title: 'fix(eval): kill timed-out check process group (#5906)',
        note: '修复本地评测超时后子进程仍占用输出管道、导致检查继续阻塞的问题。超时后回收整个进程组，回归用例从等待约 50 秒恢复为约 30 秒的设定时限，54 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5906',
      },
      {
        title: 'fix(llm): detect truncated non-stream replies and native compaction usage (#5930)',
        note: '识别 Anthropic 和 OpenAI 的非流式截断回复，避免把不完整内容用于文件重写和摘要。补齐 Anthropic 原生上下文压缩的用量与成本统计，548 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5930',
      },
      {
        title: 'fix(webui): ignore stale cross-tab storage events for composer drafts (#5955)',
        note: '修复旧的跨标签页事件清除新草稿的来源信息、导致已发送文字重新出现的问题。用共享版本号识别过期事件，保留旧草稿格式。41 项草稿逻辑测试通过。上游 PR 标注由 AI Agent 编写，未声明人工审阅。',
        url: 'https://github.com/gptme/gptme/pull/5955',
      },
      {
        title: 'fix(cli): keep gptme-util sound help in sync with lazy help (#5959)',
        note: '修复 Click 8.4 因缩写中的句点截断 sound 命令简短帮助的问题。统一延迟加载与实际命令的帮助文案，覆盖最低支持版本。44 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5959',
      },
      {
        title: 'fix(webui): validate draft ownership before persisting loaded text (#5965)',
        note: '修复页面中的旧草稿可能覆盖其他标签页新保存内容的问题。写入前检查草稿文本和版本归属，保护未发送内容。51 项草稿模块测试和 97 项界面测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5965',
      },
      {
        title: 'fix(review-watch): retry failed comment fetches instead of dropping comments (#5904)',
        note: '修复轮询把评论抓取失败当成无新评论、推进游标后漏掉评论的问题。失败时保留游标，下轮重试。62 项相关测试通过。上游 PR 标注由 AI Agent 编写。',
        url: 'https://github.com/gptme/gptme/pull/5904',
      },
      {
        title: 'fix(eval): preserve real results after future drain timeout (#5914)',
        note: '修复并行评测在等待超时后把仍在运行的任务提前标记为失败的问题。等待执行池收尾后保留已运行任务的实际结果，未开始且取消的任务仍记为超时。43 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5914',
      },
      {
        title: 'fix(llm): restore canonical tool names in non-streaming Responses (#5924)',
        note: '修复非流式 OpenAI Responses 只输出供应商侧工具别名、导致框架无法找到已注册工具的问题。将别名映射回原工具名称，与流式路径保持一致。403 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5924',
      },
      {
        title: 'fix(llm): retry transient openai-subscription token refresh failures (#5925)',
        note: '修复 OpenAI 订阅登录刷新令牌时，临时网络错误会中断交互会话的问题。将传输失败纳入已有重试预算，保留无效凭据的错误处理。206 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5925',
      },
      {
        title: 'fix(telemetry): price custom-provider models under their own namespace (#5927)',
        note: '修复自定义模型的遥测成本误用 OpenAI 价格的问题。按自定义供应商命名空间查询价格，未定价模型的记录成本归零。回归样例从错误计入约 0.53 美元恢复为 0，159 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5927',
      },
      {
        title: 'fix: constrain tools in Claude Code evaluations (#5286)',
        note: '修复 Claude Code 评测中工具清单未正确约束实际可用工具的问题。统一两个启动路径的工具映射，让默认隔离评测按指定工具集运行，减少宿主设置对评分的影响。PR 记录显示相关测试有 121 项通过。',
        url: 'https://github.com/gptme/gptme/pull/5286',
      },
      {
        title: 'fix(codeblock): preserve six-backtick Markdown fences (#5330)',
        note: '修复 Markdown 解析器把六反引号的开围栏当作三个反引号处理的问题，避免流式输出中的内嵌三反引号提前结束代码块或丢掉后续块。让代码提取与推理边界扫描采用一致的围栏规则。PR 记录显示 9 项专项用例和 620 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5330',
      },
      {
        title: 'fix(prompts): tolerate undecodable agent files during startup (#5285)',
        note: '旧编码的 Agent 指令文件可能在启动去重阶段触发解码异常，导致程序无法启动。对无法解码的文件保留附件和路径去重，跳过内容哈希，并覆盖用户配置与工作区两个入口。',
        url: 'https://github.com/gptme/gptme/pull/5285',
      },
      {
        title: 'fix(docs): restore stable release notes to the changelog (#5370)',
        note: '补回因标签发布与文档构建分支不同步而缺失的 v0.36.0 和 v0.37.0 发布说明。修复 Sphinx 更新日志入口，并增加回归测试验证发布说明在生成站点中的链接。',
        url: 'https://github.com/gptme/gptme/pull/5370',
      },
      {
        title: 'fix: resolve compaction recovery ranges from the active branch (#5308)',
        note: '修复 Agent 对话压缩后，恢复引用可能指向错误消息或主分支记录的问题。让溢出处理、手动裁剪和自动裁剪都从当前分支的持久化记录定位原文，仅在唯一匹配时生成引用。PR 记录显示 536 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5308',
      },
      {
        title: 'fix: make autocompact pruning safe for overlapping cleanup (#5310)',
        note: '修复两个自动压缩任务同时清理同一条状态记录时抛出 KeyError、打断压缩恢复的问题。让 3 条清理路径都允许重复删除，并补充并发回归用例。PR 记录显示 3 项并发用例和 747 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5310',
      },
      {
        title: 'fix: preserve compaction recovery offsets across skipped log rows (#5307)',
        note: '修复对话日志含残缺或无效记录时，压缩恢复引用可能读到前一条消息的问题。统一字节索引与日志读取器的解析规则，让被跳过的行只推进字节偏移。5 项专项回归通过，覆盖残缺记录、空行、无效时间戳和不同换行格式。',
        url: 'https://github.com/gptme/gptme/pull/5307',
      },
      {
        title: 'fix: use consistent token estimates for overflow retries (#5309)',
        note: '统一上下文溢出重试门槛和裁剪收益的 token 估算口径，避免历史用量导致过早停止裁剪。回归中，24,006 token 的对话裁剪后达到约 15,606 token，PR 记录显示 334 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5309',
      },
      {
        title: 'fix(completion-verification): skip tox.ini without default commands (#5434)',
        note: '修复自动验收把未执行测试命令的 tox 运行判为通过的问题。只有默认环境存在有效命令时才选择 tox，支持继承命令和显式选择的环境。',
        url: 'https://github.com/gptme/gptme/pull/5434',
      },
      {
        title: 'fix(codeblock): preserve shell heredocs across Markdown fences (#5287)',
        note: '统一 Markdown 代码提取和推理扫描的 shell 语法状态，避免 heredoc 正文内的围栏提前截断流式命令，覆盖超过 200 行的正文、数字定界符和注释场景。',
        url: 'https://github.com/gptme/gptme/pull/5287',
      },
      {
        title: 'fix: handle removed working directories during chat startup (#5334)',
        note: '修复进程工作目录已删除时，即使传入有效绝对路径也无法启动对话的问题。配置加载优先使用调用方指定的工作区，并为 CLI 提供明确的目录恢复提示。',
        url: 'https://github.com/gptme/gptme/pull/5334',
      },
      {
        title: 'fix(tools): preserve content carriage returns during edits (#5277)',
        note: '修复 CRLF 文件编辑时，整文件换行归一化误删未修改行中的字面回车字符的问题。将归一化限定在传入的替换文本，覆盖补丁编辑、行哈希编辑和 Morph 路径，PR 记录显示 770 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5277',
      },
      {
        title: 'docs: document the Windows desktop installer in Getting Started (#5372)',
        note: '在入门文档补齐 Windows 原生桌面版的 x64 安装步骤和最新版下载入口，保留 WSL 与 Docker 的命令行用法，并对 Sphinx 生成的页面添加回归验证。',
        url: 'https://github.com/gptme/gptme/pull/5372',
      },
      {
        title: 'fix: accept wider closing fences for executable Markdown blocks (#5338)',
        note: '修复较长的 Markdown 闭合围栏可能导致已完成的 shell 代码块及后续命令被丢弃的问题。统一可执行代码提取、推理扫描和终端渲染的围栏判定，保留普通文件内容的解析规则。',
        url: 'https://github.com/gptme/gptme/pull/5338',
      },
      {
        title: 'fix(cli): Parse resume session names as TOML (#5336)',
        note: '用 TOML 解析器读取恢复会话时显示的顶层名称，避免误把 MCP 服务名称当成会话名，并正确处理转义字符和目录名回退。PR 记录显示 7 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5336',
      },
      {
        title: 'fix: retain the repository in Actions log recovery commands (#5333)',
        note: '让 GitHub Actions 日志截断或读取失败时生成的恢复命令保留目标仓库，避免复制执行后查询当前工作目录对应的仓库。统一 3 类提示，PR 记录显示 705 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5333',
      },
      {
        title: 'fix: Use canonical registry IDs when loading MCP servers (#5328)',
        note: '修复通过简称查找 MCP 注册表服务后无法连接的问题。查找完成后使用规范 ID 执行去重、连接、工具注册和回滚，PR 记录显示 262 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5328',
      },
      {
        title: 'fix: retain plugins selected by entry-point aliases (#5327)',
        note: '修复按入口点别名或包名启用插件后，插件因清单名不同被意外丢弃的问题。保留已通过校验的插件，并让能力列表反映实际加载结果。PR 记录显示 232 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5327',
      },
      {
        title: 'fix: preserve Responses phases across split code fences (#5363)',
        note: '修复 OpenAI Responses API 的代码围栏跨多个文本项时，字面标签被误当成推理标记、原生工具调用显示错位的问题。跨文本项识别围栏，并在后续请求中按原顺序重放原生调用。',
        url: 'https://github.com/gptme/gptme/pull/5363',
      },
      {
        title: 'fix(skills): keep Git installer operands positional (#5409)',
        note: '加固 Git 技能安装流程，确保仓库和目录参数按位置解析，避免目录名被当作选项后触发完整检出。覆盖 clone 和 sparse-checkout 两个入口。',
        url: 'https://github.com/gptme/gptme/pull/5409',
      },
      {
        title: 'fix(llm): keep managed model listings on gptme.ai (#5415)',
        note: '加固托管 Device Flow 登录后的模型列表请求，让托管凭据只随请求发往指定服务，并兼容旧版自托管配置和 API Key 模式。PR 记录显示 6 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5415',
      },
      {
        title: 'fix(gh): keep OR searches scoped to the selected repository (#5410)',
        note: '修复 GitHub Issue 和 PR 列表中的 OR 搜索可能返回其他仓库结果的问题。将仓库筛选应用到整个搜索表达式，同时保留简单查询和已分组查询的行为。PR 记录显示 8 项专项回归通过。',
        url: 'https://github.com/gptme/gptme/pull/5410',
      },
      {
        title: 'fix(commands): preserve literal conversation IDs in /delete (#5424)',
        note: '修复删除会话时把 ID 中的空格或类似选项的文本误当成参数的问题，减少误删会话的风险。同步调整 CLI、终端界面和自动补全，PR 记录显示 576 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5424',
      },
      {
        title: 'fix(server): replay missed conversation events on reconnect (#5487)',
        note: '为 Web 对话的 SSE 重连加入会话游标，按顺序补发断线期间遗漏的文本和消息编辑。超出事件保留范围时回读完整持久化记录。PR 记录显示 805 项相关服务端测试、3,505 项 Web 测试和 2 项端到端测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5487',
      },
      {
        title: 'fix(prompts): eliminate redundant instruction ownership scans (#5543)',
        note: '减少启动、切换目录和按工具目标加载工作区指令时重复进行的文件归属检查。在 24 层目录的基准场景中，启动检查从 1,466 次降至 746 次，中位耗时从 122.07 毫秒降至 92.58 毫秒。PR 记录显示 403 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5543',
      },
      {
        title: 'fix(llm): surface exhausted OpenAI billing quota immediately (#5340)',
        note: '区分 OpenAI 的账单额度耗尽和临时限流，在额度耗尽时立即返回错误，并保留临时限流的重试。24 项专项回归和 521 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5340',
      },
      {
        title: 'fix(server): compare authentication tokens as bytes (#5284)',
        note: '统一服务端鉴权令牌的字节比较方式，修复非 ASCII 凭据触发服务端异常的问题。PR 记录显示 8 项专项回归和 182 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5284',
      },
      {
        title: 'fix(prompts): retain context command output and report silent failures (#5211)',
        note: '修复工作区上下文命令输出含无效 UTF-8 字节时整段内容被丢弃的问题，保留仍可解码的输出。命令失败时即使没有错误输出也会显示退出码，便于定位上下文缺失原因。PR 记录显示 5 项专项回归和 154 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5211',
      },
      {
        title: 'fix(browser): reuse remote CDP default context (#5591)',
        note: '连接远程 Chrome 时复用服务提供的默认 CDP 浏览器上下文，避免额外创建上下文导致页面读取超时，并保留本地会话隔离。PR 记录显示 517 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5591',
      },
      {
        title: 'fix(mcp): bound server tool descriptions and parameter metadata (#5553)',
        note: '为单个 MCP 服务的工具描述总量、参数说明和枚举增加上限，同时约束导入和模型请求序列化，控制每次请求的工具元数据体积。4 项专项回归通过。',
        url: 'https://github.com/gptme/gptme/pull/5553',
      },
      {
        title: 'fix: resolve startup tool companions across the allowlist (#5210)',
        note: '按完整工具允许列表解析启动时的配套依赖，修复已允许的配套工具仍被判为缺失的问题。覆盖 CLI 显式选择、增量选择和环境变量配置，821 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5210',
      },
      {
        title: 'fix(mcp): release stale load marks and import labels (#5598)',
        note: '修复 MCP 配置替换或卸载后旧状态滞留，以及跨工作区同名服务被误标为导入的问题。按配置对象跟踪会话状态，PR 记录显示 1,340 项 MCP 相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5598',
      },
      {
        title: 'fix(hashline): preserve explicit blank edit lines (#5264)',
        note: '修复按行哈希编辑时，显式插入的空白行被当成删除或在替换结尾丢失的问题。验证实际落盘内容，6 项专项和 377 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5264',
      },
      {
        title: 'fix: preserve MCP workspace settings when reconnecting (#5325)',
        note: '让重连创建的 MCP 客户端在连接前继承工作区根目录和交互输入回调，避免首个请求使用空配置。2 项专项回归通过。',
        url: 'https://github.com/gptme/gptme/pull/5325',
      },
      {
        title: 'fix(guardrails): refuse piped code through additional shells and runners (#5603)',
        note: '扩展命令安全策略对多种 Shell 与命令运行器的识别，阻止将管道输入当作代码执行，同时允许作为数据传递。1,889 项策略测试通过，包含 17 项新增解析用例。',
        url: 'https://github.com/gptme/gptme/pull/5603',
      },
      {
        title: 'fix(prompts): scope checkout trust to each conversation (#5545)',
        note: '为每个对话保存启动时的工作区根目录和归属，恢复日志或重建提示词时继续使用该对话的信任判定，避免进程级缓存影响其他对话。',
        url: 'https://github.com/gptme/gptme/pull/5545',
      },
      {
        title: 'fix(server): wake idle conversations when background shell jobs finish (#5109)',
        note: '后台命令完成后，按原会话和分支唤醒空闲对话，确保结果无需等待用户再次发送消息即可送达。沿用服务端调度规则，5 项专项用例通过。',
        url: 'https://github.com/gptme/gptme/pull/5109',
      },
      {
        title: 'fix(prompts): require user consent for external instruction symlinks (#5546)',
        note: '为自动加载的工作区指令添加外部文件访问同意要求，统一启动、切换目录和工具访问时的校验，防止意外把工作区外的私有内容纳入提示。6 项专项回归通过。',
        url: 'https://github.com/gptme/gptme/pull/5546',
      },
      {
        title: 'fix(mcp): surface HTTP errors from tool calls (#5525)',
        note: '修复远程 MCP 工具请求遇到 HTTP 错误后一直等待 JSON-RPC 响应的问题。将最终错误返回等待方，并避免自动重放结果未知的调用。480 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5525',
      },
      {
        title: 'fix(mcp): load remote-only servers from the official registry (#5190)',
        note: '支持从官方 MCP 注册表加载只有远程端点的服务，保留 Streamable HTTP 或 SSE 声明并应用到实际连接。兼容仅提供本地包的条目，312 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5190',
      },
      {
        title: 'fix(prompts): preserve startup instruction deduplication across requests (#5544)',
        note: '将启动时已加载指令的来源和内容哈希随对话记录保存，后续请求重建提示词时据此去重，避免切换目录触发重复注入。',
        url: 'https://github.com/gptme/gptme/pull/5544',
      },
      {
        title: 'fix: close MCP sessions during CLI and TUI shutdown (#5517)',
        note: '在命令行和终端界面退出或重启交接前关闭已配置和动态加载的 MCP 会话，由建立连接的任务完成清理，及时回收子进程与 HTTP 会话。',
        url: 'https://github.com/gptme/gptme/pull/5517',
      },
      {
        title: 'fix(mcp): carry registry remote headers and resolved URL variables (#5661)',
        note: '修复从官方 MCP 注册表加载远程服务时遗漏请求头和地址变量的问题。使用注册信息中的默认值补全配置，并在缺少必填项时提示用户补充。PR 记录显示 4 项专项回归和 442 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5661',
      },
      {
        title: 'fix(server): initialize conversation tools before parsing /rerun messages (#5713)',
        note: '修复服务端重跑历史助手消息时无法识别有效 Markdown 工具调用的问题。解析前按该会话的配置初始化可用工具，使预览和执行使用同一套允许列表。重跑端点 18 项测试及相关套件 307 项测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5713',
      },
      {
        title: 'fix(webui): show the inherited model on the new-chat picker (#5209)',
        note: '修复新建对话在模型列表尚未加载时短暂显示错误模型的问题。先显示服务端默认选项，解析后再展示具体模型。8 项浏览器测试和 3,222 项 Web 单元测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5209',
      },
      {
        title: 'docs(server): document saved approval self-grant boundary (#5725)',
        note: '明确 gptme 会话审批记录的隔离边界和部署前提，区分防止配置误改与隔离本机进程的两类保护。补充面向运维的说明与文档回归检查，审批策略套件 24 项测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5725',
      },
      {
        title: 'fix(init): preserve existing files when template copy fails (#5833)',
        note: '修复强制应用项目模板时，复制失败可能造成原文件丢失的问题。先将新文件写入临时目录，成功后再原子替换目标。2 项专项回归和 146 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5833',
      },
      {
        title: 'fix(config): reject padded or relative XDG_CONFIG_HOME (#5831)',
        note: '修复无效的 XDG_CONFIG_HOME 会将用户配置读写到当前项目目录的问题。统一用户配置与凭据目录的路径校验，发现无效路径时回退到用户主目录下的默认位置。3 项专项回归和 268 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5831',
      },
      {
        title: 'fix(config): warn and default on scalar hooks/context/plugins sections (#5834)',
        note: '修复 hooks、context 或 plugins 配置段被误写成标量时导致 CLI 无法启动的问题。对 3 个配置段发出明确告警并回退到默认值，方便用户进入向导或诊断流程。363 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5834',
      },
      {
        title: 'fix(rag): only delete conversation exports that gptme wrote (#5812)',
        note: '收紧 RAG 会话导出的清理范围，避免处理空会话时误删目录中的同名用户文件，同时保留旧导出文件的清理能力。RAG 工具套件 53 项测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5812',
      },
      {
        title: 'fix(server): carry completed cwd and harden handoff follow-ups (#5839)',
        note: '让服务端在请求之间保留已经完成的工作目录变更，并在回滚失败时按最后一次确认的目录重建 Shell，避免后续工具继承错误状态。13 项专项测试覆盖跨请求执行、回滚和工作进程清理。',
        url: 'https://github.com/gptme/gptme/pull/5839',
      },
      {
        title: 'fix(config): ignore unknown saved [chat] keys when loading a conversation (#5832)',
        note: '修复恢复旧会话时遇到新版配置字段便中止的问题。读取存档时提示并跳过未知键，保留其余设置及 API 输入的严格校验。19 项会话配置测试和 353 项相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5832',
      },
      {
        title: 'fix(init): write scaffold files atomically so interrupts preserve existing content (#5835)',
        note: '将脚手架生成和模板个性化的写入改为先落盘再原子替换，避免进程中断留下空文件或半成品。覆盖 gptme.toml、AGENTS.md 和 README.md，4 项专项回归及 37 项初始化相关测试通过。',
        url: 'https://github.com/gptme/gptme/pull/5835',
      },
    ],
  },
  {
    name: 'modelcontextprotocol / rust-sdk',
    url: 'https://github.com/modelcontextprotocol/rust-sdk',
    stars: '4.1k+',
    desc: 'MCP 的官方 Rust SDK，支持 stdio 和 Streamable HTTP 客户端与服务端。MCP 由 Anthropic 发起，并捐献给 Linux Foundation 旗下 AAIF。OpenAI Codex 的 Rust 工作区直接依赖该 SDK 的 rmcp 包，crates.io 累计下载超 5,400 万次。',
    prs: [
      {
        title: 'fix: stateful session workers ignore config.cancellation_token after shutdown (#1427)',
        note: 'Streamable HTTP 的有状态会话在关闭后会残留后台 worker。补齐取消信号从服务端到会话任务的传递，并用回归用例验证关闭时能回收任务。',
        url: 'https://github.com/modelcontextprotocol/rust-sdk/pull/1427',
      },
      {
        title: 'fix: reject unadvertised capability methods by default (#1446)',
        note: '默认处理器曾对服务端未声明的能力返回空成功，容易误导客户端的能力发现。按能力声明返回成功或标准的 JSON-RPC 方法不存在错误，并补充跨语言回归验证。',
        url: 'https://github.com/modelcontextprotocol/rust-sdk/pull/1446',
      },
    ],
  },
  {
    name: 'tox-dev / tox',
    url: 'https://github.com/tox-dev/tox',
    stars: '3.9k+',
    desc: 'Python 测试与任务自动化工具，为不同 Python 版本创建隔离环境，安装依赖并运行测试。Django 和 Sentry 的 Python SDK 仓库均提供 tox 测试配置，JetBrains PyCharm 提供专门的 tox 运行配置。PyPI 近 30 天下载超 1,800 万次。',
    recognition: {
      text: '4.67.16 修复依赖哈希包含大写十六进制字符时校验失败。4.67.18 改进旧版 Python 解包源码包的兼容性，并修复自动补全忽略已传入配置路径的问题。',
      links: [
        { label: '4.67.16', url: 'https://github.com/tox-dev/tox/releases/tag/4.67.16' },
        { label: '4.67.18', url: 'https://github.com/tox-dev/tox/releases/tag/4.67.18' },
      ],
    },
    prs: [
      {
        title: 'fix(install): accept uppercase hash digests (#4463)',
        note: '依赖文件中的 SHA-256、SHA-384 和 SHA-512 摘要包含大写字符时，tox 会在调用 pip 前拒绝安装。允许混合大小写并统一比较形式，避免仅改变大小写便重建测试环境。补充解析与安装回归测试，PR 记录显示 31 项检查通过。',
        url: 'https://github.com/tox-dev/tox/pull/4463',
      },
      {
        title: 'fix(package): strip unsafe sdist modes and owners on Python ≤3.11.3 (#4487)',
        note: '加固 Python 3.11.3 及更早版本下的源码包解压，为旧版 Python 的兼容路径补齐归档权限、文件所有权和条目类型校验。PR 在 Python 3.11.3 容器中完成修复前后验证。',
        url: 'https://github.com/tox-dev/tox/pull/4487',
      },
      {
        title: 'fix(config): keep a joined --conf or --root during shell completion (#4486)',
        note: '修复 tox 命令行自动补全丢失已输入配置路径的问题。保留等号形式的 --conf 和 --root 参数，让补全能从用户指定的配置或项目目录读取环境列表。',
        url: 'https://github.com/tox-dev/tox/pull/4486',
      },
    ],
  },
  {
    name: 'project-zot / zot',
    url: 'https://github.com/project-zot/zot',
    stars: '3k+',
    desc: '遵循 OCI Distribution 规范的容器镜像和制品仓库，支持复制、保留策略和垃圾回收。项目官网列出 Cisco Systems 为赞助方，2022 年加入 CNCF Sandbox，GitHub 已获超过 3,000 Star。',
    recognition: {
      text: 'v2.1.24 修复镜像标签恢复后过早清理、垃圾回收时改写未变化的索引、签名重复同步，以及审计日志被普通日志级别过滤的问题。',
      links: [
        { label: 'v2.1.24', url: 'https://github.com/project-zot/zot/releases/tag/v2.1.24' },
      ],
    },
    prs: [
      {
        title: 'fix: protect recovered tags during the pull retention window (#4757)',
        note: '重建镜像元数据时，丢失的拉取时间会被设为 Unix 纪元，导致垃圾回收可能立即误删近期用过的旧标签。为恢复标签从重建时刻起保留一个配置周期，覆盖 BoltDB、Redis 和 DynamoDB 三种后端，并补充回归验证。',
        url: 'https://github.com/project-zot/zot/pull/4757',
      },
      {
        title: 'fix(gc): preserve unchanged repository indexes (#4775)',
        note: '垃圾回收会重写内容未变的镜像索引，导致服务重启时重复解析仓库元数据。对比回收前后的清单描述符，仅在实际内容变化时写入索引，使启动时可复用已有元数据。用真实本地镜像存储验证重复回收和孤立 blob 清理，PR 记录的 Go 垃圾回收包语句覆盖率为 96.3%。',
        url: 'https://github.com/project-zot/zot/pull/4775',
      },
      {
        title: 'fix(sync): skip unchanged legacy Cosign signatures (#4796)',
        note: '修复镜像仓库定时同步时误将镜像摘要与 Cosign 签名摘要比较的问题，避免重复传输未变化的签名和重写元数据。两个本地仓库的集成回归覆盖首次复制、未变化跳过和同标签签名更新 3 个阶段。',
        url: 'https://github.com/project-zot/zot/pull/4796',
      },
      {
        title: 'fix(log): always write audit entries regardless of main log level (#4823)',
        note: '将容器镜像仓库的审计日志与主日志级别分开，确保开启审计后仍会记录写入等关键操作。专项回归覆盖 warn 和 error 两级配置，Go API 模块测试和日志专项测试通过。',
        url: 'https://github.com/project-zot/zot/pull/4823',
      },
    ],
  },
  {
    name: 'agronholm / anyio',
    url: 'https://github.com/agronholm/anyio',
    stars: '2.5k+',
    desc: 'Python 异步并发库，在 asyncio 和 Trio 两套运行后端上提供统一的任务、并发和网络接口，并附带 pytest 插件。OpenAI 与 Anthropic 的官方 Python SDK 都将 AnyIO 列为直接依赖。PyPI 近 30 天下载超 10 亿次。',
    prs: [
      {
        title: 'fix: preserve asyncio callback context in pytest exception notes (#1482)',
        note: '异步 pytest 测试中，回调异常缺少回调名称，尤其难以定位内置回调。把事件循环的诊断消息附到原始异常上，并覆盖内置回调失败场景。',
        url: 'https://github.com/agronholm/anyio/pull/1482',
      },
    ],
  },
  {
    name: 'bytecodealliance / wasm-tools',
    url: 'https://github.com/bytecodealliance/wasm-tools',
    stars: '1.8k+',
    desc: 'Bytecode Alliance 维护的 WebAssembly 工具集，覆盖模块与组件的解析、校验、文本和二进制转换，以及测试用变体生成。联盟由 Mozilla、Fastly、Intel 和 Red Hat 共同发起。crates.io 上的 wasm-tools 包累计下载超 65 万次。',
    recognition: {
      text: 'v1.264.0 修复代码移动变换在每层嵌套中重复克隆整棵语法树的问题。',
      links: [
        { label: 'v1.264.0', url: 'https://github.com/bytecodealliance/wasm-tools/releases/tag/v1.264.0' },
      ],
    },
    prs: [
      {
        title: 'fix: Code-motion mutation retains a full syntax-tree clone at every nesting level (#2825)',
        note: '代码变换递归遍历语法树时，每深入一层都会保留一份完整副本，深层模块使活跃内存呈二次增长。改为借用节点遍历，并补充深层嵌套回归测试。',
        url: 'https://github.com/bytecodealliance/wasm-tools/pull/2825',
      },
    ],
  },
  {
    name: 'oceanbase / powercontext',
    url: 'https://github.com/oceanbase/powercontext',
    stars: '1.7k+',
    desc: 'OceanBase 开源的 Agent 长期记忆与上下文交接框架，可在不同会话和工具间保留项目进度、决策与验证记录。OceanBase 数据库最早在阿里巴巴旗下淘宝上线，研发团队于 2014 年转入蚂蚁集团。PowerContext 支持 OpenAI Codex、Anthropic Claude Code 和 Google Antigravity 等 Agent 宿主。在项目公布的 LoCoMo 基准中，1,540 道计分题的准确率为 90.78%，完整上下文重放基线为 52.9%。',
    recognition: {
      text: 'v1.6.1 修复流式对话的记忆记录及切换网关后的上下文续接。v1.6.2 加入 Google Antigravity 接入，恢复桌面端的记忆复制与来源追溯，并修复切换服务时草稿丢失的问题。v1.6.3 点名记录桌面连接后的空间选择恢复，也收录了网关遥测和知识库安装文档。',
      links: [
        { label: 'v1.6.1', url: 'https://github.com/oceanbase/powercontext/releases/tag/powercontext-v1.6.1' },
        { label: 'v1.6.2', url: 'https://github.com/oceanbase/powercontext/releases/tag/powercontext-v1.6.2' },
        { label: 'v1.6.3', url: 'https://github.com/oceanbase/powercontext/releases/tag/powercontext-v1.6.3' },
      ],
    },
    prs: [
      {
        title: 'feat(gateway): configure output token ceilings per channel and model (#3356)',
        note: '为网关增加按上游渠道和模型配置的输出 Token 上限。同一模型在不同渠道可设不同上限，显式超限的请求会在转发前返回允许值。上游报告 13 项多渠道集成测试、66 项网关行为测试和 6 项渠道单元测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/3356',
      },
      {
        title: "feat(gateway): route named upstream channels in one process (#3009)",
        note: "实现单个 Gateway 进程按命名渠道选择上游，允许不同渠道使用各自的模型、凭据和适配器。多渠道的 3 项回归测试通过。",
        url: 'https://github.com/oceanbase/powercontext/pull/3009',
      },
      {
        title: "test(migrations): use fresh runner after acknowledged recovery (#3280)",
        note: '修复 OceanBase 中断迁移恢复测试，使用新的迁移执行器复跑，核验重复执行的幂等性。目标回归在真实 OceanBase 上通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/3280',
      },
      {
        title: "fix(gateway): accept Kimi's www authorization host during device login (#3043)",
        note: "修复 Kimi 设备登录无法打开官方授权页面的问题。网关接受 Kimi 的官方授权地址，并继续校验授权地址。上游 PR 报告 8 项网关认证测试通过。",
        url: 'https://github.com/oceanbase/powercontext/pull/3043',
      },
      {
        title: "docs(knowledge-base): add first-retrieval walkthrough and expose the guide (#3213)",
        note: "给文档补上将知识库装到现有服务、上传第一份文档并验证可检索的流程，同时在中英文导航中增加入口。官方文档构建验证了 399 个公开页面的链接。",
        url: 'https://github.com/oceanbase/powercontext/pull/3213',
      },
      {
        title: "feat(gateway): serve OpenAI-compatible model discovery (#3181)",
        note: "为网关补齐 OpenAI 兼容的模型发现接口，让客户端在独立和集成部署中都能查询可用模型。上游 PR 报告 62 项网关行为测试通过。",
        url: 'https://github.com/oceanbase/powercontext/pull/3181',
      },
      {
        title: "fix(desktop): recover space selection after connection (#2953)",
        note: "默认空间缺失或无权访问时保留已验证的桌面连接，让用户重新选择空间，并补齐空间列表加载失败后的恢复。合并版本通过 192 项界面测试，v1.6.3 发布说明点名。",
        url: 'https://github.com/oceanbase/powercontext/pull/2953',
      },
      {
        title: 'fix(gateway): preserve distinct terminal turn captures (#2717)',
        note: '同一用户轮次的不同最终回复曾共享记忆来源标识，导致后一次回复被判为冲突。按回复内容区分来源、对重复内容保持幂等，覆盖串行重试和并发回复。PR 记录显示网关执行语义套件 86 项测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/2717',
      },
      {
        title: 'fix(gateway): record completed turns from Chat SSE (#2812)',
        note: 'Chat Completions 流式回复可正常送达，但网关曾把 SSE 当成单个 JSON 解析，导致已完成轮次丢失记忆记录。按顺序重组主候选回复的文本增量，等待轮次完成再记录。进程级回归验证流式与等价 JSON 回复生成一致的会话记录。',
        url: 'https://github.com/oceanbase/powercontext/pull/2812',
      },
      {
        title: 'fix(gateway): strip replayed plugin context before model admission (#2809)',
        note: '修复从插件切换到网关后，Codex 与 OpenCode 的历史会话可能无法继续的问题。网关识别并规范化历史中的旧插件上下文，保留原有发送和发布校验。两种客户端均补上回归，PR 记录显示网关工作区有 290 项测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/2809',
      },
      {
        title: 'fix(knowledge-base): clear the import spinner when retries settle (#2802)',
        note: '知识库导入重试结束后，旧的加载动画可能改变按钮的无障碍名称，使后续重试无法定位控件。用请求的实际状态控制动画与按钮的忙碌状态，并端到端验证动画被中断后仍可重试，原始文件内容和幂等键正确复用。',
        url: 'https://github.com/oceanbase/powercontext/pull/2802',
      },
      {
        title: 'fix(gateway): omit unsupported Codex subscription options (#2798)',
        note: '部分客户端传入 Codex 订阅端点不支持的采样和缓存选项时，网关请求会返回 HTTP 400。按上游类型处理参数，保留 API Key 路径的配置。通过网关进程级回归验证两类请求的实际出站内容。',
        url: 'https://github.com/oceanbase/powercontext/pull/2798',
      },
      {
        title: 'fix(gateway): replay context for headerless conversations (#2813)',
        note: '缺少会话标识请求头时，网关可能漏掉上下文注入，或在工具续跑时重复准备同一轮上下文。为符合条件的会话建立进程内标识，复用本轮上下文并保留既有校验。',
        url: 'https://github.com/oceanbase/powercontext/pull/2813',
      },
      {
        title: 'test(atomic-memory): preserve prior revisions during correction recovery (#2753)',
        note: '为原子记忆的纠正恢复补回归测试，验证重试耗尽时仍保留较早的有效修订、证据与历史，并继续处理后续来源。更新分支上 226 项测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/2753',
      },
      {
        title: 'Enable cost guidance and cached prefix reuse for Chat Completions (#2815)',
        note: '补齐 Chat Completions 路径的成本提示和缓存前缀复用。符合条件的非流式会话可复用已记录的提示词前缀来提取记忆，并通过网关进程级测试验证两种行为。',
        url: 'https://github.com/oceanbase/powercontext/pull/2815',
      },
      {
        title: 'feat(gateway): bind model requests to an explicit Scope (#2810)',
        note: '让共享网关上的 Chat 和 Responses 请求按项目选择记忆范围，并将该范围贯穿检索、复用和记录，沿用原有访问校验。回归覆盖多项目经同一网关请求时的范围绑定。',
        url: 'https://github.com/oceanbase/powercontext/pull/2810',
      },
      {
        title: 'fix(test): validate Scope-owned Topic Memory in supervisor acceptance (#2883)',
        note: '修复验收工具把主题记忆误判为发布失败的问题。按 Scope 验证已发布主题、处理进度和混合检索，并用 CLI 回归覆盖 4 类记忆处理器。',
        url: 'https://github.com/oceanbase/powercontext/pull/2883',
      },
      {
        title: 'fix(gateway): keep harness reminders out of turn selection (#2771)',
        note: '修复宿主追加的独立提醒被网关误当作本轮用户提问的问题，避免召回偏离原问题或漏记此前的工具步骤。让记忆召回、上下文复用和会话记录共用同一套用户提问识别规则，同时照常转发宿主提醒。PR 记录显示网关工作区有 278 项测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/2771',
      },
      {
        title: 'Add completion-aware outcome guidance to coding plugins (#2863)',
        note: '为 Claude Code、Codex 和 OpenCode 三种插件补齐任务结果记录指引，在任务确实完成或明确中断时写入结果，支持后续经验提炼。为 OpenCode 补上原生工具，复用现有接口与权限规则，并更新集成文档和回归测试。',
        url: 'https://github.com/oceanbase/powercontext/pull/2863',
      },
      {
        title: 'Restore copy and provenance in Desktop memory details (#2958)',
        note: '为 OceanBase PowerContext 桌面端的记忆详情恢复正文复制和来源引用，支持查看精确修订版本并复制为 JSON，便于追溯 Agent 使用的记忆。复用现有桌面接口，无需迁移数据。PR 记录显示 87 项 Vitest 测试和 8 项 Node 测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/2958',
      },
      {
        title: 'fix(runtime): isolate spawned artifact worker waits (#2962)',
        note: '修复慢速制品处理子进程占用服务端共享线程池，导致其他后台任务无法及时启动的问题。每个子进程由 1 条专用线程负责回收，结果通过可取消的异步 I/O 读取。端到端回归验证原子记忆等待模型时，用户画像任务仍能发布新版本，Python 3.14 相关套件 112 项测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/2962',
      },
      {
        title: 'fix(runtime): reap artifact workers when initializer cleanup fails (#3133)',
        note: '修复初始化器退出失败后，产物处理子进程和接收套接字可能泄漏的问题。启动器在交接前负责终止并回收子进程、关闭套接字，清理完成后再传递调用方的取消信号。上游最终复审记录显示 152 项相关测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/3133',
      },
      {
        title: 'Install and configure PowerContext for Antigravity (#2872)',
        note: '为 Google Antigravity 新增原生 PowerContext 插件，支持通过 CLI 安装、更新连接和诊断。通过 MCP 和生命周期钩子把项目记忆带入会话，并支持按需记录提示词。139 项相关测试通过，另在 Antigravity 1.5.18 与真实 PowerContext Server 上验证插件发现及记忆召回。',
        url: 'https://github.com/oceanbase/powercontext/pull/2872',
      },
      {
        title: 'fix(desktop): protect Memory drafts during service switches (#2954)',
        note: '修复 PowerContext 桌面端切换服务时可能写入旧工作空间或丢失未保存记忆草稿的问题。仅在新工作空间验证成功后切换，并为后台连接失败提供重试入口、关闭草稿时提供确认。合并结果通过 102 项界面测试和 Chromium 冒烟验证，覆盖 Esc、关闭按钮和取消三个入口。',
        url: 'https://github.com/oceanbase/powercontext/pull/2954',
      },
      {
        title: 'docs(website): shorten homepage CTA label to Quickstart (#3031)',
        note: '将 PowerContext 中英文官网首页的主按钮分别精简为「快速开始」和 Quickstart，沿用原有安装入口。PR 记录显示网站套件 57 项测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/3031',
      },
      {
        title: 'docs(knowledge-base): make plugin install instructions repeatable (#3121)',
        note: '修正 PowerContext 知识库插件的安装说明，使重复安装能够更新目标目录中的文件，避免把源目录再嵌套一层。同步维护中英文工作流指南和插件 README，用实际文档命令验证了 3 条安装流程，包括隐藏文件复制。',
        url: 'https://github.com/oceanbase/powercontext/pull/3121',
      },
      {
        title: 'Expose Rust Gateway telemetry in the reference stack (#2843)',
        note: '为 OceanBase PowerContext 的 Rust 模型网关接入 Prometheus 指标、可选 OTLP 链路追踪及 Grafana 仪表盘。记录调用耗时和供应商报告的用量，支持从指标跳转 Tempo 追踪。指标不包含请求正文，Rust 网关工作区 326 项测试通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/2843',
      },
      {
        title: 'fix(desktop): distinguish readiness 503 overload from invalid response (#3148)',
        note: '让 PowerContext 桌面端区分服务尚未就绪、请求过载和响应格式异常，避免将可诊断的过载误报为无效响应。API、传输与服务发现三套 Rust 测试共 40 项通过。',
        url: 'https://github.com/oceanbase/powercontext/pull/3148',
      },
    ],
  },
  {
    name: 'modelcontextprotocol / php-sdk',
    url: 'https://github.com/modelcontextprotocol/php-sdk',
    stars: '1.6k+',
    desc: 'MCP 官方 PHP SDK，由 PHP Foundation、Anthropic 的 MCP 团队与 Symfony 合作推进，支持用 PHP 构建 MCP 客户端和服务端。Packagist 的 mcp/sdk 月下载超 230 万次。',
    prs: [
      {
        title: 'Make client request handler results covariant (#770)',
        note: 'PHPStan 在最高检查级别会拒绝将交互请求、模型采样和根目录三类内置处理器注册到客户端。将仅用于返回值的泛型声明为协变，使具体结果类型符合客户端构建器的约束，保留现有运行时行为。补齐静态分析回归，PR 记录显示相关单元与集成测试共 1,459 项通过。',
        url: 'https://github.com/modelcontextprotocol/php-sdk/pull/770',
      },
    ],
  },
  {
    name: 'modelcontextprotocol / ruby-sdk',
    url: 'https://github.com/modelcontextprotocol/ruby-sdk',
    stars: '970+',
    desc: 'Anthropic 发起的 Model Context Protocol 的官方 Ruby SDK，提供客户端、服务端、Rails 集成和 OAuth 支持。2026 年 10 月进入 MCP SDK 最高的 Tier 1，在官方两个计分规范版本的兼容性测试中均实现 100% 通过率。',
    prs: [
      {
        title: 'Support scp claim in OAuth token verifiers (#778)',
        note: '兼容 Okta 等授权服务用 scp 字段传递作用域的权限声明，避免有效令牌被误判为权限不足。JWT 和内省验证器均支持数组及空格分隔格式，4 项专项回归通过，OAuth 套件运行 186 项测试，其中 3 项跳过、0 项失败。',
        url: 'https://github.com/modelcontextprotocol/ruby-sdk/pull/778',
      },
    ],
  },
  {
    name: 'pydantic / pydantic-ai-harness',
    url: 'https://github.com/pydantic/pydantic-ai-harness',
    stars: '900+',
    desc: 'Pydantic AI 的 Agent 执行扩展，提供工作区、工具、记忆、子 Agent、代码执行和预算管理，继承 OpenAI、Anthropic、Google Gemini 和 Amazon Bedrock 等模型接入。Pydantic 公开了使用 CodeMode 对 8 个模型的内部对照评测，共 5,276 次评分运行。',
    recognition: {
      text: 'v0.32.0 为内存和 Redis 预算存储仍在使用的旧单键接口补充弃用提示，便于调用方迁移。',
      links: [
        { label: 'v0.32.0', url: 'https://github.com/pydantic/pydantic-ai-harness/releases/tag/v0.32.0' },
      ],
    },
    prs: [
      {
        title: 'Warn on the deprecated single-key get/add of spend stores (#747)',
        note: '为内存和 Redis 用量存储中的旧单键接口补上弃用告警，明确批量接口和移除版本，并迁移内部调用点。应用可在升级前发现仍需迁移的调用。',
        url: 'https://github.com/pydantic/pydantic-ai-harness/pull/747',
      },
    ],
  },
  {
    name: 'quarkiverse / quarkus-mcp-server',
    url: 'https://github.com/quarkiverse/quarkus-mcp-server',
    stars: '200+',
    desc: 'Quarkiverse 社区维护的 Java MCP 服务端扩展，依托源自 Red Hat、现由 Commonhaus Foundation 托管的 Quarkus。提供声明式与编程式 API，可用 STDIO、HTTP/SSE 和 Streamable HTTP 三种传输发布工具、资源和提示词。GitHub 已获超过 200 Star。',
    prs: [
      {
        title: 'Apply resource filters to subscription updates and unsubscription cleanup (#1192)',
        note: '让 MCP 资源订阅在发送更新通知前重新校验资源可见性，同时确保取消订阅可清理本地状态。覆盖有状态和无状态两种订阅方式，18 项 HTTP 测试及 12 项核心运行时测试通过。',
        url: 'https://github.com/quarkiverse/quarkus-mcp-server/pull/1192',
      },
    ],
  },
  {
    name: 'sparklyi / SOJ',
    url: 'https://github.com/sparklyi/SOJ',
    stars: '8',
    desc: '可单机部署的 Go 在线评测系统后端，通过 REST API 接收代码提交，由异步判题流水线处理执行、结果回传和重判，适合自建在线编程题评测服务。',
    recognition: {
      text: 'v1.6.1 补充创建和取消重判的回归测试，覆盖 500 字节上限、超限拒绝和仅含空白的取消理由。',
      links: [
        { label: 'v1.6.1', url: 'https://github.com/sparklyi/SOJ/releases/tag/v1.6.1' },
      ],
    },
    prs: [
      {
        title: 'test(submission): cover rejudge reason byte limits (#278)',
        note: '为创建和取消重判补充 Go 回归测试。验证去除首尾空白后，恰好 500 字节的 UTF-8 理由可传给持久化层，501 字节会在写入前被拒绝，并覆盖取消理由只含空白的情况。',
        url: 'https://github.com/sparklyi/SOJ/pull/278',
      },
    ],
  },
]

const mergedCount = computed(
  () => repos.reduce((sum, repo) => sum + repo.prs.length, 0)
)

const repositoriesByName = new Map(repos.map(repo => [
  new URL(repo.url).pathname.slice(1).toLowerCase(),
  repo,
]))
function estimatedStars(label: string) {
  const match = /^([\d.]+)(k)?\+?$/.exec(label)
  return match ? Math.round(Number(match[1]) * (match[2] ? 1000 : 1)) : 0
}

const fallbackStars = [...repositoriesByName.values()]
  .reduce((sum, repo) => sum + estimatedStars(repo.stars), 0)
const starsSnapshot = ref<{ total: number; updatedAt: number; byRepository: Map<string, number> }>()
const rankedRepos = computed(() => [...repositoriesByName]
  .map(([name, repo]) => {
    const count = starsSnapshot.value?.byRepository.get(name)
    return {
      repo,
      count: count ?? estimatedStars(repo.stars),
      starLabel: count?.toLocaleString('zh-CN') ?? repo.stars,
    }
  })
  .sort((left, right) => right.count - left.count))
const starsCoverage = computed(() => starsSnapshot.value
  ? starsSnapshot.value.total.toLocaleString('zh-CN')
  : `${Math.floor(fallbackStars / 1000)}k+`)
const starsTooltip = computed(() => starsSnapshot.value
  ? `GitHub Star 总数 · 更新于 ${new Date(starsSnapshot.value.updatedAt).toLocaleString('zh-CN')}`
  : 'GitHub Star 总数估算')

async function loadStarsSnapshot(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) })
  if (!response.ok) return

  const { updatedAt, stars } = await response.json()
  const timestamp = Date.parse(updatedAt)
  if (!Number.isFinite(timestamp) || timestamp <= (starsSnapshot.value?.updatedAt ?? 0)) return

  const byRepository = new Map<string, number>()
  let total = 0
  for (const name of repositoriesByName.keys()) {
    const count = stars?.[name]
    if (!Number.isSafeInteger(count) || count < 0) return
    byRepository.set(name, count)
    total += count
  }
  starsSnapshot.value = { total, updatedAt: timestamp, byRepository }
}

onMounted(() => {
  void Promise.allSettled([
    loadStarsSnapshot('/repository-stars.json'),
    loadStarsSnapshot('https://raw.githubusercontent.com/wangshun-china/interview-web/refs/heads/portfolio-data/repository-stars.json'),
  ])
})
</script>

<style scoped>
.open-source-card {
  display: flex;
  flex-direction: column;
  align-self: start;
  min-inline-size: 0;
  max-block-size: clamp(18rem, 80svh, 48rem);
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-veil);
}

@media (min-width: 1024px) {
  .open-source-card {
    /* Let the internship column set the height of the grid row. */
    contain: size;
    align-self: stretch;
    max-block-size: none;
  }
}

.oss-header {
  display: flex;
  flex-shrink: 0;
  gap: 1rem;
  padding: 1.4rem 1.5rem;
  border-bottom: 1px solid var(--color-border-light);
  background: linear-gradient(135deg, var(--color-secondary-light, #eef2f7), var(--color-surface) 60%);
}

.oss-mark {
  display: flex;
  width: 3.5rem;
  height: 3.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: var(--color-surface);
  color: var(--color-secondary);
  box-shadow: var(--shadow-sm);
}

.oss-heading {
  min-width: 0;
  flex: 1;
}

.oss-title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.oss-title-row h3 {
  color: var(--color-text);
  font-size: 1.35rem;
  font-weight: 800;
}

.oss-handle {
  display: inline-block;
  margin-top: 0.25rem;
  color: var(--color-accent);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
}

.oss-handle:hover {
  text-decoration: underline;
}

.oss-badge {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.7rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  font-weight: 700;
}

.oss-subtitle {
  margin-top: 0.75rem;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  font-weight: 700;
}

.oss-body {
  min-block-size: 0;
  overflow-y: auto;
  overflow-wrap: anywhere;
  padding: 1.5rem;
}

.oss-body:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.oss-blurb {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  line-height: 1.75;
}

.oss-blurb + .oss-blurb {
  margin-top: 0.75rem;
}

.oss-highlights {
  margin-block: 0.55rem 0.85rem;
  padding-inline-start: 1.25rem;
  list-style: disc;
}

.oss-blurb strong {
  color: var(--color-text);
}

.oss-contributor-link {
  color: var(--color-accent);
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.18em;
}

.oss-recognition-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 0.65rem;
  margin-top: 0.2rem;
}

.oss-repo {
  margin-top: 1.1rem;
}

.oss-repo-desc {
  margin-top: 0.3rem;
  color: var(--color-text-secondary);
  font-size: 0.78rem;
  line-height: 1.5;
}

.oss-repo-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.oss-repo-name {
  color: var(--color-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9rem;
  font-weight: 800;
  text-decoration: none;
}

.oss-repo-name:hover {
  color: var(--color-accent);
  text-decoration: underline;
}

.oss-stars {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-text-secondary);
  font-size: 0.85rem;
  font-weight: 700;
}

.oss-stars svg {
  color: #eab308;
}

.oss-pr {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  margin-top: 0.7rem;
  padding: 0.85rem 0.95rem;
  border: 1px solid var(--color-border-light);
  border-radius: 14px;
  background: var(--color-bg-alt);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.15s ease;
}

.oss-pr:hover {
  border-color: var(--color-accent);
}

.oss-pr-icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
  color: var(--color-accent);
}

.oss-pr-text {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
}

.oss-pr-title {
  color: var(--color-text);
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1.5;
}

.oss-pr-note {
  margin-top: 0.3rem;
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  line-height: 1.6;
}

.oss-footer {
  margin-top: auto;
  padding-top: 1rem;
  color: var(--color-text-muted, var(--color-text-secondary));
  font-size: 0.78rem;
}

@media (max-width: 640px) {
  .oss-header {
    padding: 1.1rem;
  }

  .oss-mark {
    width: 3rem;
    height: 3rem;
  }

  .oss-title-row {
    flex-wrap: wrap;
  }

  .oss-title-row h3 {
    font-size: 1.1rem;
  }

  .oss-body {
    padding: 1.1rem;
  }
}
</style>
